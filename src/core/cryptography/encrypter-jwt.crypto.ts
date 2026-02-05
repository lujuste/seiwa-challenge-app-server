export abstract class TokenCryptographyEncrypt {
  abstract encrypt(payload: Record<string, unknown>): Promise<string>;
}
