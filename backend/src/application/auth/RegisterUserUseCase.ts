import { IUserRepository } from '../../domain/ports/IUserRepository';
import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';
import { IPasswordHasher } from '../../domain/ports/IPasswordHasher';
import { ConflictError } from '../../shared/errors/AppError';
import { MESSAGES } from '../../shared/constants/messages';
import { generateRawToken, hashToken } from '../../shared/utils/token';
import { env } from '../../config/env';

export interface RegisterInput {
  email: string;
  password: string;
  name?: string;
}

export interface AuthResult {
  user: { id: string; email: string; name: string | null; createdAt: Date };
  token: string;
}

export class RegisterUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly tokenRepo: IAccessTokenRepository,
    private readonly passwordHasher: IPasswordHasher
  ) {}

  async execute(input: RegisterInput): Promise<AuthResult> {
    const existing = await this.userRepo.findByEmail(input.email.toLowerCase());
    if (existing) {
      throw new ConflictError(MESSAGES.AUTH.EMAIL_ALREADY_REGISTERED);
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const user = await this.userRepo.create({
      email: input.email.toLowerCase(),
      passwordHash,
      name: input.name ?? null,
    });

    const rawToken = generateRawToken();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + env.TOKEN_EXPIRY_DAYS);

    await this.tokenRepo.create(user.id, hashToken(rawToken), expiresAt);

    return { user: user.toPublic(), token: rawToken };
  }
}
