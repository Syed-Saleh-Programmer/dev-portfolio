import { revalidatePath } from "next/cache";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

function getExpectedSecret(): string | null {
  const secret = process.env.REVALIDATE_SECRET?.trim();
  return secret ? secret : null;
}

function isAuthorized(request: NextRequest, bodySecret: string | null): boolean {
  const expected = getExpectedSecret();
  if (!expected) return false;
  const provided =
    request.headers.get("x-revalidate-secret")?.trim() ||
    request.nextUrl.searchParams.get("secret")?.trim() ||
    bodySecret?.trim() ||
    "";
  return provided.length > 0 && provided === expected;
}

async function handleRequest(request: NextRequest): Promise<Response> {
  if (!getExpectedSecret()) {
    return Response.json(
      { revalidated: false, message: "REVALIDATE_SECRET is not configured." },
      { status: 503 }
    );
  }

  let bodySecret: string | null = null;
  if (request.method === "POST") {
    try {
      const body: unknown = await request.json();
      if (body && typeof body === "object" && "secret" in body) {
        const secret = (body as { secret?: unknown }).secret;
        if (typeof secret === "string") bodySecret = secret;
      }
    } catch {
      // Empty or non-JSON body: fall back to header/query secret.
    }
  }

  if (!isAuthorized(request, bodySecret)) {
    return Response.json({ revalidated: false, message: "Invalid secret." }, { status: 401 });
  }

  const pathParam = request.nextUrl.searchParams.get("path");
  if (pathParam) {
    if (!pathParam.startsWith("/")) {
      return Response.json({ revalidated: false, message: "Path must start with /." }, { status: 400 });
    }
    revalidatePath(pathParam);
    return Response.json({ revalidated: true, path: pathParam, now: Date.now() });
  }

  // Invalidate every cached route beneath the root layout.
  revalidatePath("/", "layout");
  return Response.json({
    revalidated: true,
    paths: ["/", "/about", "/works", "/works/[slug]", "/fun"],
    now: Date.now(),
  });
}

export async function POST(request: NextRequest): Promise<Response> {
  return handleRequest(request);
}

export async function GET(request: NextRequest): Promise<Response> {
  return handleRequest(request);
}
