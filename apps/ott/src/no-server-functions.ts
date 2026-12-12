// What @solidjs/router imports from @solidjs/web/server-functions, for an app with no server:
// vite.config.js points that module here, so its client (about 13 KB, plus seroval in lazy
// chunks) stays out of the bundle. The router only calls these for server functions, `query`
// over a server, and form posts to them; the app has none. Subscribing at mount does nothing.
export const REDIRECT_HEADER = "X-Server-Function-Redirect";
export const decodeRedirectHeaderValue = (_value: string | null): undefined => undefined;
export const subscribeFlightData = (_consumer: unknown) => () => {};
export const parseServerFunctionActionUrl = (_url: string): undefined => undefined;
const none = (): never => {
  throw new Error("This app has no server functions.");
};
export const decodeResponsePayload = none;
export const createServerReference = none;
export const live = <T>(fn: T): T => fn;
