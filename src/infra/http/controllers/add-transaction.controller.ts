import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { z } from "zod";

import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation.pipe";
import { Transaction } from "@/domain/entities/transaction.entity";
import { CreateTransactionUseCase } from "@/domain/use-cases/add-transaction.use-case";

const bodySchema = z.object({
  type: z.enum(["TRANSFER", "PRODUCTION"]),
  amount: z.number().positive(),
  periodStart: z.coerce.date(),
  periodEnd: z.coerce.date(),
  userId: z.uuid(),
  hospitalChannel: z.string(),
  status: z.enum(["PENDING", "CONFIRMED"]),
});

type CreateTransactionBody = z.infer<typeof bodySchema>;

@Controller("/seiwa")
export class CreateTransactionController {
  constructor(
    private readonly createTransactionUseCase: CreateTransactionUseCase,
  ) {}

  @Post("/transactions")
  @HttpCode(201)
  async handle(
    @Body(new ZodValidationPipe(bodySchema)) body: CreateTransactionBody,
  ) {
    const transaction = Transaction.create({
      type: body.type,
      status: body.status,
      amount: body.amount,
      date: new Date(),
      periodStart: body.periodStart,
      periodEnd: body.periodEnd,
      proceduresCount: 0,
      userId: body.userId,
      hospitalChannel: body.hospitalChannel,
    });

    const createdTransaction = await this.createTransactionUseCase.execute({
      transaction,
    });

    return { transaction: createdTransaction };
  }
}
