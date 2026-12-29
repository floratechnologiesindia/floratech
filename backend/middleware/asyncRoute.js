/** Express 4 does not catch errors from async handlers, and an uncaught one stops the server. */
export function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}
