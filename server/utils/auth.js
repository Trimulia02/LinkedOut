function requireAuth(context) {
  const auth = context?.auth;

  if (!auth?._id) {
    throw new Error("please login first");
  }
  return auth;
}

module.exports = { requireAuth };
