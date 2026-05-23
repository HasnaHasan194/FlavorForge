import { User } from '../../domain/entities/User';

export class GetCurrentUserUseCase {
  execute(user: User) {
    return user.toPublic();
  }
}
