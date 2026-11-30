import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import mongoose from 'mongoose';

import { connectDatabase } from './db';
import './models/order';
import './models/user';

const SEED_FILE = resolve(process.cwd(), '..', 'database', 'seed.json');

const OBJECT_ID_PATTERN = /^[0-9a-f]{24}$/i;

interface ISeedDocument {
  [key: string]: unknown;
}

interface ISeedCollection {
  name: string;
  documents: ISeedDocument[];
}

type TSeedModel = {
  modelName: string;
  castObject: (document: ISeedDocument) => ISeedDocument;
  deleteMany: (filter: object) => Promise<unknown>;
  insertMany: (documents: ISeedDocument[], options: object) => Promise<unknown>;
};

function isReference(key: string): boolean {
  return key === '_id' || key.endsWith('Id');
}

function castValue(key: string, value: unknown): unknown {
  if (typeof value === 'string' && isReference(key) && OBJECT_ID_PATTERN.test(value)) {
    return new mongoose.Types.ObjectId(value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => castValue(key, item));
  }

  if (value !== null && typeof value === 'object') {
    return castDocument(value as ISeedDocument);
  }

  return value;
}

function castDocument(document: ISeedDocument): ISeedDocument {
  const result: ISeedDocument = {};

  for (const [key, value] of Object.entries(document)) {
    result[key] = castValue(key, value);
  }

  return result;
}

function readCollections(): ISeedCollection[] {
  const raw = readFileSync(SEED_FILE, 'utf8');
  const parsed = JSON.parse(raw) as { collections?: ISeedCollection[] };

  return parsed.collections ?? [];
}

function findModel(name: string): TSeedModel | undefined {
  const models = mongoose.models as unknown as { [key: string]: TSeedModel | undefined };

  if (models[name]) return models[name];

  const plural = name.toLowerCase() + 's';

  return Object.values(models).find((model) => model.modelName.toLowerCase() + 's' === plural);
}

function prepareDocument(model: TSeedModel, document: ISeedDocument): ISeedDocument {
  const prepared = castDocument(document);

  try {
    return model.castObject(prepared);
  } catch {
    return prepared;
  }
}

async function fillCollection(model: TSeedModel, collection: ISeedCollection): Promise<void> {
  await model.deleteMany({});

  const documents = collection.documents.map((document) => prepareDocument(model, document));

  if (documents.length > 0) {
    await model.insertMany(documents, { lean: true });
  }

  console.log('Коллекция ' + collection.name + ': ' + String(documents.length) + ' документов');
}

async function seedDatabase(): Promise<void> {
  await connectDatabase();

  for (const collection of readCollections()) {
    const model = findModel(collection.name);

    if (!model) {
      console.log('Коллекция ' + collection.name + ' пропущена: такая модель в проекте не объявлена');
      continue;
    }

    await fillCollection(model, collection);
  }
}

seedDatabase()
  .catch((error: unknown) => {
    console.log('Не удалось заполнить базу данных');
    console.log(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
