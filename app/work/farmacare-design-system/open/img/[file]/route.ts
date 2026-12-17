import { readFile } from "node:fs/promises";
import path from "node:path";
import { hasAccess } from "@/lib/ds-access";

// The pictures of the password-protected page live in private/work/ (not in public/, so not served by URL) and
// are sent only to a visitor with the access cookie. Names are baked by docs/tools/bake-project-images.py.
const TYPES: Record<"avif" | "webp", string> = { avif: "image/avif", webp: "image/webp" };
const NAME = /^([a-z0-9-]+)\.(avif|webp)$/;

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const match = NAME.exec((await params).file);
  if (!match || !(await hasAccess())) return new Response(null, { status: 404 });
  const type = TYPES[match[2] as "avif" | "webp"];
  try {
    const bytes = await readFile(path.join(process.cwd(), "private/work", match[0]));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": type,
        // private: shared caches (the CDN) never keep it; the visitor's own browser may, for an hour
        "Cache-Control": "private, max-age=3600",
        "X-Robots-Tag": "noindex",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
