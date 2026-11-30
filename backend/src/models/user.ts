import mongoose from "mongoose";

import {
  EMAIL_MESSAGE,
  EMAIL_PATTERN,
  FULL_NAME_MESSAGE,
  FULL_NAME_PATTERN,
  LOGIN_MESSAGE,
  LOGIN_PATTERN,
  PHONE_MESSAGE,
  PHONE_PATTERN,
} from "../constants/validation";

import type { IUser } from "../types/user";

const userSchema = new mongoose.Schema<IUser>(
  {
    login: {
      type: "String",
      required: true,
      unique: true,
      minlength: 6,
      match: [LOGIN_PATTERN, LOGIN_MESSAGE],
    },
    password: {
      type: "String",
      required: true,
      minlength: 8,
    },
    fullName: {
      type: "String",
      required: true,
      match: [FULL_NAME_PATTERN, FULL_NAME_MESSAGE],
    },
    phone: {
      type: "String",
      required: true,
      match: [PHONE_PATTERN, PHONE_MESSAGE],
    },
    email: {
      type: "String",
      required: true,
      unique: true,
      match: [EMAIL_PATTERN, EMAIL_MESSAGE],
    },
  },
  { timestamps: true },
);

userSchema.set({ strict: false });

export const User = mongoose.model<IUser>("User", userSchema);
