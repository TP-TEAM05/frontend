import { ZodError, ZodIssue } from "zod";

export function hasError(error: ZodError | null, field: string): boolean {
  return !!(
    error !== null &&
    error.errors.filter((error) => error.path[0] === field)?.length
  );
}

export function getErrors(error: ZodError | null, field: string): ZodIssue[] {
  let errors: ZodIssue[] = [];
  if (error === null) return errors;
  error.errors.forEach((error) => {
    if (error.path[0] === field) errors.push(error);
  });
  return errors;
}

export function dropError(
  error: ZodError | null,
  field: string,
  setError: (error: ZodError) => void
): void {
  if (error === null) return;
  let ze = new ZodError(
    error.errors.filter((error) => error.path[0] !== field)
  );
  setError(ze);
}
