import { Injectable } from "@nestjs/common";

import { TransactionsRepository } from "../repositories/transactions.repository";

@Injectable()
export class ListTransactionsByDoctorUseCase {
  constructor(
    private readonly transactionsRepository: TransactionsRepository,
  ) {}

  async execute(doctorId: string) {
    return this.transactionsRepository.findDoctorTransactions(doctorId);
  }
}
