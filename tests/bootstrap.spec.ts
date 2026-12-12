import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("XRORA Homepage", () => {
  test("renders the hero, supports theme persistence, and passes axe-core in both themes", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto("./");
    expect(response?.status()).toBe(200);

    await expect(page.locator("html")).toHaveAttribute("lang", "it");
    await expect(page.locator("main#main-content")).toBeVisible();

    await expect(page.locator("#top")).toBeVisible();

    const themeButton = page.getByRole("button", {
      name: /Passa al tema/,
    });
    await expect(themeButton).toBeVisible();

    const html = page.locator("html");
    const wasDark = await html.evaluate((el) => el.classList.contains("dark"));
    await themeButton.click();
    await expect
      .poll(() => html.evaluate((el) => el.classList.contains("dark")))
      .toBe(!wasDark);

    await page.reload();
    await expect
      .poll(() => html.evaluate((el) => el.classList.contains("dark")))
      .toBe(!wasDark);

    await page.waitForTimeout(1000);
    const a11yCurrent = await new AxeBuilder({ page }).analyze();
    expect(a11yCurrent.violations).toEqual([]);

    await themeButton.click();
    await page.waitForTimeout(1000);
    const a11yOther = await new AxeBuilder({ page }).analyze();
    expect(a11yOther.violations).toEqual([]);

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
