import { ConflictException, Injectable } from "@nestjs/common";

import { Doctor } from "../entities/doctor.entity";
import { HospitalRepository } from "../repositories/hospital.repository";
import { Hospital } from "../entities/hospital.entity";
import {
  Transaction,
  type TransactionProps,
} from "../entities/transaction.entity";

type IHospital = {
  id?: string;
  title: string;
  location: string;
  channel: string;
  doctors: Doctor[];
  transactions: TransactionProps[];
};

@Injectable()
export class CreateHospitalPartner {
  constructor(private HospitalRepository: HospitalRepository) {}

  async execute({
    title,
    location,
    channel,
    doctors,
    transactions = [],
  }: IHospital) {
    const hasHospitalWithChannel =
      await this.HospitalRepository.findByChannel(channel);

    if (hasHospitalWithChannel) {
      throw new ConflictException("Hospital with same channel already exists!");
    }

    const transaction = transactions.map((props) => Transaction.create(props));

    const hospital = Hospital.create({
      title,
      location,
      channel,
      doctors,
      transactions: transaction,
    });

    const savedHospital = await this.HospitalRepository.create(hospital);

    return savedHospital;
  }
}
