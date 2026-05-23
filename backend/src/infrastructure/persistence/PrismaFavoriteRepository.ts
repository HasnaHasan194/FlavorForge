import { PrismaClient } from '@prisma/client';
import { SavedRecipe } from '../../domain/entities/SavedRecipe';
import { AddFavoriteData, FavoriteListResult, IFavoriteRepository } from '../../domain/ports/IFavoriteRepository';

export class PrismaFavoriteRepository implements IFavoriteRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async listByUser(
    userId: string,
    pagination?: { page: number; pageSize: number }
  ): Promise<FavoriteListResult> {
    const where = { userId };
    const total = await this.prisma.savedRecipe.count({ where });

    const rows = await this.prisma.savedRecipe.findMany({
      where,
      orderBy: { savedAt: 'desc' },
      ...(pagination && {
        skip: (pagination.page - 1) * pagination.pageSize,
        take: pagination.pageSize,
      }),
    });

    return {
      items: rows.map((row) => this.toEntity(row)),
      total,
    };
  }

  async add(data: AddFavoriteData): Promise<SavedRecipe> {
    const row = await this.prisma.savedRecipe.create({
      data: {
        userId: data.userId,
        spoonacularId: data.spoonacularId,
        title: data.title,
        image: data.image ?? null,
        summary: data.summary ?? null,
      },
    });
    return this.toEntity(row);
  }

  async remove(userId: string, spoonacularId: number): Promise<void> {
    await this.prisma.savedRecipe.deleteMany({
      where: { userId, spoonacularId },
    });
  }

  async exists(userId: string, spoonacularId: number): Promise<boolean> {
    const count = await this.prisma.savedRecipe.count({
      where: { userId, spoonacularId },
    });
    return count > 0;
  }

  private toEntity(row: {
    id: string;
    userId: string;
    spoonacularId: number;
    title: string;
    image: string | null;
    summary: string | null;
    savedAt: Date;
  }): SavedRecipe {
    return new SavedRecipe(
      row.id,
      row.userId,
      row.spoonacularId,
      row.title,
      row.image,
      row.summary,
      row.savedAt
    );
  }
}
