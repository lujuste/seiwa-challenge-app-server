import { Body, Controller, HttpCode, Param, Post } from "@nestjs/common";
import { z } from "zod";

import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation.pipe";
import { AddDoctorsToHospital } from "@/domain/use-cases/add-doctor-hospital.use-case";

const bodySchema = z.object({
  doctors: z.array(
    z.object({
      id: z.uuid(),
    }),
  ),
});

type AddDoctorsBody = z.infer<typeof bodySchema>;

@Controller("/seiwa")
export class AddDoctorsController {
  constructor(private readonly addDoctorsUseCase: AddDoctorsToHospital) {}

  @Post("/hospitals/doctors/:channel")
  @HttpCode(200)
  async handle(
    @Param("channel") channel: string,
    @Body(new ZodValidationPipe(bodySchema)) body: AddDoctorsBody,
  ) {
    const doctorIds = body.doctors.map((doctor) => doctor.id);

    const hospital = await this.addDoctorsUseCase.execute(channel, doctorIds);

    return { hospital };
  }
}
