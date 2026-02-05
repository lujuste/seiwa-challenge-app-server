import { Injectable } from "@nestjs/common";
import { PrismaService } from "../services/prisma/prisma.service";

import { TransactionsRepository } from "@/domain/repositories/transactions.repository";
import { Transaction } from "@/domain/entities/transaction.entity";
import { Prisma } from "prisma/src/generated/prisma/client";

@Injectable()
export class PrismaTransactionRepository implements TransactionsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findDoctorTransactions(userId: string): Promise<Transaction[]> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const transactions = await this.prisma.transaction.findMany({
      where: {
        userId: user.id,
      },
    });

    return transactions.map((t) =>
      Transaction.create({
        id: t.id,
        type: t.type,
        status: t.status,
        amount: Number(t.amount),
        date: t.date,
        periodStart: t.periodStart,
        periodEnd: t.periodEnd,
        proceduresCount: t.proceduresCount,
        userId: t.userId,
        hospitalChannel: t.hospitalId,
      }),
    );
  }

  async create(transaction: Transaction): Promise<Transaction> {
    console.log(transaction.hospitalChannel, "channel?");

    const hospital = await this.prisma.hospital.findUnique({
      where: { channel: transaction.hospitalChannel },
    });

    if (!hospital) {
      throw new Error("Hospital not found");
    }

    const data = await this.prisma.transaction.create({
      data: {
        amount: transaction.amount,
        periodEnd: transaction.periodEnd,
        periodStart: transaction.periodStart,
        status: transaction.status,
        type: transaction.type,
        date: transaction.date,
        proceduresCount: transaction.proceduresCount,
        userId: transaction.userId,
        hospitalId: hospital.id,
        hospitalChannel: hospital.channel,
      } as Prisma.TransactionUncheckedCreateInput,
    });

    return Transaction.create({
      id: data.id,
      amount: Number(data.amount),
      periodEnd: data.periodEnd,
      periodStart: data.periodStart,
      status: data.status,
      type: data.type,
      date: data.date,
      proceduresCount: data.proceduresCount,
      userId: data.userId,
      hospitalChannel: transaction.hospitalChannel,
    });
  }
}
