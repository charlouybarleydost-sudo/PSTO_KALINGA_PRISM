// forgotPassword.usecase.ts
import { AuthRepository } from "../repositories/auth.repository";

export class ForgotPasswordUseCase {
  constructor(private repository: AuthRepository) {}

  async execute(email: string): Promise<void> {
    if (!email) throw new Error("Email is required");
    return this.repository.forgotPassword(email);
  }
}
