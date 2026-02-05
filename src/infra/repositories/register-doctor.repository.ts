import { Injectable } from "@nestjs/common";

import { PrismaService } from "@/infra/services/prisma/prisma.service";
import { DoctorRepository } from "@/domain/repositories/users.repository";
import { Doctor } from "@/domain/entities/doctor.entity";

@Injectable()
export class PrismaUserRepository implements DoctorRepository {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string): Promise<Doctor | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) return null;

    return Doctor.create({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      password: user.password,
    });
  }

  async create(doctor: Doctor): Promise<Doctor> {
    const user = await this.prisma.user.create({
      data: {
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        email: doctor.email,
        password: doctor.password,
      },
    });

    return Doctor.create({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      password: user.password,
    });
  }
}
