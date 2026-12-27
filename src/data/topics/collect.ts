/** Default exports of the files that import.meta.glob found, in the order of their paths. */
export const defaults = <T>(files: Record<string, { default: T }>): T[] => Object.keys(files).sort().map((k) => files[k]!.default);
