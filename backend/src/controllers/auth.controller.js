const authService = require("../services/auth.service");

// const sendOTP = async (req, res) => {
//   try {
//     const { phone } = req.body;

//     const response = await authService.sendOTP(phone);

//     res.status(200).json({
//       success: true,
//       message: "OTP sent successfully",
//       ...response,
//     });
//   } catch (error) {
//     res.status(401).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

const verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    const response = await authService.verifyOTP(phone, otp);

    res.status(200).json({
      success: true,
      message: "OTP verified successfully",
      ...response,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const response = await authService.login(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      ...response,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  // sendOTP,
  verifyOTP,
  login,
};