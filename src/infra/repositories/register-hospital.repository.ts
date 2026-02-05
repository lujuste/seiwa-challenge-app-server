import { Injectable } from "@nestjs/common";

import { PrismaService } from "@/infra/services/prisma/prisma.service";
import { HospitalRepository } from "@/domain/repositories/hospital.repository";
import { Hospital } from "@/domain/entities/hospital.entity";
import { Doctor } from "@/domain/entities/doctor.entity";
import { Transaction } from "@/domain/entities/transaction.entity";

export type HospitalListDto = {
  id: string;
  title: string;
  location: string;
  channel: string;
};

@Injectable()
export class PrismaHospitalRepository implements HospitalRepository {
  constructor(private prisma: PrismaService) {}

  async addExistingDoctors(
    channel: string,
    doctorIds: string[],
  ): Promise<Hospital> {
    const hospital = await this.prisma.hospital.findUnique({
      where: { channel },
    });

    if (!hospital) {
      throw new Error("Hospital not found");
    }

    for (const doctorId of doctorIds) {
      await this.prisma.hospitalDoctor.create({
        data: {
          userId: doctorId,
          hospitalId: hospital.id,
        },
      });
    }

    const data = await this.prisma.hospital.findUnique({
      where: { id: hospital.id },
      include: {
        doctors: {
          include: {
            user: true,
          },
        },
        transactions: true,
      },
    });

    if (!data) {
      throw new Error("Hospital not found after update");
    }

    return Hospital.create({
      id: data.id,
      title: data.title,
      location: data.location,
      channel: data.channel,
      doctors: data.doctors.map((hd) =>
        Doctor.create({
          firstName: hd.user.firstName,
          lastName: hd.user.lastName,
          email: hd.user.email,
          password: hd.user.password,
        }),
      ),
      transactions: data.transactions.map((t) =>
        Transaction.create({
          type: t.type,
          status: t.status,
          amount: Number(t.amount),
          date: t.date,
          periodStart: t.periodStart,
          periodEnd: t.periodEnd,
          proceduresCount: t.proceduresCount,
          userId: t.userId,
          hospitalChannel: data.channel,
        }),
      ),
    });
  }

  async findManyByDoctorId(doctorId: string): Promise<HospitalListDto[]> {
    const hospitals = await this.prisma.hospital.findMany({
      where: {
        doctors: {
          some: {
            userId: doctorId,
          },
        },
      },
      select: {
        id: true,
        title: true,
        location: true,
        channel: true,
      },
    });

    return hospitals;
  }
  async findByChannel(channel: string): Promise<Hospital | null> {
    const data = await this.prisma.hospital.findUnique({
      where: { channel },
      include: {
        doctors: {
          include: {
            user: true,
          },
        },
        transactions: true,
      },
    });

    if (!data) return null;

    return Hospital.create({
      id: data.id,
      title: data.title,
      location: data.location,
      channel: data.channel,
      doctors: data.doctors.map((hd) =>
        Doctor.create({
          firstName: hd.user.firstName,
          lastName: hd.user.lastName,
          email: hd.user.email,
          password: hd.user.password,
        }),
      ),
      transactions: data.transactions.map((transaction) =>
        Transaction.create({
          type: transaction.type,
          status: transaction.status,
          amount: Number(transaction.amount),
          date: transaction.date,
          periodStart: transaction.periodStart,
          periodEnd: transaction.periodEnd,
          proceduresCount: transaction.proceduresCount,
          userId: transaction.userId,
          hospitalChannel: data.channel,
        }),
      ),
    });
  }
  async create(hospital: Hospital): Promise<Hospital> {
    const data = await this.prisma.hospital.create({
      data: {
        id: hospital.id,
        title: hospital.title,
        location: hospital.location,
        channel: hospital.channel,

        ...(hospital.doctors.length > 0 && {
          doctors: {
            create: hospital.doctors.map((doctor) => ({
              user: {
                create: {
                  firstName: doctor.firstName,
                  lastName: doctor.lastName,
                  email: doctor.email,
                  password: doctor.password,
                },
              },
            })),
          },
        }),

        ...(hospital.transactions.length > 0 && {
          transactions: {
            create: hospital.transactions.map((transaction) => ({
              type: transaction.type,
              status: transaction.status,
              amount: transaction.amount,
              date: transaction.date,
              periodStart: transaction.periodStart,
              periodEnd: transaction.periodEnd,
              proceduresCount: transaction.proceduresCount,
              user: {
                connect: {
                  id: transaction.userId,
                },
              },
            })),
          },
        }),
      },
      include: {
        doctors: {
          include: {
            user: true,
          },
        },
        transactions: true,
      },
    });

    return Hospital.create({
      id: data.id,
      title: data.title,
      location: data.location,
      channel: data.channel,

      doctors: data.doctors.map((hd) =>
        Doctor.create({
          firstName: hd.user.firstName,
          lastName: hd.user.lastName,
          email: hd.user.email,
          password: hd.user.password,
        }),
      ),

      transactions: data.transactions.map((t) =>
        Transaction.create({
          type: t.type,
          status: t.status,
          amount: Number(t.amount),
          date: t.date,
          periodStart: t.periodStart,
          periodEnd: t.periodEnd,
          proceduresCount: t.proceduresCount,
          userId: t.userId,
          hospitalChannel: data.channel,
        }),
      ),
    });
  }
}
