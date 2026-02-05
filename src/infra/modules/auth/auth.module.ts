import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

import type { Env } from "@/infra/env";
import { GoogleSocialSignInController } from "@/infra/http/controllers/auth/google-signin.controller";
import { GoogleAuthUseCase } from "@/domain/use-cases/signin-google.use-case";
import { GoogleAuthService } from "@/infra/services/google-auth/google-auth.service";
import { DoctorRepository } from "@/domain/repositories/users.repository";
import { PrismaService } from "@/infra/services/prisma/prisma.service";
import { PrismaUserRepository } from "@/infra/repositories/register-doctor.repository";
import { Encrypt } from "@/core/cryptography/encrypt.bcrypt";
import { BcryptEncryptService } from "@/infra/repositories/encrypt.repository";
import { JwtStrategy } from "./jwt.strategy";

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      global: true,
      useFactory(config: ConfigService<Env, true>) {
        const privateKey = config.get("JWT_PRIVATE_KEY", {
          infer: true,
        });

        const publicKey = config.get("JWT_PUBLIC_KEY", {
          infer: true,
        });

        return {
          signOptions: {
            algorithm: "RS256",
          },
          privateKey: Buffer.from(privateKey, "base64"),
          publicKey: Buffer.from(publicKey, "base64"),
        };
      },
    }),
  ],
  controllers: [GoogleSocialSignInController],
  providers: [
    JwtStrategy,
    {
      provide: Encrypt,
      useClass: BcryptEncryptService,
    },
    GoogleAuthUseCase,
    GoogleAuthService,
    {
      provide: DoctorRepository,
      useClass: PrismaUserRepository,
    },
    PrismaService,
  ],
})
export class AuthModule {}
