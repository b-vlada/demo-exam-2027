import mongoose from 'mongoose';

const DEFAULT_MONGODB_URI = 'mongodb://127.0.0.1:27017/play';

const MONGODB_URI = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;

async function connectDatabase(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
  console.log('База данных подключена: ' + MONGODB_URI);
}

export { connectDatabase, MONGODB_URI };
