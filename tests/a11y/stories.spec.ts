import { test } from "@playwright/test";
import { openStory, stories, themes } from "../support/stories.ts";
import { expectNoAxeViolations, expectReflow } from "./checks.ts";

for (const story of stories) {
  for (const theme of themes) {
    test(`${story.title}, ${story.name}, ${theme}`, async ({ page }) => {
      await openStory(page, story.id, theme);
      await expectNoAxeViolations(page);
      if (theme === "light") await expectReflow(page);
    });
  }
}
