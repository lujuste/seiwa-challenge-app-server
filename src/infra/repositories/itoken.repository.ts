import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

import type { TokenCryptographyEncrypt } from "@/core/cryptography/encrypter-jwt.crypto";

@Injectable()
export class JwtEncrypter implements TokenCryptographyEncrypt {
  constructor(private jwtService: JwtService) {}

  encrypt(payload: Record<string, unknown>): Promise<string> {
    return this.jwtService.signAsync(payload);
  }
}
