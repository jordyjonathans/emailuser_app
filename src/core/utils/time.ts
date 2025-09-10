export const minutesToMs = (value: number): number =>
  Math.abs(value) * 60 * 1_000;

export const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
