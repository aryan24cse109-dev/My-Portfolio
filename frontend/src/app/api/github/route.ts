import { NextResponse } from "next/server";
import { getCommandActivity, getGitHubDashboard } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const data = searchParams.get("period") === "rolling"
    ? await getCommandActivity()
    : await getGitHubDashboard(Number(searchParams.get("year")), searchParams.get("includePullRequests") === "true");
  return NextResponse.json(data, { headers: { "Cache-Control": "private, max-age=0, must-revalidate" } });
}
