import { SimpleTooltip } from "@/components/ui/tooltip";
import { USER } from "@/features/profile/data/user";
import { cn } from "@/lib/utils";
import { FlipSentences } from "@/registry/flip-sentences";

import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="screen-line-after flex border-x border-edge">
      <div className="shrink-0 border-r border-edge">
        <div className="mx-[2px] my-[3px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="size-32 rounded-full ring-2 ring-brand/50 ring-offset-2 ring-offset-background select-none sm:size-40"
            alt={`${USER.displayName}'s avatar`}
            src={USER.avatar}
            fetchPriority="high"
          />
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 -left-px h-8 sm:h-9"
          viewBox="0 0 90 60"
        >
          <title>Flag of South Africa</title>
          <defs>
            <clipPath id="t">
              <path d="m0 0 45 30L0 60z" />
            </clipPath>
            <clipPath id="f">
              <path d="m0 0h90v60H0z" />
            </clipPath>
          </defs>
          <path fill="#E03C31" d="m0 0h90v30H45z" />
          <path fill="#001489" d="m0 60h90V30H45z" />
          <g clipPath="url(#f)" fill="none">
            <path stroke="#FFF" strokeWidth="20" d="m90 30H45L0 0v60l45-30" />
            <path
              fill="#000"
              stroke="#ffb81c"
              strokeWidth="20"
              clipPath="url(#t)"
              d="m0 0 45 30L0 60"
            />
            <path
              stroke="#007749"
              strokeWidth="12"
              d="m0 0 45 30h45M0 60l45-30"
            />
          </g>
        </svg>
      </div>

      <div className="flex flex-1 flex-col">
        <div
          className={cn(
            "flex grow items-end pb-1 pl-4",
            "bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:var(--color-edge)]/56"
          )}
        >
          <div className="line-clamp-1 font-mono text-xs text-zinc-400 select-none max-sm:hidden dark:text-zinc-600">
            {USER.username}@johannesburg
            <span className="text-brand">:~$</span> whoami
            <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-brand/70 motion-reduce:animate-none" />
          </div>
        </div>

        <div className="border-t border-edge">
          <h1 className="flex items-center pl-4 text-3xl font-semibold">
            {USER.firstName}
            <span className="ml-2 font-normal text-muted-foreground max-[380px]:hidden">
              {USER.lastName}
            </span>
            &nbsp;
            <SimpleTooltip content="Verified">
              <VerifiedIcon className="size-[0.6em] translate-y-px text-info select-none" />
            </SimpleTooltip>
          </h1>

          <div className="h-12 border-t border-edge py-1 pl-4 sm:h-auto">
            <FlipSentences sentences={USER.flipSentences} />
          </div>
        </div>
      </div>
    </div>
  );
}
