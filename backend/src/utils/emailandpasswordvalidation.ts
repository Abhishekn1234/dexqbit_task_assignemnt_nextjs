export function emailandpasswordvalidation(email: string, password: string): boolean {
  if (!email || !password) {
    return false;
  }

  if (!email.includes("@")) {
    return false;
  }

  if (password.length < 6) {
    return false;
  }

  return true;
}