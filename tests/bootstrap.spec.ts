import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("XRORA Homepage", () => {
  test("mostra il titolo, il cielo e passa axe-core", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto("./");
    expect(response?.status()).toBe(200);

    await expect(page.locator("html")).toHaveAttribute("lang", "it");
    await expect(page.locator("main#main-content")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: "XRORA" }),
    ).toBeVisible();
    await expect(page.locator("#sky")).toBeAttached();

    await page.waitForTimeout(1000);
    const a11y = await new AxeBuilder({ page }).analyze();
    expect(a11y.violations).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

test.describe("XRORA pagine interne", () => {
  for (const [path, heading] of [
    ["prodotti/", "Prodotti"],
    ["prodotti/privati/", "Privati"],
    ["prodotti/aziende/", "Aziende"],
    ["prodotti/progetti-speciali/", "Progetti speciali"],
    ["chi-siamo/", "Chi siamo"],
    ["contatti/", "Contatti"],
    ["blog/", "Blog"],
    ["portfolio/", "Portfolio"],
    ["portfolio/esempio-studio-tecnico/", "Il sito di uno studio tecnico"],
    ["privacy-policy/", "Privacy Policy"],
    ["cookie-policy/", "Cookie Policy"],
  ] as const) {
    test(`/${path} si apre e passa axe-core`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(
        page.getByRole("heading", { level: 1, name: heading }),
      ).toBeVisible();
      await page.waitForTimeout(1000);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
