import { User } from '../entities/User';

export interface CreateUserData {
  email: string;
  passwordHash: string;
  name?: string | null;
}

export interface IUserRepository {
  create(data: CreateUserData): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
