import { NextResponse } from "next/server";

type LeadPayload = {
  name: string;
  phone: string;
  email: string;
  message: string;
  citySlug: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<LeadPayload>;

  if (!body.name || !body.phone || !body.email || !body.message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const leadRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source: "website",
    status: "new",
    ...body,
  };

  console.log("LEAD_RECEIVED", leadRecord);

  // TODO: Insert into DB (PostgreSQL / Supabase / CRM)
  // TODO: Trigger email notification via provider (Resend/SendGrid)

  return NextResponse.json({ success: true, leadId: leadRecord.id }, { status: 201 });
}
