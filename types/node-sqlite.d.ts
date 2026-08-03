declare module 'node:sqlite' {
  export class DatabaseSync {
    constructor(path: string, options?: { readOnly?: boolean });
    exec(query: string): void;
    prepare(query: string): {
      all(...params: unknown[]): unknown[];
      get(...params: unknown[]): unknown;
    };
  }
}
