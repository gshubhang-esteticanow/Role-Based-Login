const bcrypt = require("bcryptjs");
const users = require("../data/users");
const { generateToken } = require("../utils/jwt");

const login = async (email, password) => {
  const user = users.find((u) => u.email === email);

  if (!user) {
    throw new Error("Invalid email");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid password");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

module.exports = {
  login,
};