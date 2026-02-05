import { Body, Controller, Post, UsePipes } from "@nestjs/common";
import z from "zod";

import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation.pipe";
import { AuthenticationUseCase } from "@/domain/use-cases/auth.use-case";

type IAuthCredentials = {
  password: string;
  email: string;
};

const bodyAuthSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

@Controller("/seiwa")
export class AuthenticateController {
  constructor(private authenticateUseCase: AuthenticationUseCase) {}
  @UsePipes(new ZodValidationPipe(bodyAuthSchema))
  @Post("/token")
  async handle(@Body() body: IAuthCredentials) {
    return await this.authenticateUseCase.execute(body);
  }
}
