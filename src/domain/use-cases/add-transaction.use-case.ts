import { Injectable, NotFoundException } from "@nestjs/common";

import { TransactionsRepository } from "../repositories/transactions.repository";
import { Transaction } from "../entities/transaction.entity";

interface CreateTransactionRequest {
  transaction: Transaction;
}

@Injectable()
export class CreateTransactionUseCase {
  constructor(
    private readonly transactionsRepository: TransactionsRepository,
  ) {}

  async execute({ transaction }: CreateTransactionRequest) {
    const createdTransaction =
      await this.transactionsRepository.create(transaction);

    if (!createdTransaction) {
      throw new NotFoundException("Failed to create transaction");
    }

    return createdTransaction;
  }
}
