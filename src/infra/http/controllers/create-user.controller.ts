import { Body, Controller, HttpCode, Post, UsePipes } from "@nestjs/common";
import { z } from "zod";

import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation.pipe";
import { CreateDoctorUseCase } from "@/domain/use-cases/create-user.use-case";

type CreateUserProps = {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
};

const bodySchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.email(),
  password: z.string().min(6),
});

@Controller("/seiwa")
export class CreateUserController {
  constructor(private readonly createUserUseCase: CreateDoctorUseCase) {}
  @UsePipes(new ZodValidationPipe(bodySchema))
  @Post("/create-user")
  @HttpCode(201)
  async handle(@Body() body: CreateUserProps) {
    return await this.createUserUseCase.execute(body);
  }
}
