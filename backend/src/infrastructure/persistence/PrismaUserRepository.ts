import { PrismaClient } from '@prisma/client';
import { User } from '../../domain/entities/User';
import { CreateUserData, IUserRepository } from '../../domain/ports/IUserRepository';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(data: CreateUserData): Promise<User> {
    const row = await this.prisma.user.create({
      data: {
        email: data.email,
        passwordHash: data.passwordHash,
        name: data.name ?? null,
      },
    });
    console.log("Created",row)
    return this.toEntity(row);
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { email } });
    return row ? this.toEntity(row) : null;
  }

  async findById(id: string): Promise<User | null> {
    const row = await this.prisma.user.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  private toEntity(row: {
    id: string;
    email: string;
    passwordHash: string;
    name: string | null;
    createdAt: Date;
  }): User {
    return new User(row.id, row.email, row.passwordHash, row.name, row.createdAt);
  }
}
