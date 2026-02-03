export const SPECIAL_CHARS_REGEX = /[!@#$%^&*()_+={}[\]|\\:;"'<,>/?`~]/;
export const SPECIAL_CHARS_DECIMAL_REGEX = /[!@#$%^&*()_+={}\[\]|\\:;"'<,>/?`~\d]/;
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+={}\[\]|\\:;"'<,>/?`~]).{8,}$/;
export const ADDRESS_REGEX = /[!$%&()?":;{}|<>^]/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{3,}$/;