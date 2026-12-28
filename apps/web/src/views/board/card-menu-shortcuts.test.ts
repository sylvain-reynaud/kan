import { describe, expect, it } from "vitest";

import { CARD_MENU_SHORTCUTS, getCardMenuAction } from "./card-menu-shortcuts";

const press = (key: string, modifiers = {}) =>
  getCardMenuAction({
    key,
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    ...modifiers,
  });

describe("getCardMenuAction", () => {
  it.each([
    ["o", "open"],
    ["l", "labels"],
    ["m", "members"],
    ["d", "dueDate"],
    ["v", "move"],
    ["c", "copyLink"],
    ["i", "copyTicketId"],
    ["u", "duplicate"],
    ["a", "archive"],
    ["Delete", "delete"],
  ])("maps %s to %s", (key, action) => {
    expect(press(key)).toBe(action);
  });

  it("ignores case", () => {
    expect(press("A")).toBe("archive");
    expect(press("a")).toBe("archive");
  });

  it.each(["ctrlKey", "metaKey", "altKey"])("ignores keys with %s", (name) => {
    expect(press("a", { [name]: true })).toBeNull();
  });

  it.each(["b", "Enter", "Escape", "ArrowDown", "Tab", " ", "Backspace"])(
    "leaves %j alone",
    (key) => {
      expect(press(key)).toBeNull();
    },
  );

  it("gives every action its own key", () => {
    const keys = Object.values(CARD_MENU_SHORTCUTS);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
