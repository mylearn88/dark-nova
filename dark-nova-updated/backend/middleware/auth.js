/**
 * Admin Auth Disabled (LOGIN REMOVED)
 *
 * User requested to remove admin login/password.
 * This middleware now allows all requests.
 *
 * NOTE: Do NOT use this in production without adding security.
 */
function requireAdmin(req, res, next) {
  return next();
}

module.exports = { requireAdmin };
