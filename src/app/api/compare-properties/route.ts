import { NextRequest, NextResponse } from "next/server";
import { mockProperty } from "@/lib/mock";
import { Property } from "@/lib/types";

type Body = { urls?: string[] };

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Body;
  const urls = Array.isArray(body?.urls) ? body.urls.filter(Boolean) : [];

  if (urls.length < 2 || urls.length > 5) {
    return NextResponse.json(
      { error: "Provide between 2 and 5 URLs." },
      { status: 400 }
    );
  }

  const properties: Property[] = urls.map((url, i) => mockProperty(url, i));
  return NextResponse.json({ properties });
}
