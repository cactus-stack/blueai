import { NextResponse } from "next/server";
import {
  DEFAULT_REGION,
  regionFromMxCode,
  REGIONS,
  type RegionId,
} from "@/lib/regions";

export const runtime = "edge";

function pickClientIp(req: Request): string | null {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip");
}

async function lookupRegionByIp(ip: string | null): Promise<RegionId | null> {
  if (!ip) return null;
  try {
    const res = await fetch(
      `https://ipapi.co/${encodeURIComponent(ip)}/json/`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      country_code?: string;
      region_code?: string;
    };
    if (data.country_code !== "MX") return null;
    return regionFromMxCode(data.region_code);
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const ip = pickClientIp(req);
  const detected = await lookupRegionByIp(ip);
  const primary = detected ?? DEFAULT_REGION;
  const region = REGIONS[primary];
  const secondary = REGIONS[region.secondaryRegion];

  return NextResponse.json({
    primary: region,
    secondary,
    detected: Boolean(detected),
  });
}
