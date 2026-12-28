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

// How long Radix keeps adding letters to the same menu search.
const TYPEAHEAD_MS = 1000;

export const isTypeaheadKey = ({ key, ctrlKey, metaKey, altKey }: KeyPress) =>
  key.length === 1 && !ctrlKey && !metaKey && !altKey;

export const isTypingAhead = (lastTypedAt: number | null, now: number) =>
  lastTypedAt !== null && now - lastTypedAt < TYPEAHEAD_MS;

export function getCardMenuAction({
  key,
  ctrlKey,
  metaKey,
  altKey,
}: KeyPress): CardMenuAction | null {
  if (ctrlKey || metaKey || altKey) return null;
  return actionsByKey.get(key.toLowerCase()) ?? null;
}
