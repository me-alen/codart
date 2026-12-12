import { buildLlmsTxt } from "@/lib/llms";

// Content only changes on deploy, so this is prerendered at build time.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
