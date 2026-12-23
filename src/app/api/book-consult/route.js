import { NextResponse } from "next/server";
import {
  extractClientIp,
  parseBoundedJson,
  processLeadSubmission,
} from "@/lib/leads";

/**
 * Independent consultation booking endpoint (`POST /api/book-consult`).
 * Accepts `{ name, phone, email, date, visit, city, notes }`, persists durably
 * in MongoDB (`source: "book-consult"`), and syncs directly to Ryan Medi Hub CRM
 * with `tag: "Form Leads"`.
 */
export const maxDuration = 30;

export async function POST(request) {
  const parsed = await parseBoundedJson(request);
  if (!parsed.ok) {
    return NextResponse.json(
      {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "validation_error",
        error: parsed.error,
      },
      { status: parsed.status }
    );
  }

  const ip = extractClientIp(request.headers);

  const { httpStatus, payload } = await processLeadSubmission(parsed.data, {
    ip,
    endpointPath: "/api/book-consult",
  });

  return NextResponse.json(payload, { status: httpStatus });
}
