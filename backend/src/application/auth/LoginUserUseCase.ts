import { IUserRepository } from '../../domain/ports/IUserRepository';
import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';
import { IPasswordHasher } from '../../domain/ports/IPasswordHasher';
import { UnauthorizedError } from '../../shared/errors/AppError';
import { MESSAGES } from '../../shared/constants/messages';
import { generateRawToken, hashToken } from '../../shared/utils/token';
import { env } from '../../config/env';
import { AuthResult } from './RegisterUserUseCase';

export interface LoginInput {
  email: string;
  password: string;
}

export class LoginUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly tokenRepo: IAccessTokenRepository,
    private readonly passwordHasher: IPasswordHasher
  ) {}

  async execute(input: LoginInput): Promise<AuthResult> {
    const user = await this.userRepo.findByEmail(input.email.toLowerCase());
    if (!user) {
      throw new UnauthorizedError(MESSAGES.AUTH.INVALID_EMAIL_OR_PASSWORD);
    }

    const valid = await this.passwordHasher.compare(input.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError(MESSAGES.AUTH.INVALID_EMAIL_OR_PASSWORD);
    }

    const rawToken = generateRawToken();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + env.TOKEN_EXPIRY_DAYS);

    await this.tokenRepo.create(user.id, hashToken(rawToken), expiresAt);

    return { user: user.toPublic(), token: rawToken };
  }
}
