import { useCallback } from "react";

export const useFormatDateTime = () =>
  useCallback((dt: Date) => {
    if (!dt || dt.toString() === "Invalid Date") {
      return "Invalid Date";
    }
    let dtFormatted: string = dt.toISOString();
    dtFormatted = dtFormatted
      .split(".")[0]
      .replaceAll(/-/g, ".")
      .replace("T", " ");

    return dtFormatted;
  }, []);
