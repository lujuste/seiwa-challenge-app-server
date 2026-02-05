import { Module } from "@nestjs/common";

import { AuthenticateController } from "@/infra/http/controllers/authenticate.controller";
import { CreateUserController } from "@/infra/http/controllers/create-user.controller";
import { Encrypt } from "@/core/cryptography/encrypt.bcrypt";
import { PrismaUserRepository } from "@/infra/repositories/register-doctor.repository";
import { PrismaService } from "@/infra/services/prisma/prisma.service";
import { AuthenticationUseCase } from "@/domain/use-cases/auth.use-case";
import { BcryptEncryptService } from "@/infra/repositories/encrypt.repository";
import { DoctorRepository } from "@/domain/repositories/users.repository";
import { CreateDoctorUseCase } from "@/domain/use-cases/create-user.use-case";
import { GoogleAuthUseCase } from "@/domain/use-cases/signin-google.use-case";

@Module({
  controllers: [CreateUserController, AuthenticateController],
  providers: [
    PrismaService,
    {
      provide: DoctorRepository,
      useClass: PrismaUserRepository,
    },
    CreateDoctorUseCase,
    AuthenticationUseCase,
    {
      provide: Encrypt,
      useClass: BcryptEncryptService,
    },
  ],
})
export class UsersModule {}
