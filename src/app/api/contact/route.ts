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

  // Hidden field people never see. If it's filled, a bot did it: accept quietly
  // and send nothing.
  if (readField(data, "hp_confirm")) {
    return NextResponse.json({ success: true });
  }

  const name = readField(data, "name", 120);
  const email = readField(data, "email", 200);
  const message = readField(data, "message", 5000);
  if (!name || !isEmail(email) || !message) {
    return fail("Please add your name, a valid email and a short message.", 400);
  }

  if (!isMailConfigured()) {
    console.error("GMAIL_APP_PASSWORD is not set, so the contact form cannot send email.");
    return fail("Email is not set up on the server.", 500);
  }

  try {
    await sendLead({
      heading: "New project inquiry",
      subject: `New lead from Genikode: ${name}`,
      fromName: "Genikode Contact Form",
      replyTo: email,
      rows: [
        ["Name", name],
        ["Email", email],
        ["Company", readField(data, "company", 200)],
        ["Needs", readField(data, "service", 100)],
        ["Budget", readField(data, "budget", 100)],
        ["Message", message],
      ],
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    // The SMTP reason (e.g. 535 "Username and Password not accepted") stays in
    // the server log rather than being sent to visitors.
    console.error("Failed to send contact email:", error);
    return fail("The message could not be sent.", 500);
  }
}
