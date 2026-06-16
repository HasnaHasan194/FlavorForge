import { Request, Response, NextFunction } from 'express';
import { IAccessTokenRepository } from '../../domain/ports/IAccessTokenRepository';
import { User } from '../../domain/entities/User';
import { UnauthorizedError } from '../../shared/errors/AppError';
import { MESSAGES } from '../../shared/constants/messages';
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
        throw new UnauthorizedError(MESSAGES.AUTH.MISSING_AUTH_HEADER);
      }

      const rawToken = header.slice(7);
      const result = await tokenRepo.findByHashWithUser(hashToken(rawToken));

      if (!result) {
        throw new UnauthorizedError(MESSAGES.AUTH.INVALID_OR_EXPIRED_TOKEN);
      }

      if (result.token.isExpired()) {
        await tokenRepo.deleteByHash(hashToken(rawToken));
        throw new UnauthorizedError(MESSAGES.AUTH.TOKEN_EXPIRED);
      }

      req.user = result.user;
      req.rawToken = rawToken;
      next();
    } catch (error) {
      next(error);
    }
  };
}
