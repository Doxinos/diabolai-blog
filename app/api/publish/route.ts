import { NextResponse } from "next/server";

/**
 * POST /api/publish: switched off on 1 Dec 2026 (Peter). The blog is an archive and nothing new lands here.
 * New writing is published as guides at diabolai.com/guides, through the Sanity type "guide".
 * The old handler (markdown post, cover image, author and categories) is in git history:
 * restore this file from the commit before the one that switched it off.
 */
export async function POST() {
  return NextResponse.json(
    { error: "The blog is an archive. New writing is published as guides at diabolai.com/guides." },
    { status: 410 }
  );
}
