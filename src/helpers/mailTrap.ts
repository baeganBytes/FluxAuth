import nodemailer from "nodemailer";
import User from "@/src/models/userModel";
import bcryptjs from "bcryptjs";
import { environmentVariables } from "@/env";

export const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: new Date(Date.now() + 3600000),
      });
    }

    if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    }

    const transport = nodemailer.createTransport({
      host: environmentVariables.SMTP_HOST,
      port: environmentVariables.SMTP_PORT,
      auth: {
        user: environmentVariables.SMTP_USERNAME,
        pass: environmentVariables.SMTP_PASSWORD,
      },
    });

    const route = emailType === "VERIFY" ? "verify-email" : "reset-password";

    const mailOptions = {
      from: "no-reply@example.com",
      to: email,
      subject:
        emailType === "VERIFY"
          ? "✅Verify your email."
          : "🗘Reset your password.",
      html: `<p>Click <a href="${environmentVariables.DOMAIN}/${route}?token=${encodeURIComponent(
        hashedToken,
      )}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}</p>`,
    };

    await transport.sendMail(mailOptions);
    return true;
  } catch (error: any) {
    console.error("Email sending failed:", error.message);
    return false;
  }
};
