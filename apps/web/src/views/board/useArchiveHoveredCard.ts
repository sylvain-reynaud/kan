import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useMemo } from "react";

import type { KeyboardShortcut } from "~/providers/keyboard-shortcuts";
import { useCardArchive } from "~/hooks/useCardArchive";
import { useKeyboardShortcut } from "~/providers/keyboard-shortcuts";
import { isPlaceholderPublicId } from "~/utils/helpers";
import { CARD_MENU_SHORTCUTS } from "./card-menu-shortcuts";

// Matches on the card's wrapper, so its actions button counts as the card. A
// card being dragged is :active.
const HOVERED_CARD_SELECTOR = ":hover:not(:active) > [data-card-id]";

const getHoveredCardId = () =>
  document.querySelector<HTMLElement>(HOVERED_CARD_SELECTOR)?.dataset.cardId;

export function useArchiveHoveredCard({ enabled }: { enabled: boolean }) {
  const { i18n } = useLingui();
  const {
    archive: { mutate, isPending },
  } = useCardArchive();

  const shortcut = useMemo<KeyboardShortcut>(
    () => ({
      type: "PRESS",
      stroke: { key: CARD_MENU_SHORTCUTS.archive },
      action: () => {
        if (!enabled || isPending) return;
        const cardPublicId = getHoveredCardId();
        if (!cardPublicId || isPlaceholderPublicId(cardPublicId)) return;
        mutate({ cardPublicId });
      },
      description: t`Archive card`,
      group: "ACTIONS",
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled, isPending, mutate, i18n.locale],
  );

  useKeyboardShortcut(shortcut);
}
