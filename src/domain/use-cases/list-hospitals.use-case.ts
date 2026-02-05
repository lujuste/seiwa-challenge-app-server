import { Injectable } from "@nestjs/common";

import { HospitalRepository } from "../repositories/hospital.repository";

@Injectable()
export class ListHospitalsByDoctor {
  constructor(private readonly hospitalRepository: HospitalRepository) {}

  async execute(doctorId: string) {
    return this.hospitalRepository.findManyByDoctorId(doctorId);
  }
}
