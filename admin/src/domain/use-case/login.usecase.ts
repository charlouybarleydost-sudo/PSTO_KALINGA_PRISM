import { AuthRepository } from "../repositories/auth.repository";
import { AuthUser } from "../entities/auth.user.entity";

export class LoginUseCase {
  constructor(private authRepository: AuthRepository) {}

  execute(email: string, password: string): Promise<AuthUser> {
    return this.authRepository.login(email, password);
  }
}
