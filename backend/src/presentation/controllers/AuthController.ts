import { Response, NextFunction } from 'express';
import { RegisterUserUseCase } from '../../application/auth/RegisterUserUseCase';
import { LoginUserUseCase } from '../../application/auth/LoginUserUseCase';
import { LogoutUserUseCase } from '../../application/auth/LogoutUserUseCase';
import { GetCurrentUserUseCase } from '../../application/auth/GetCurrentUserUseCase';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { MESSAGES } from '../../shared/constants/messages';

export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUserUseCase,
    private readonly loginUseCase: LoginUserUseCase,
    private readonly logoutUseCase: LogoutUserUseCase,
    private readonly getCurrentUserUseCase: GetCurrentUserUseCase
  ) {}

  register = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const result = await this.registerUseCase.execute(req.body);
      res.status(201).json({ data: result });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const result = await this.loginUseCase.execute(req.body);
      res.json({ data: result });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (req.rawToken) {
        await this.logoutUseCase.execute(req.rawToken);
      }
      res.json({ data: { message: MESSAGES.AUTH.LOGGED_OUT_SUCCESS } });
    } catch (error) {
      next(error);
    }
  };

  me = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        res.status(401).json({ error: { code: 'UNAUTHORIZED', message: MESSAGES.AUTH.NOT_AUTHENTICATED } });
        return;
      }
      const user = this.getCurrentUserUseCase.execute(req.user);
      res.json({ data: { user } });
    } catch (error) {
      next(error);
    }
  };
}
