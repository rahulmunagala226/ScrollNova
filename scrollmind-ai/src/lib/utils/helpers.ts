export type ClassValue = string | number | boolean | undefined | null | ClassValue[] | Record<string, any>;

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  const processInput = (input: ClassValue) => {
    if (!input) return;
    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      input.forEach(processInput);
    } else if (typeof input === "object") {
      Object.entries(input).forEach(([key, value]) => {
        if (value) classes.push(key);
      });
    }
  };

  inputs.forEach(processInput);
  return classes.filter(Boolean).join(" ");
}

