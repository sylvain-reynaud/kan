import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { SiClaude } from "react-icons/si";
import { twMerge } from "tailwind-merge";

import Badge from "~/components/Badge";

const iconClass =
  "h-2 w-2 shrink-0 scale-125 text-[#d97757] motion-safe:animate-pulse";

export function ClaudeWorkingIcon({ className }: { className?: string }) {
  useLingui();

  return (
    <SiClaude
      role="img"
      title={t`Claude is working`}
      className={twMerge(iconClass, className)}
    />
  );
}

export default function ClaudeBadge() {
  useLingui();

  return (
    <Badge
      value={t`Claude is working`}
      className="bg-[#d97757]/15 text-[#8f3f22] ring-[#d97757]/40 dark:bg-[#d97757]/20 dark:text-[#f3b39c] dark:ring-[#d97757]/50"
      iconLeft={<SiClaude aria-hidden="true" className={iconClass} />}
    />
  );
}
