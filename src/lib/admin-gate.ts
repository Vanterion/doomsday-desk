import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const unlockAdmin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      password: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    return { ok: data.password === "086446990" };
  });
