import { NextResponse } from "next/server";
import { isEmail, isMailConfigured, readField, sendLead } from "@/lib/leadMail";

const fail = (message: string, status: number) =>
  NextResponse.json({ success: false, message }, { status });

export async function POST(req: Request) {
  let data: unknown;
  try {
    data = await req.json();
  } catch {
    return fail("The form could not be read.", 400);
  }

  const name = readField(data, "name", 120);
  const email = readField(data, "email", 200);
  if (!name || !isEmail(email)) {
    return fail("Please add your name and a valid email.", 400);
  }

  if (!isMailConfigured()) {
    console.error("GMAIL_APP_PASSWORD is not set, so the offer form cannot send email.");
    return fail("Email is not set up on the server.", 500);
  }

  try {
    await sendLead({
      heading: "New $400 website offer client",
      subject: `New $400 offer lead: ${name}`,
      fromName: "Genikode Offer Form",
      replyTo: email,
      rows: [
        ["Name", name],
        ["Email", email],
        ["Phone", readField(data, "phone", 60)],
        ["Website type", readField(data, "websiteType", 100)],
        ["Major sections", readField(data, "sections", 1000)],
        ["Target domain", readField(data, "domain", 200)],
        ["Reference link", readField(data, "referenceLink", 500)],
      ],
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send offer email:", error);
    return fail("The message could not be sent.", 500);
  }
}
