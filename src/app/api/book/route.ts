import { NextRequest, NextResponse } from "next/server";
const nodemailer = require("nodemailer");

export async function POST(req: NextRequest) {
  if (req.method !== "POST") return NextResponse.json({});
  const {
    firstName,
    lastName,
    workEmail,
    phoneNumber,
    companyName,
    additionalInfo,
  } = await req.json();
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: workEmail,
      to: process.env.MAIL_USER,
      subject: `New Contact Form Submission`,
      text: `Name: ${firstName} ${lastName} \nEmail: ${workEmail}\nCompany Name: ${companyName} \nPhone: ${phoneNumber} \nadditional Info: ${additionalInfo}`,
    });

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: workEmail,
      subject: `Thanks for contacting us!`,
      html: `
        <p>Hi ${firstName} ${lastName},</p>
        <p>Thanks for reaching out! We’ve received your message and will get back to you shortly.</p>
        <p>Best regards,<br/>Team</p>
      `,
    });

    return NextResponse.json({ message: "success" });
  } catch (e) {
    console.log(e);
    return NextResponse.json({ message: e });
  }
}
