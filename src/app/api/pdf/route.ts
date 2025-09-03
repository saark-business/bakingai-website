import { NextRequest, NextResponse } from "next/server";
import path from "path";
const nodemailer = require("nodemailer");

export async function POST(req: NextRequest) {
  if (req.method !== "POST") return NextResponse.json({});
  const { email } = await req.json();
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  try {
    const pdfPath = path.join(process.cwd(), "public", "assets", "AI + SEO Playbook.pdf")
    await transporter.sendMail({
      from: `BakingAI ${process.env.MAIL_USER}`,
      to: email,
      subject: `Your AEO playbook is here!`,
      html: `
          <p>Hi there,</p>
          <p>Your <strong>AEO Playbook: Rank in Google's AI Overview in 2025</strong> is here.</p>

          
          <p>Best regards,<br/>BakingAI Team</p>
        `,
      attachments: {
        filename: "AEO.pdf",
        path: pdfPath,
        FileType: "application/pdf",
      },
    });

    return NextResponse.json({ message: "success" });
  } catch (e) {
    console.log(e);
    return NextResponse.json({ message: e });
  }
}
