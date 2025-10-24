// Type declarations for Supabase Edge Functions

declare module "https://deno.land/std@*/http/server.ts" {
  export function serve(
    handler: (request: Request) => Response | Promise<Response>
  ): void;
}

declare namespace Deno {
  export namespace env {
    export function get(key: string): string | undefined;
  }
}

// Console is already available in Deno runtime
