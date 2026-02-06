const nodemailer = require('nodemailer');

const sendVerificationEmail = async (to, subject, html) => {
  try {
    // 1️⃣ Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false, // true only for port 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 2️⃣ Verify transporter (optional but recommended)
    await transporter.verify();

    // 3️⃣ Mail options
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    };

    // 4️⃣ Send mail
    const info = await transporter.sendMail(mailOptions);

    console.log("📧 Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Email send failed:", error.message);
    throw new Error("Email could not be sent");
  }
};

module.exports = {sendVerificationEmail};
