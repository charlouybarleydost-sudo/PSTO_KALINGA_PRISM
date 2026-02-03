import { FirebaseAuthRepository } from "../data/repositories-imp/auth.repository.firebase";
import { LoginUseCase } from "../domain/use-case/login.usecase";
import { ForgotPasswordUseCase } from "../domain/use-case/forgotPassword.usecase";


const authRepository = new FirebaseAuthRepository();

export const loginUseCase = new LoginUseCase(authRepository);

export const forgotPasswordUseCase = new ForgotPasswordUseCase(authRepository);

