import {
  Body,
  Controller,
  HttpCode,
  Post,
  UseGuards,
  UsePipes,
} from "@nestjs/common";
import { z } from "zod";

import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation.pipe";
import { CreateHospitalPartner } from "@/domain/use-cases/register-hospital.use-case";
import { AuthGuard } from "@nestjs/passport";

const bodySchema = z.object({
  title: z.string(),
  location: z.string(),
  channel: z.string(),
});

type CreateHospitalBody = z.infer<typeof bodySchema>;

@Controller("/seiwa")
// @UseGuards(AuthGuard("jwt"))
export class CreateHospitalController {
  constructor(private readonly createHospitalUseCase: CreateHospitalPartner) {}

  @Post("/create-clinics")
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(bodySchema))
  async handle(@Body() body: CreateHospitalBody) {
    const hospital = await this.createHospitalUseCase.execute({
      title: body.title,
      location: body.location,
      channel: body.channel,
      doctors: [],
      transactions: [],
    });

    return hospital;
  }
}
