import { Injectable, NotFoundException } from "@nestjs/common";

import { HospitalRepository } from "../repositories/hospital.repository";

@Injectable()
export class AddDoctorsToHospital {
  constructor(private readonly hospitalRepository: HospitalRepository) {}

  /**
   * Adiciona doctors existentes a um hospital
   * @param channel canal do hospital
   * @param doctorIds lista de ids de doctors
   */
  async execute(channel: string, doctorIds: string[]) {
    const hospital = await this.hospitalRepository.findByChannel(channel);

    if (!hospital) {
      throw new NotFoundException(`Hospital with channel ${channel} not found`);
    }

    return this.hospitalRepository.addExistingDoctors(channel, doctorIds);
  }
}
