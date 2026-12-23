import { NextResponse } from "next/server";
import {
  extractClientIp,
  parseBoundedJson,
  processLeadSubmission,
} from "@/lib/leads";

/**
 * Independent appointment endpoint (`POST /api/send-to-sheet`).
 * Preserves the endpoint path and `{ name, phone, email, visitDate, visit,
 * location, remarks }` contract, persists durably in MongoDB
 * (`source: "send-to-sheet"`), and syncs directly to Ryan Medi Hub CRM
 * with `tag: "Form Leads"` (no Google Sheets write).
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
    endpointPath: "/api/send-to-sheet",
  });

  return NextResponse.json(payload, { status: httpStatus });
}
