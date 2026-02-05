import { createParamDecorator, type ExecutionContext } from "@nestjs/common";

import type { TokenPayload } from "../jwt.strategy";

export const SessionUser = createParamDecorator(
  (_: never, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest();

    return <TokenPayload>request.user;
  },
);
