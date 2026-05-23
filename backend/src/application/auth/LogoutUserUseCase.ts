import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';
import { hashToken } from '../../shared/utils/token';

export class LogoutUserUseCase {
  constructor(private readonly tokenRepo: IAccessTokenRepository) {}

  async execute(rawToken: string): Promise<void> {
    await this.tokenRepo.deleteByHash(hashToken(rawToken));
  }
}
