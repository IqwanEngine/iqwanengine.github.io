/**
 * Server-only runtime boundary guard (Portfolio v4 Section 8.1.A & 9.2).
 * Prevents accidental execution of server-side adapters, cryptographic helpers,
 * or secret-handling modules inside a browser runtime.
 */
export function assertServerOnlyRuntime(moduleName: string): void {
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    throw new Error(
      `Security boundary violation: server-only module "${moduleName}" cannot be executed in a browser environment.`,
    );
  }
}
