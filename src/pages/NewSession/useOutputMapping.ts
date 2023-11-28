import { useCallback } from "react";
import { SessionState } from "state/session/sessionSlice";

export const useSessionOutputMapping = () => {
  return useCallback((session: Partial<SessionState>) => {
    return {
      id: session.id,
      name: session.name,
      cars: (session.cars || []).map((c) => c.vin),
      created_at: session.created_at,
    };
  }, []);
};
