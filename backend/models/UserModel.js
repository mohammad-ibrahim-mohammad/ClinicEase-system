const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { type } = require("os");

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "a user must have a name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "a user must have an email"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "please provide a password"],
      minlength: 8,
      select: false,
    },
    passwordConfirm: {
      type: String,
      required: [true, "please provide a password confirm"],
      validate: {
        validator: function (el) {
          return el === this.password;
        },
        message: "passwords are not the same!",
      },
    },
    photo: {
      type: String,
      default: "default.jpg",
    },
    phone: {
      type: String,
      required: [true, "a user must have a phone number"],
    },
    gender: {
      type: String,
      enum: ["male", "female"],
      required: [true, "a user must have a specify gender"],
    },
    age: {
      type: Number,
      min: 0,
      max: 100,
    },
    role: {
      type: String,
      enum: ["user", "doctor", "admin"],
      default: "user",
    },
    active: {
      type: Boolean,
      default: true,
      select: false,
    },
    changedPasswordAt: Date,
    passwordResetToken: String,
    passwordResetTokenExpires: Date,
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function () {
  // hash the password and save it , clear the confirm
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
  this.passwordConfirm = undefined;
});

userSchema.pre("save", function () {
  if (!this.isModified("password") || this.isNew) return;
  this.changedPasswordAt = Date.now() - 1000;
});

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.changedPasswordAt) {
    const changedTimestamp = parseInt(
      this.changedPasswordAt.getTime() / 1000,
      10,
    );
    return JWTTimestamp < changedTimestamp;
  }

  return false;
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");

  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.passwordResetTokenExpires = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

userSchema.methods.checkCorrectPassword = function (
  conidatePassword,
  userPassword,
) {
  return bcrypt.compare(conidatePassword, userPassword);
};

userSchema.pre(/^find/, function () {
  this.find({ active: { $ne: false } });
  return;
});

const User = mongoose.model("User", userSchema);

module.exports = User;
