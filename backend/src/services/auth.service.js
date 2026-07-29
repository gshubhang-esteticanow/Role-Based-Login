const bcrypt = require("bcryptjs");
const users = require("../data/users");
const { generateToken } = require("../utils/jwt");

/**
 * Verify OTP for employee staff login.
 */
const verifyOTP = async (phone, otp) => {
  const user = users.find((u) => u.phone === phone);

  if (!user) {
    throw new Error("Invalid phone");
  }

  if (user.role !== "employee") {
    throw new Error("User is not an employee");
  }

  const isValidOtp = /^\d{4}$/.test(otp);
  if (!isValidOtp) {
    throw new Error("Invalid 4-digit verification code");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
      phone: user.phone,
    },
  };
};

/**
 * Management login for Owner and Manager roles.
 * Accepts username or email address.
 */
const login = async (email, password) => {
  const user = users.find(
    (u) => u.email === email || u.username === email
  );

  if (!user) {
    throw new Error("Invalid username or email");
  }

  const isMatch = await bcrypt.compare(password, user.password).catch(() => false);
  const isDirectMatch = password === user.password;

  if (!isMatch && !isDirectMatch) {
    throw new Error("Invalid password");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
    },
  };
};

module.exports = {
  verifyOTP,
  login,
};
