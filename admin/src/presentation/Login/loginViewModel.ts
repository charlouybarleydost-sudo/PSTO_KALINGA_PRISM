import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginViewContract } from "./loginViewContract";
import { loginUseCase } from "../../di/auth.di";

export function useLoginViewModel(): LoginViewContract {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await loginUseCase.execute(email, password);

      // ✅ Redirect to Map View after successful login
      navigate("/map");
    } catch (err: any) {
      setError(err?.message ?? "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    state: {
      email,
      password,
      isLoading,
      error,
    },
    setEmail,
    setPassword,
    submit,
  };
}
