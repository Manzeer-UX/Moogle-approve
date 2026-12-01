import { PUBLIC_API_BASE, TIMEOUT } from "../config";
import { requestJson, withQuery, type Query, type RequestJsonInit } from "../http";

/** Browser URL of a backend path: the site's own origin (proxied) or NEXT_PUBLIC_API_BASE_URL. */
export const apiUrl = (path: string, query?: Query) => PUBLIC_API_BASE + withQuery(path, query);

/** A JSON request from the browser. Throws ApiError (status 0 for network failures and timeouts). */
export function browserRequest<T>(path: string, init: RequestJsonInit & { query?: Query } = {}) {
  const { query, ...rest } = init;
  return requestJson<T>(apiUrl(path, query), { timeout: TIMEOUT.browser, ...rest });
}

/** POST a JSON body. */
export function postJson<T>(path: string, body: unknown, init: RequestJsonInit = {}) {
  return browserRequest<T>(path, {
    ...init,
    method: "POST",
    headers: { "Content-Type": "application/json", ...init.headers },
    body: JSON.stringify(body),
  });
}
