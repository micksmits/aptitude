import "server-only"

/**
 * The API runs code on this machine and spends AI credits, so only the app
 * itself, opened on this machine, may call it. The host check also stops DNS
 * rebinding.
 */
export function isLocalRequest(request: Request) {
  const host = request.headers.get("host") ?? ""
  return (
    /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) &&
    request.headers.get("origin") === `http://${host}` &&
    request.headers.get("content-type") === "application/json"
  )
}
