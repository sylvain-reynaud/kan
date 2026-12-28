import type { RefObject } from "react";
import { t } from "@lingui/core/macro";
import { useContext } from "react";
import { HiEllipsisHorizontal } from "react-icons/hi2";
import { twMerge } from "tailwind-merge";

import { OpenCardMenuContext } from "./CardContextMenu";

interface CardActionsButtonProps {
  cardPublicId: string;
  cardRef: RefObject<HTMLElement | null>;
}

export default function CardActionsButton({
  cardPublicId,
  cardRef,
}: CardActionsButtonProps) {
  const isMenuOpen = useContext(OpenCardMenuContext) === cardPublicId;

  const openMenu = (clientX: number, clientY: number) =>
    cardRef.current?.dispatchEvent(
      new MouseEvent("contextmenu", {
        bubbles: true,
        cancelable: true,
        clientX,
        clientY,
      }),
    );

  return (
    <button
      type="button"
      aria-label={t`Card actions`}
      aria-haspopup="menu"
      aria-expanded={isMenuOpen}
      // Keeps a press here from dragging the list.
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        const { left, bottom } = e.currentTarget.getBoundingClientRect();
        openMenu(left, bottom);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        openMenu(e.clientX, e.clientY);
      }}
      className={twMerge(
        "absolute top-1.5 right-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-[5px] text-light-900 opacity-0 transition-opacity group-hover/card:opacity-100 group-has-focus-visible/card:opacity-100 hover:bg-light-200 dark:text-dark-900 dark:hover:bg-dark-400 [@media(hover:none)]:opacity-100 [@media(hover:none)]:after:absolute [@media(hover:none)]:after:-inset-1.5",
        isMenuOpen && "bg-light-200 opacity-100 dark:bg-dark-400",
      )}
    >
      <HiEllipsisHorizontal className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
