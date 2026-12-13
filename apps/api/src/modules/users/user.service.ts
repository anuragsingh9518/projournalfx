import { UserModel } from "./user.model";

export async function createUser(data: {
  email: string;
  passwordHash: string;
  name: string;
}) {
  return UserModel.create(data);
}

export async function findUserByEmailWithPassword(email: string) {
  return UserModel.findOne({ email, deletedAt: null }).select("+passwordHash");
}

export async function findUserById(id: string) {
  return UserModel.findOne({ _id: id, deletedAt: null });
}

export function toPublicUser(user: {
  id: string;
  email: string;
  name: string;
  subscriptionStatus: string;
}) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    subscriptionStatus: user.subscriptionStatus,
  };
}