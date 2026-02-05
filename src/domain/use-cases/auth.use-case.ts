import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

import { Encrypt } from "@/core/cryptography/encrypt.bcrypt";
import { PrismaService } from "@/infra/services/prisma/prisma.service";

interface ILoginCredential {
  password: string;
  email: string;
}

@Injectable()
export class AuthenticationUseCase {
  constructor(
    private usersRepository: PrismaService,
    private jwt: JwtService,
    private encrypt: Encrypt,
  ) {}

  async execute({ email, password }: ILoginCredential) {
    const customer = await this.usersRepository.user.findUnique({
      where: { email },
    });

    if (!customer) {
      throw new UnauthorizedException("Unauthorized user");
    }

    const isValidPassword = this.encrypt.compare(password, customer.password);

    if (!isValidPassword) {
      throw new UnauthorizedException("Unauthorized user");
    }

    const access_token = this.jwt.sign({
      sub: customer.id,
    });

    return {
      token_type: "Bearer",
      access_token,
    };
  }
}
