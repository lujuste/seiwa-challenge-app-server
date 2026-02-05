import { Controller, Get, Param } from "@nestjs/common";

import { ListHospitalsByDoctor } from "@/domain/use-cases/list-hospitals.use-case";

@Controller("/seiwa")
export class ListHospitalsController {
  constructor(private readonly listHospitalsByDoctor: ListHospitalsByDoctor) {}

  @Get("/doctors/hospitals/:doctorId")
  async handle(@Param("doctorId") doctorId: string) {
    const hospitals = await this.listHospitalsByDoctor.execute(doctorId);

    return { hospitals };
  }
}
