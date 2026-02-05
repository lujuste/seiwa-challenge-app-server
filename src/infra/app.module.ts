import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { envSchema } from "./env";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.modules";
import { HospitalsModule } from "./modules/hospitals/hospitals.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    AuthModule,
    UsersModule,
    HospitalsModule,
  ],
})
export class AppModule {}
