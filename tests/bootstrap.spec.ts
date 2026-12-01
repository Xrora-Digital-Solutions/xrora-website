import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("XRORA Homepage", () => {
  test("renders all sections, supports theme persistence, tabs, and passes axe-core in both themes", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page.locator("html")).toHaveAttribute("lang", "it");
    await expect(page.locator("main#main-content")).toBeVisible();

    for (const id of [
      "#top",
      "#chi-siamo",
      "#sviluppo-web",
      "#approccio",
      "#visione",
    ]) {
      await expect(page.locator(id)).toBeVisible();
    }

    const themeButton = page.getByRole("button", {
      name: /Passa al tema/,
    });
    await expect(themeButton).toBeVisible();

    const initialLabel = await themeButton.innerText();
    await themeButton.click();
    const toggledLabel = await themeButton.innerText();
    expect(toggledLabel).not.toBe(initialLabel);

    await page.reload();
    await expect(themeButton).toContainText(toggledLabel.trim());

    const approachTab = page.getByRole("tab", { name: "Direzione futura" });
    await approachTab.click();
    await expect(approachTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByText("Evoluzione verso Soluzioni Software"),
    ).toBeVisible();

    const a11yCurrent = await new AxeBuilder({ page }).analyze();
    expect(a11yCurrent.violations).toEqual([]);

    await themeButton.click();
    const a11yOther = await new AxeBuilder({ page }).analyze();
    expect(a11yOther.violations).toEqual([]);

    expect(consoleErrors).toEqual([]);
  });
});
