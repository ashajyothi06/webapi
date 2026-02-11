const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true, minlength: 2, maxlength: 80 },
    email: { type: String, trim: true, lowercase: true, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true, select: false },

    // ✅ Role-ready schema
    roles: {
      type: [String],
      enum: ["USER", "ADMIN"],
      default: ["USER"],
      index: true
    },

    profile: {
      bio: { type: String, trim: true, default: "" },
      location: { type: String, trim: true, default: "" }
    }
  },
  { timestamps: true }
);

// helper methods
userSchema.methods.verifyPassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.passwordHash);
};

userSchema.statics.hashPassword = async function (plainPassword) {
  const saltRounds = 10;
  return bcrypt.hash(plainPassword, saltRounds);
};

module.exports = mongoose.model("User", userSchema);
