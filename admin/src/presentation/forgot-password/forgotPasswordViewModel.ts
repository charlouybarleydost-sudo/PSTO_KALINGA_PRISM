import { useState } from "react";
import { ForgotPasswordState } from "./forgotPasswordViewContract";
import { ForgotPasswordUseCase } from "../../domain/use-case/forgotPassword.usecase";
import { FirebaseAuthRepository } from "../../data/repositories-imp/auth.repository.firebase";

export function useForgotPasswordViewModel() {
  const repository = new FirebaseAuthRepository(); // instantiate the concrete class
  const useCase = new ForgotPasswordUseCase(repository);

  const [state, setState] = useState<ForgotPasswordState>({
    email: "",
    error: "",
    success: "",
    isLoading: false,
  });

  const setEmail = (email: string) => {
    setState(prev => ({ ...prev, email }));
  };

  const submit = async () => {
    setState(prev => ({ ...prev, error: "", success: "" }));

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(state.email)) {
      setState(prev => ({ ...prev, error: "Please enter a valid email address" }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true }));

    try {
      await useCase.execute(state.email);
      setState(prev => ({
        ...prev,
        isLoading: false,
        success: "Password reset link sent to your email",
      }));
    } catch (err: any) {
      let errorMessage = "Something went wrong. Try again later.";

      if (err.code === "auth/user-not-found") {
        errorMessage = "No user found with this email address.";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      } else if (err.message) {
        errorMessage = err.message;
      }

      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  };

  return { state, setEmail, submit };
}
