export abstract class Encrypt {
  abstract hash(password: string, salt: number | string): Promise<string>;
  abstract compare(password: string, hash: string): Promise<boolean>;
}
