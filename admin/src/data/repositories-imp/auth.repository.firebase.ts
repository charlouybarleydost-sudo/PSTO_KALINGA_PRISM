import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/auth.datasource";
import { AuthRepository } from "../../domain/repositories/auth.repository";
import { AuthUser } from "../../domain/entities/auth.user.entity";

export class FirebaseAuthRepository implements AuthRepository {

  async login(email: string, password: string): Promise<AuthUser> {
    const result = await signInWithEmailAndPassword(auth, email, password);

    return {
      uid: result.user.uid,
      email: result.user.email,
      displayName: result.user.displayName,
    };
  }

  async logout(): Promise<void> {
    await signOut(auth);
  }

  getCurrentUser(): AuthUser | null {
    const user = auth.currentUser;
    if (!user) return null;

    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
    };
  }

  async forgotPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email);
  }
}
