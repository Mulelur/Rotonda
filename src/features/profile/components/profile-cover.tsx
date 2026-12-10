import { BrandContextMenu } from "@/components/brand-context-menu";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { SiteMark } from "@/components/site-mark";
import { USER } from "@/features/profile/data/user";
import { cn } from "@/lib/utils";

export function ProfileCover() {
  return (
    <BrandContextMenu>
      <div
        className={cn(
          "relative aspect-2/1 overflow-hidden border-x border-edge select-none sm:aspect-3/1",
          "flex flex-col items-center justify-center gap-4 text-black dark:text-white",
          "screen-line-before screen-line-after before:-top-px after:-bottom-px",
          "bg-black/0.75 bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center [--pattern-foreground:var(--color-zinc-950)]/5 dark:bg-white/0.75 dark:[--pattern-foreground:var(--color-white)]/5"
        )}
      >
        <FlickeringGrid
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          color="#10b981"
          maxOpacity={0.25}
          flickerChance={0.15}
        />

        {/* Soft brand glow behind the mark */}
        <div
          className="pointer-events-none absolute inset-x-0 -bottom-1/2 h-full bg-[radial-gradient(ellipse_at_center,var(--color-brand)_0%,transparent_65%)] opacity-15 dark:opacity-20"
          aria-hidden
        />

        <SiteMark
          id="js-cover-mark"
          className="relative h-14 w-auto animate-fade-up sm:h-20"
          aria-hidden
        />

        <p className="relative animate-fade-up font-mono text-xs tracking-widest text-muted-foreground uppercase [animation-delay:150ms] sm:text-sm">
          {USER.jobTitle}
          <span className="mx-2 text-brand">/</span>
          Johannesburg, ZA
        </p>
      </div>
    </BrandContextMenu>
  );
}
