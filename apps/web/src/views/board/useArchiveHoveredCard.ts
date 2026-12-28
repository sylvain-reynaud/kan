import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useMemo, useRef } from "react";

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
    archive: { mutateAsync },
  } = useCardArchive();
  const archivingIds = useRef(new Set<string>());

  const shortcut = useMemo<KeyboardShortcut>(
    () => ({
      type: "PRESS",
      stroke: { key: CARD_MENU_SHORTCUTS.archive },
      action: () => {
        if (!enabled) return;
        const cardPublicId = getHoveredCardId();
        if (!cardPublicId || isPlaceholderPublicId(cardPublicId)) return;
        if (archivingIds.current.has(cardPublicId)) return;
        archivingIds.current.add(cardPublicId);
        void mutateAsync({ cardPublicId })
          // The mutation's onError already tells the user.
          .catch(() => undefined)
          .finally(() => archivingIds.current.delete(cardPublicId));
      },
      description: t`Archive card`,
      group: "ACTIONS",
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled, mutateAsync, i18n.locale],
  );

  useKeyboardShortcut(shortcut);
}
