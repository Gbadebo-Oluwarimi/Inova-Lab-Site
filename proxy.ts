import { NextResponse, type NextRequest } from "next/server";

const canonicalHost = "inovadiagnosticsng.com";
const acceptedHosts = new Set([canonicalHost, `www.${canonicalHost}`]);

export function proxy(request: NextRequest) {
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    .trim();
  const host = (forwardedHost || request.nextUrl.host).toLowerCase();
  const hostname = host.replace(/:\d+$/, "");

  if (!acceptedHosts.has(hostname)) return NextResponse.next();

  const forwardedProtocol = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim()
    .toLowerCase();
  const protocol = forwardedProtocol || request.nextUrl.protocol.slice(0, -1);

  if (hostname === canonicalHost && protocol === "https") {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.protocol = "https:";
  destination.hostname = canonicalHost;
  destination.port = "";

  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|mp4)$).*)"],
};
