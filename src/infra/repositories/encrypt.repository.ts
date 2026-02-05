import { Injectable } from "@nestjs/common";
import { compare, hash } from "bcryptjs";

import { Encrypt } from "@/core/cryptography/encrypt.bcrypt";

@Injectable()
export class BcryptEncryptService implements Encrypt {
  async hash(password: string, salt: number | string): Promise<string> {
    return hash(password, Number(salt));
  }

  async compare(password: string, hashed: string): Promise<boolean> {
    return compare(password, hashed);
  }
}
