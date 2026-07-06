const nodemailer = require("nodemailer");
const { convert } = require("html-to-text");
// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    // secure: false, // Use true for port 465, false for port 587
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Send an email using async/await
  const mailOptions = {
    from: "mohammad ibrahim <mohammad.ibrahim.work@gmail.com>",
    to: options.email,
    subject: options.subject,
    html: options.html, // HTML version of the message
    text: convert(options.html),
  };

  await transporter.sendMail(mailOptions);
};
module.exports = sendEmail;
/*const transporter = nodemailer.createTransport({
  service: "gmail", // Shortcut for Gmail's SMTP settings - see Well-Known Services
  auth: {
    type: "OAuth2",
    user: "me@gmail.com",
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
});*/
