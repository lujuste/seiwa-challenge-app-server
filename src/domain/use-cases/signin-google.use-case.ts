import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

import { GoogleAuthService } from "@/infra/services/google-auth/google-auth.service";
import { DoctorRepository } from "../repositories/users.repository";
import { Doctor } from "../entities/doctor.entity";
import { Encrypt } from "@/core/cryptography/encrypt.bcrypt";

type ISocialGoogleSignIn = {
  idToken: string;
};

@Injectable()
export class GoogleAuthUseCase {
  constructor(
    private readonly doctorsRepository: DoctorRepository,
    private readonly jwt: JwtService,
    private readonly googleAuth: GoogleAuthService,
    private readonly encrypter: Encrypt,
  ) {}

  async execute({ idToken }: ISocialGoogleSignIn) {
    const payload = await this.googleAuth.verifyIdToken(idToken);

    const email = payload?.email;
    const googleUserId = payload?.sub;
    const firstName = payload?.given_name;
    const lastName = payload?.family_name ?? "";

    if (!email || !googleUserId || !firstName) {
      throw new UnauthorizedException("Unauthorized user.");
    }

    let user = await this.doctorsRepository.findByEmail(email);
    const hashPass = await this.encrypter.hash(googleUserId, 8);

    if (!user) {
      const doctor = Doctor.create({
        email,
        firstName,
        lastName,
        password: hashPass,
      });

      user = await this.doctorsRepository.create(doctor);

      if (!user) {
        throw new Error("Failed to create user.");
      }
    }

    const token = this.jwt.sign({ sub: user.id });

    return {
      token_type: "Bearer",
      access_token: token,
    };
  }
}
