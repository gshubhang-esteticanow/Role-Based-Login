const bcrypt = require("bcryptjs");
const users = require("../data/users");
const { generateToken } = require("../utils/jwt");

// Find employee ↓ If employee ↓ return success
// const sendOTP= async (phone)=>{
//   const user = users.find((u) => u.phone === phone);

//   if (!user) {
//     throw new Error("Invalid phone");
//   }

//   const otp = Math.floor(1000 + Math.random() * 9000);

//   return {
//     otp,
//   };
// };

// Find employee ↓ Role == employee ? ↓ OTP is exactly 4 digits? ↓ Generate JWT ↓ Return User (const isValidOtp = /^\d{4}$/.test(otp);)
const verifyOTP=async(phone,otp)=>{
  const user = users.find((u) => u.phone === phone);

  if (!user) {
    throw new Error("Invalid phone");
  }

  if(user.role !== "employee"){
    throw new Error("User is not an employee");
  }

  const isValidOtp = /^\d{4}$/.test(otp);

  if (!isValidOtp) {
    throw new Error("Invalid OTP");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
  };
}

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
  // sendOTP,
  verifyOTP,
  login,
};