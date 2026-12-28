import type { Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

import { apiBaseURL } from "../support/api-base-url";
import { AuthPage } from "../support/pages/auth-page";
import { BoardPage } from "../support/pages/board-page";
import { DashboardPage } from "../support/pages/dashboard-page";
import { SelfHostedOnboardingPage } from "../support/pages/self-hosted-onboarding-page";
import { createTestUser } from "../support/test-user";
import { waitForApi } from "../support/wait-for-api";

const LIVE = { timeout: 15_000 };

const cardOnBoard = (page: Page, title: string) =>
  page.locator("[data-card-id]").filter({ hasText: title });

const badgeOn = (page: Page, title: string) =>
  cardOnBoard(page, title).getByText("Claude is working");

async function reloadWithLiveUpdates(page: Page) {
  const stream = page.waitForResponse((res) =>
    /\/boards\/[^/]+\/events$/.test(res.url()),
  );
  await page.reload();
  await stream;
}

test(
  "a card shows when Claude is working on it until that is finished or removed",
  { tag: "@self-hosted" },
  async ({ page }) => {
    const user = createTestUser();
    const board = new BoardPage(page);
    await new AuthPage(page).signUp(user);
    await new SelfHostedOnboardingPage(page).createFirstWorkspace(
      "E2E Test Workspace",
    );
    await new DashboardPage(page).expectSignedInAs(user);
    await board.createBoard("E2E Test Board");
    await board.createList("To do");
    await board.createCard("Claude card", "To do");
    await board.createCard("Other card", "To do");
    await reloadWithLiveUpdates(page);

    const cardPublicId = await cardOnBoard(page, "Claude card").getAttribute(
      "data-card-id",
    );
    const claudeWorkUrl = `${apiBaseURL}/v1/cards/${cardPublicId}/claude-work`;
    const badge = badgeOn(page, "Claude card");
    const removeBadge = page.getByRole("menuitem", {
      name: "Remove Claude badge",
    });
    await expect(cardOnBoard(page, "Claude card")).toBeVisible();
    await expect(badge).toHaveCount(0);

    await expect(await page.request.put(claudeWorkUrl)).toBeOK();
    await expect(badge).toBeVisible(LIVE);
    await expect(badgeOn(page, "Other card")).toHaveCount(0);

    await expect(await page.request.delete(claudeWorkUrl)).toBeOK();
    await expect(badge).toHaveCount(0, LIVE);
    await board.openCardMenu("Claude card");
    await expect(removeBadge).toHaveCount(0);
    await page.keyboard.press("Escape");

    await expect(await page.request.put(claudeWorkUrl)).toBeOK();
    await expect(badge).toBeVisible(LIVE);
    await board.openCardMenu("Claude card");
    const removed = waitForApi(page, "DELETE", /^\/cards\/[^/]+\/claude-work$/);
    await removeBadge.click();
    expect((await removed).ok()).toBe(true);
    await expect(badge).toHaveCount(0);

    await page.reload();
    await expect(cardOnBoard(page, "Claude card")).toBeVisible();
    await expect(badge).toHaveCount(0);
  },
);
