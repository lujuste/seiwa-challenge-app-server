import { Module } from "@nestjs/common";

import { PrismaService } from "@/infra/services/prisma/prisma.service";
import { HospitalRepository } from "@/domain/repositories/hospital.repository";
import { CreateHospitalPartner } from "@/domain/use-cases/register-hospital.use-case";
import { CreateHospitalController } from "@/infra/http/controllers/create-hospital.controller";
import { PrismaHospitalRepository } from "@/infra/repositories/register-hospital.repository";
import { ListHospitalsController } from "@/infra/http/controllers/list-hospitals.controller";
import { ListHospitalsByDoctor } from "@/domain/use-cases/list-hospitals.use-case";
import { AddDoctorsController } from "@/infra/http/controllers/add-doctor-hospital.controller";
import { AddDoctorsToHospital } from "@/domain/use-cases/add-doctor-hospital.use-case";
import { CreateTransactionUseCase } from "@/domain/use-cases/add-transaction.use-case";
import { CreateTransactionController } from "@/infra/http/controllers/add-transaction.controller";
import { TransactionsRepository } from "@/domain/repositories/transactions.repository";
import { PrismaTransactionRepository } from "@/infra/repositories/transaction.repository";
import { ListTransactionsController } from "@/infra/http/controllers/list-transactions.controller";
import { ListTransactionsByDoctorUseCase } from "@/domain/use-cases/list-transactions.use-case";

@Module({
  controllers: [
    CreateHospitalController,
    ListHospitalsController,
    AddDoctorsController,
    CreateTransactionController,
    ListTransactionsController,
  ],
  providers: [
    PrismaService,

    {
      provide: HospitalRepository,
      useClass: PrismaHospitalRepository,
    },

    {
      provide: TransactionsRepository,
      useClass: PrismaTransactionRepository,
    },

    CreateHospitalPartner,
    ListHospitalsByDoctor,
    AddDoctorsToHospital,
    CreateTransactionUseCase,
    ListTransactionsByDoctorUseCase,
  ],
})
export class HospitalsModule {}
