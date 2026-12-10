import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { SITE_MARK_PATH, SITE_MARK_VIEWBOX } from "@/components/site-mark";
import { USER } from "@/features/profile/data/user";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const title =
    searchParams.get("title") ||
    `${USER.firstName} ${USER.lastName} — ${USER.jobTitle}`;

  const robotoCondensedMedium = await readFile(
    join(process.cwd(), "src/assets/fonts/RobotoCondensed-Medium.ttf")
  );

  return new ImageResponse(
    <div
      tw="w-full h-full flex flex-col items-center justify-center text-white bg-black p-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 120%, rgba(16,185,129,0.35), transparent 60%)",
      }}
    >
      <div tw="absolute flex inset-y-0 w-px border border-zinc-800 left-16" />
      <div tw="absolute flex inset-y-0 w-px border border-zinc-800 right-16" />
      <div tw="absolute flex inset-x-0 h-px border border-zinc-800 top-16" />
      <div tw="absolute flex inset-x-0 h-px border border-zinc-800 bottom-16" />

      <svg width={180} height={80} viewBox={SITE_MARK_VIEWBOX}>
        <path fill="#fafafa" d={SITE_MARK_PATH} />
      </svg>

      <h1
        tw="mt-12 mb-0 text-center font-medium"
        style={{ fontFamily: "RobotoCondensed", fontSize: 64 }}
      >
        {title}
      </h1>

      <p
        tw="mt-4 text-center text-zinc-400"
        style={{ fontFamily: "RobotoCondensed", fontSize: 28 }}
      >
        {USER.address}
      </p>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "RobotoCondensed",
          data: robotoCondensedMedium,
          weight: 500,
        },
      ],
    }
  );
}
