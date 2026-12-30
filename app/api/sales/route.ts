import { NextRequest, NextResponse } from "next/server";
import { salesByYear } from "@/data/sales";

export const dynamic = "force-static";

export function GET(request: NextRequest) {
  const rawYear = request.nextUrl.searchParams.get("year") ?? "2024";
  const year = Number(rawYear);

  if (!Number.isInteger(year) || !salesByYear[year]) {
    return NextResponse.json(
      { error: "Unsupported year. Choose 2022, 2023, or 2024." },
      { status: 400 }
    );
  }

  return NextResponse.json(salesByYear[year], {
    headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=600" },
  });
}