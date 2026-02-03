export interface LoginViewState {
  email: string;
  password: string;
  isLoading: boolean;
  error: string | null;
}

export interface LoginViewActions {
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  submit: () => Promise<void>;
}

export type LoginViewContract = {
  state: LoginViewState;
} & LoginViewActions;
