const Razorpay = require('razorpay');

const apiKey = process.env.RAZORPAY_KEY_ID;
const apiSecret = process.env.RAZORPAY_KEY_SECRET;

if (!apiKey || !apiSecret) {
  throw new Error("Razorpay keys are missing. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env");
}

const razorpay = new Razorpay({
  key_id: apiKey,
  key_secret: apiSecret,
});

module.exports = razorpay;
