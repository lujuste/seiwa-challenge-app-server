import { ListTransactionsByDoctorUseCase } from "@/domain/use-cases/list-transactions.use-case";
import { Controller, Get, Param } from "@nestjs/common";

@Controller("/seiwa")
export class ListTransactionsController {
  constructor(
    private readonly listTransacionsUseCase: ListTransactionsByDoctorUseCase,
  ) {}

  @Get("/doctors/transactions/:doctorId")
  async handle(@Param("doctorId") doctorId: string) {
    const transactions = await this.listTransacionsUseCase.execute(doctorId);
    return { transactions };
  }
}
