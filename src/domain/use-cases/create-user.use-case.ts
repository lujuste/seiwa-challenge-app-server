import { ConflictException, Injectable } from "@nestjs/common";

import { Doctor } from "../entities/doctor.entity";

import { Encrypt } from "@/core/cryptography/encrypt.bcrypt";
import { DoctorRepository } from "@/domain/repositories/users.repository";

interface CreateUserRequest {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
}

@Injectable()
export class CreateDoctorUseCase {
  constructor(
    private doctorsRepository: DoctorRepository,
    private encrypt: Encrypt,
  ) {}

  async execute({ email, firstName, lastName, password }: CreateUserRequest) {
    const user = await this.doctorsRepository.findByEmail(email);

    if (user) {
      throw new ConflictException(
        "Doctor with same e-mail address already exists!",
      );
    }

    const hashedPass = await this.encrypt.hash(password, 8);

    const doctor = Doctor.create({
      email,
      firstName,
      lastName,
      password: hashedPass,
    });

    const createdDoctor = await this.doctorsRepository.create(doctor);

    return {
      doctor: createdDoctor.toSafeObject(),
    };
  }
}
