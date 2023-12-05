import { z } from "zod";
import { SessionState } from "state/session/sessionSlice";
import { carSchema } from "./car";
import { convertObjAttributes } from "./utils";
import { useCallback, useMemo } from "react";

export const useSessionSchema = () =>
  useMemo(
    () =>
      z.object({
        id: z.number().default(0),
        name: z
          .string()
          .min(3, "Name must be at least 3 characters long.")
          .max(255, "Name must be less than 255 characters long."),
        cars: z.array(carSchema).min(1, "Session must include at least 1 car."),
        created_at: z
          .string()
          .datetime()
          .default(() => new Date().toISOString()),
      }),
    []
  );

export const useValidateSession = () => {
  const schema = useSessionSchema();
  return useCallback(
    (session: Partial<SessionState>) => {
      return schema.parse(convertObjAttributes(session));
    },
    [schema]
  );
};
