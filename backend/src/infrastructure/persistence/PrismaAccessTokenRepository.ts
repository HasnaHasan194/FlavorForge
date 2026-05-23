import { PrismaClient } from '@prisma/client';
import { AccessToken } from '../../domain/entities/AccessToken';
import { User } from '../../domain/entities/User';
import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';

export class PrismaAccessTokenRepository implements IAccessTokenRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(userId: string, tokenHash: string, expiresAt: Date): Promise<AccessToken> {
    const row = await this.prisma.accessToken.create({
      data: { userId, tokenHash, expiresAt },
    });
    return this.toTokenEntity(row);
  }

  async findByHashWithUser(
    tokenHash: string
  ): Promise<{ token: AccessToken; user: User } | null> {
    const row = await this.prisma.accessToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });
    if (!row) return null;
    return {
      token: this.toTokenEntity(row),
      user: new User(
        row.user.id,
        row.user.email,
        row.user.passwordHash,
        row.user.name,
        row.user.createdAt
      ),
    };
  }

  async deleteByHash(tokenHash: string): Promise<void> {
    await this.prisma.accessToken.deleteMany({ where: { tokenHash } });
  }

  private toTokenEntity(row: {
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    createdAt: Date;
  }): AccessToken {
    return new AccessToken(row.id, row.userId, row.tokenHash, row.expiresAt, row.createdAt);
  }
}
