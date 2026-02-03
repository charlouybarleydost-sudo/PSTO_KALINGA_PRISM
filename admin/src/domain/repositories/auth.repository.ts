import { AuthUser } from "../entities/auth.user.entity";

export interface AuthRepository {
  login(email: string, password: string): Promise<AuthUser>;
  logout(): Promise<void>;
  getCurrentUser(): AuthUser | null;
 forgotPassword(email: string): Promise<void>;
}
