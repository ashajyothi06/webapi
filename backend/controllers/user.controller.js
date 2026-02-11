const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { updateProfileSchema } = require("../validators/user.validators");

exports.getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    profile: user.profile
  });
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const data = updateProfileSchema.parse(req.body);

  const user = await User.findByIdAndUpdate(
    req.user.sub,
    { $set: data },
    { new: true }
  );

  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    roles: user.roles,
    profile: user.profile
  });
});
