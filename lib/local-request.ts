import "server-only"

/** Where the app is, if that isn't localhost: https://aptitude.localhost */
const appOrigin = process.env.APP_ORIGIN

/**
 * The API runs code on this machine and spends AI credits, so only the app
 * itself, opened on this machine, may call it. The host check also stops DNS
 * rebinding.
 */
export function isLocalRequest(request: Request) {
  const host = request.headers.get("host") ?? ""
  const origin = request.headers.get("origin")
  const isApp = appOrigin
    ? origin === appOrigin && host === new URL(appOrigin).host
    : /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) &&
      origin === `http://${host}`
  return isApp && request.headers.get("content-type") === "application/json"
}
