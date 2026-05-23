import { AccessToken } from '../entities/AccessToken';
import { User } from '../entities/User';

export interface IAccessTokenRepository {
  create(userId: string, tokenHash: string, expiresAt: Date): Promise<AccessToken>;
  findByHashWithUser(tokenHash: string): Promise<{ token: AccessToken; user: User } | null>;
  deleteByHash(tokenHash: string): Promise<void>;
}
