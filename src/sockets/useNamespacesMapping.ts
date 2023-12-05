import { useMemo } from "react";
import { useGetSessionNamespace } from "./sessions";
import { useGetCarNamespace } from "./cars";

export const useNamespacesMapping = () => {
  const session = useGetSessionNamespace();
  const car = useGetCarNamespace();
  return useMemo(
    () => ({
      session: session,
      car: car,
    }),
    [car, session]
  );
};
