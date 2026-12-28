import type { z } from "zod";
import { MCP_TOOL_METADATA_KEY } from "@rekog/mcp-nest";
import { describe, expect, it, vi } from "vitest";

import type { CardService } from "../../../card/card.service.js";
import { CreateCardSchema } from "../../../card/dto/card.dto.js";
import { CardTools } from "../card.tools.js";

const createCardDescriptor = Object.getOwnPropertyDescriptor(
  CardTools.prototype,
  "createCard",
);
const { parameters } = Reflect.getMetadata(
  MCP_TOOL_METADATA_KEY,
  createCardDescriptor?.value as object,
) as { parameters: z.ZodType };

const card = { listPublicId: "list_1234567", title: "Fix login bug" };

describe("create_card parameters", () => {
  it("adds the card at the start of the list by default", () => {
    expect(parameters.parse(card)).toMatchObject({ position: "start" });
  });

  it.each(["start", "end"] as const)("keeps an explicit %s", (position) => {
    expect(parameters.parse({ ...card, position })).toMatchObject({ position });
  });

  it("leaves position required in the REST schema", () => {
    const result = CreateCardSchema.safeParse({
      ...card,
      description: "",
      labelPublicIds: [],
      memberPublicIds: [],
    });

    expect(result.error?.issues.map(({ path }) => path)).toEqual([
      ["position"],
    ]);
  });
});

describe("claude work", () => {
  const args = { cardPublicId: "card_1234567" };
  const request = {
    user: { id: "user-1", name: "Ada", email: "ada@example.com" },
  };

  it.each(["startClaudeWork", "finishClaudeWork"] as const)(
    "%s acts on the card as the signed-in user",
    async (method) => {
      const call = vi.fn().mockResolvedValue({ success: true });
      const tools = new CardTools({
        [method]: call,
      } as unknown as CardService);

      await expect(tools[method](args, undefined, request)).resolves.toEqual({
        success: true,
      });
      expect(call).toHaveBeenCalledExactlyOnceWith({
        ...args,
        userId: "user-1",
      });
    },
  );
});
