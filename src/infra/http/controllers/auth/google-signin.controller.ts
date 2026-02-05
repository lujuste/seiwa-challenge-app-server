import { Body, Controller, Post, UsePipes } from "@nestjs/common";
import z from "zod";

import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation.pipe";
import { GoogleAuthUseCase } from "@/domain/use-cases/signin-google.use-case";

type ITokenGoogle = {
  idToken: string;
};

const googleBodySchema = z.object({
  idToken: z.string().min(4),
});

@Controller("/seiwa")
export class GoogleSocialSignInController {
  constructor(private authenticateGoogleUseCase: GoogleAuthUseCase) {}
  @UsePipes(new ZodValidationPipe(googleBodySchema))
  @Post("/google/token")
  async handle(@Body() body: ITokenGoogle) {
    return await this.authenticateGoogleUseCase.execute(body);
  }
}
