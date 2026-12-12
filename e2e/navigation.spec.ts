import { expect, test } from "@playwright/test";

test("shared navigation identifies pages and supports the mobile keyboard menu", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "./work/enterprise-data/",
    "./resume/",
    "./work/dsa-dojo/",
    "./work/pay-period-planner/",
  ]) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    const nav = page.getByRole("navigation", {
      name: "Primary navigation",
      exact: true,
    });
    await expect(nav).toBeHidden();
    const menu = page.locator("#site-menu-toggle");
    await menu.click();
    await expect(nav).toBeVisible();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.click();
    if (route.includes("resume"))
      await expect(
        nav.getByRole("link", { name: "Resume", exact: true }),
      ).toHaveAttribute("aria-current", "page");
    if (route.includes("work"))
      await expect(
        nav.getByRole("link", { name: route.includes("enterprise-data") ? "Experience" : "Projects", exact: true }),
      ).toHaveAttribute("aria-current", "page");
    await nav.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact h2")).toBeInViewport();
    await expect(menu).toBeHidden();
    await expect(nav).toBeVisible();
    for (const [name, hash] of [["Experience", "professional"], ["Projects", "projects"], ["Contact", "contact"]]) {
      const link = nav.getByRole("link", { name, exact: true });
      await link.click();
      await expect(page).toHaveURL(new RegExp("#" + hash + "$"));
      await expect(page.locator("#" + hash + " h2")).toBeInViewport();
      await expect(link).toHaveAttribute("aria-current", "location");
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("./");
  const mark = page.locator(".site-brand img");
  const ratio = await mark.evaluate((image) => {
    const r = image.getBoundingClientRect();
    return r.width / r.height;
  });
  const intrinsicRatio = await mark.evaluate(
    (image) =>
      (image as HTMLImageElement).naturalWidth /
      (image as HTMLImageElement).naturalHeight,
  );
  expect(ratio).toBeCloseTo(intrinsicRatio, 2);
  const theme = page.getByRole("button", { name: "Dark theme" });
  await theme.focus();
  await page.keyboard.press("Escape");
  await expect(theme).toBeFocused();
  await page.screenshot({
    path: "../output/architecture-diagrams/portfolio-shared-navigation.png",
  });
  await page.goto("./resume/");
  await page.screenshot({
    path: "../output/architecture-diagrams/resume-shared-navigation.png",
  });
});
