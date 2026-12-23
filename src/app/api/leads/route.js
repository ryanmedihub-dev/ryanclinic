import { NextResponse } from "next/server";
import {
  extractClientIp,
  parseBoundedJson,
  processLeadSubmission,
} from "@/lib/leads";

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
    endpointPath: "/api/leads",
  });

  return NextResponse.json(payload, { status: httpStatus });
}
