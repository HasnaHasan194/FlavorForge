import { Request, Response, NextFunction } from 'express';
import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';
import { User } from '../../domain/entities/User';
import { UnauthorizedError } from '../../shared/errors/AppError';
import { hashToken } from '../../shared/utils/token';

export interface AuthenticatedRequest extends Request {
  user?: User;
  rawToken?: string;
}

export function createAuthMiddleware(tokenRepo: IAccessTokenRepository) {
  return async (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    try {
      const header = req.headers.authorization;
      if (!header?.startsWith('Bearer ')) {
        throw new UnauthorizedError('Missing or invalid authorization header');
      }

      const rawToken = header.slice(7);
      const result = await tokenRepo.findByHashWithUser(hashToken(rawToken));

      if (!result) {
        throw new UnauthorizedError('Invalid or expired token');
      }

      if (result.token.isExpired()) {
        await tokenRepo.deleteByHash(hashToken(rawToken));
        throw new UnauthorizedError('Token has expired');
      }

      req.user = result.user;
      req.rawToken = rawToken;
      next();
    } catch (error) {
      next(error);
    }
  };
}
