import type { Hospital } from "../entities/hospital.entity";

import type { HospitalListDto } from "@/infra/repositories/register-hospital.repository";

export abstract class HospitalRepository {
  abstract findByChannel(channel: string): Promise<Hospital | null>;
  abstract create(hospital: Hospital): Promise<Hospital>;
  abstract findManyByDoctorId(doctorId: string): Promise<HospitalListDto[]>;
  abstract addExistingDoctors(
    channel: string,
    doctorIds: string[],
  ): Promise<Hospital>;
}
