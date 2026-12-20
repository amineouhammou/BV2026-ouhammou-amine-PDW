export type LoginResponseDto =
  { authenticated: true; accountId: string; email: string } | { authenticated: false };