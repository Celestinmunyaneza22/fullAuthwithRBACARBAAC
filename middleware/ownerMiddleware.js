export const authorizeOwner = (req, res, next) => {
  if (req.user.id != req.params.id) {
    return res.send("You can only edit your own profile");
  }
  next();
};