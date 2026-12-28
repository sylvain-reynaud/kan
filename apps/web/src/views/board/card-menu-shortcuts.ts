export const CARD_MENU_SHORTCUTS = {
  open: "O",
  labels: "L",
  members: "M",
  dueDate: "D",
  move: "V",
  copyLink: "C",
  copyTicketId: "I",
  duplicate: "U",
  archive: "A",
  delete: "Delete",
} as const;

export type CardMenuAction = keyof typeof CARD_MENU_SHORTCUTS;

interface KeyPress {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
}

const actionsByKey = new Map(
  Object.entries(CARD_MENU_SHORTCUTS).map(([action, key]) => [
    key.toLowerCase(),
    action as CardMenuAction,
  ]),
);

export function getCardMenuAction({
  key,
  ctrlKey,
  metaKey,
  altKey,
}: KeyPress): CardMenuAction | null {
  if (ctrlKey || metaKey || altKey) return null;
  return actionsByKey.get(key.toLowerCase()) ?? null;
}
