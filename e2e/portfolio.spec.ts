import { expect, type Locator, type Page, test } from "@playwright/test";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const homePath = "./";
const caseStudyPath = "./work/pay-period-planner/";

async function expectNoHorizontalOverflow(page: Page) {
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
}

async function expectFirstViewportHint(page: Page, selector: string) {
  await expect
    .poll(() =>
      page.locator(selector).evaluate((element) => {
        const top = element.getBoundingClientRect().top;
        return top >= 0 && top < window.innerHeight;
      }),
    )
    .toBe(true);
}

async function expectImageLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect
    .poll(() =>
      image.evaluate(
        (element) =>
          element instanceof HTMLImageElement && element.naturalWidth > 0,
      ),
    )
    .toBe(true);
}

async function expectAnchorBelowRail(
  page: Page,
  linkName: string,
  targetSelector: string,
) {
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  if (!await page.getByRole("link", { name: linkName, exact: true }).isVisible() && await menu.isVisible()) await menu.click();
  await page.getByRole("link", { name: linkName, exact: true }).click();
  await expect
    .poll(() =>
      page.evaluate((selector) => {
        const target = document.querySelector(selector);
        const rail = document.querySelector(".case-navigation, .site-header");

        if (!(target instanceof HTMLElement) || !(rail instanceof HTMLElement)) {
          return false;
        }

        return (
          target.getBoundingClientRect().top >=
          rail.getBoundingClientRect().bottom - 1
        );
      }, targetSelector),
    )
    .toBe(true);
}

test("connects the portfolio, case study, screenshots, and resume", async ({
  page,
  request,
}) => {
  await page.goto(homePath);

  await expect(page).toHaveTitle("Matthew Clark | Senior Software Engineer");
  await expect(
    page.getByRole("heading", { name: "Matthew Clark", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Experience", exact: true }),
  ).toHaveAttribute("href", "#professional");
  await expect(
    page.getByRole("link", { name: "Projects", exact: true }),
  ).toHaveAttribute("href", "#projects");

  const caseStudyLink = page.getByRole("link", { name: "How saves work", exact: true });
  await expect(caseStudyLink).toHaveAttribute("href", `${basePath}/work/pay-period-planner/`);
  const lesson = page.getByRole("link", { name: /^Try the lesson/ });
  await expect(lesson).toHaveAttribute(
    "href",
    "https://everdein.github.io/dsa-dojo/studio/#lesson=arrays%2Ffind-largest",
  );
  await expect(lesson).toHaveAttribute("target", "_blank");
  await expectImageLoaded(page.locator('.intro img'));
  for (const file of ["pay-period-planner-overview.png", "dsa-dojo-lesson.png"]) {
    await expectImageLoaded(page.locator(`.work img[src*="${file}"]`));
  }
  for (const area of [".intro", "#contact"]) {
    const resumeLink = page.locator(area).getByRole("link", { name: "Résumé", exact: true });
    await expect(resumeLink).toHaveAttribute("href", `${basePath}/resume/`);
  }

  const goodreadsLink = page.getByRole("link", {
    name: "Goodreads (opens in a new tab)",
    exact: true,
  });
  await expect(goodreadsLink).toHaveAttribute(
    "href",
    "https://www.goodreads.com/everdein",
  );
  await expect(
    goodreadsLink.locator("xpath=ancestor::footer"),
  ).toHaveCount(1);

  const emailLink = page.getByRole("link", {
    name: "Email Matthew",
    exact: true,
  });
  await expect(emailLink).toHaveAttribute("href", "mailto:everdein@gmail.com");
  await expect(
    emailLink.locator("xpath=ancestor::*[@id='contact']"),
  ).toHaveCount(1);

  const resumeResponse = await request.get("./matthew-clark-resume.pdf");
  expect(resumeResponse.ok()).toBe(true);
  expect(resumeResponse.headers()["content-type"]).toContain("application/pdf");

  await caseStudyLink.click();
  await expect(page).toHaveURL(
    new RegExp(`${basePath}/work/pay-period-planner/?$`),
  );
  await expect(
    page.getByRole("heading", { name: "Pay Period Planner", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "qualified evidence report" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/everdein/pay-period-planner/blob/main/docs/engineering-evidence.md",
  );
  await expect(
    page.getByText("durable risk coverage across product behavior", {
      exact: false,
    }),
  ).toBeVisible();

  await expect
    .poll(() =>
      page.evaluate(() => {
        const ledger = document.querySelector(".case-study-section-heading");
        const actions = document.querySelector(".case-study-action-list");

        if (
          !(ledger instanceof HTMLElement) ||
          !(actions instanceof HTMLElement)
        ) {
          return Number.POSITIVE_INFINITY;
        }

        const ledgerBounds = ledger.getBoundingClientRect();
        const actionBounds = actions.getBoundingClientRect();
        const ledgerCenter = ledgerBounds.left + ledgerBounds.width / 2;
        const actionCenter = actionBounds.left + actionBounds.width / 2;

        return Math.abs(ledgerCenter - actionCenter);
      }),
    )
    .toBeLessThanOrEqual(1);

  const overview = page.getByRole("img", {
    name: "Pay Period Planner household overview with projection, balances, cash flow, and calendar summaries",
  });
  await expectImageLoaded(overview);
  await expectImageLoaded(
    page.getByRole("img", {
      name: "Pay Period Planner next-paycheck projection with planning schedule, selected inputs, and possible allocations",
    }),
  );
  await expectImageLoaded(
    page.getByRole("img", {
      name: "Pay Period Planner monthly withdrawals workflow at a 390 pixel mobile viewport",
    }),
  );
});

test("persists the selected color theme", async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem("matthew-clark-portfolio-theme")) localStorage.setItem("matthew-clark-portfolio-theme", "light"); });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(homePath);

  const themeToggle = page.getByRole("button", {
    name: "Dark theme",
    exact: true,
  });
  await expect(themeToggle).toHaveAttribute("aria-pressed", "false");
  const lightHeading = await page.locator("h1").evaluate(el => getComputedStyle(el).color);

  await themeToggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("h1")).not.toHaveCSS("color", lightHeading);
  await expect(
    page.getByRole("button", {
      name: "Dark theme",
      exact: true,
    }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("button", {
      name: "Dark theme",
      exact: true,
    }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("engineering stories are keyboard accessible and fit a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(homePath);
  const stories = page.locator(".job details");
  await expect(stories).toHaveCount(3);
  for (const story of await stories.all()) {
    const summary = story.locator("summary");
    await expect(story.locator("p")).toBeHidden();
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(story.locator("p")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.keyboard.press("Space");
    await expect(story.locator("p")).toBeHidden();
  }
  await page.locator("#pbk-experience summary").click();
  await page.getByRole("link", { name: "See the recovery design" }).click();
  await expect(page).toHaveURL(/\/work\/enterprise-data\/#operations$/);
  await expect(page.locator("#operations h2")).toBeInViewport();
});

test("contains both routes across supported portfolio widths", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const viewport of [
    { width: 320, height: 800 },
    { width: 390, height: 844 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(viewport);

    await page.goto(homePath);
    await expectNoHorizontalOverflow(page);
    await expectFirstViewportHint(page, ".intro");
    await expect(page.locator(".intro").getByRole("link", { name: "Read the Fabric case study" })).toBeInViewport();

    await page.goto(caseStudyPath);
    await expectNoHorizontalOverflow(page);
    await expectFirstViewportHint(page, ".case-study-lead-visual");

    if (viewport.width <= 760) {
      await page.goto(homePath);
      await expectAnchorBelowRail(page, "Contact", "#contact");

      await page.goto(caseStudyPath);
      await expectAnchorBelowRail(page, "Evidence", "#evidence");
    }
  }
});

// Both theme palettes must keep primary action text readable, including hover.
test("primary actions retain accessible contrast in both themes", async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem("matthew-clark-portfolio-theme")) localStorage.setItem("matthew-clark-portfolio-theme", "light"); });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(homePath);
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", { name: "Dark theme", exact: true }).click();
    const link = page.getByRole("link", { name: "Read the Fabric case study", exact: true });
    for (const hover of [false, true]) {
      if (hover) await link.hover();
      else await page.mouse.move(0, 0);
      const ratio = await link.evaluate((element) => {
        const style = getComputedStyle(element);
        const luminance = (color: string) => {
          const channels = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map((value) => {
            const channel = value / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
          return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
        };
        const text = luminance(style.color);
        const background = luminance(style.backgroundColor);
        return (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05);
      });
      expect(ratio, theme + (hover ? " hovered" : " normal")).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test("defaults to Dark Modern even with a light operating-system preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(homePath);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(31, 31, 31)");
  await expect(page.locator(".intro")).toContainText("Senior Software Engineer");
  await page.getByRole("button", { name: "Dark theme", exact: true }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("project actions remain identifiable and both case studies stay contained", async ({ page }) => {
  await page.goto(homePath);
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.getByRole("button", { name: "Dark theme", exact: true }).click();
    for (const name of ["How saves work", "Read about playback"]) {
      const action = page.locator(".work").getByRole("link", { name, exact: true });
      await expect(action).toHaveText(name);
      await expect(action).toBeVisible();
    }
  }
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./work/dsa-dojo/");
    await expectNoHorizontalOverflow(page);
  }
  await page.goto(homePath);
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "../output/brand-rollout/portfolio-projects-cleanup.png" });
  await page.goto("./resume/");
  await expect(page.getByRole("link", { name: "DSA Dojo", exact: true })).toHaveAttribute("href", `${basePath}/work/dsa-dojo/`);
  await page.screenshot({ path: "../output/brand-rollout/portfolio-resume-cleanup.png" });
});

test("paired headings and content columns never overlap", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const routes = [homePath, "./resume/", caseStudyPath, "./work/dsa-dojo/"];
  for (const theme of ["dark", "light"]) {
    await page.goto(homePath);
    const toggle = page.getByRole("button", { name: "Dark theme", exact: true });
    if (theme === "light") await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    for (const width of [320, 390, 760, 768, 880, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of routes) {
        await page.goto(route);
        const collisions = await page.evaluate(() => {
          const groups = document.querySelectorAll(".intro, .job, .work, .case-study-section-heading, .case-study-result, .resume-job-heading, .resume-heading");
          const textRects = (element: Element) => {
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
            const rects: DOMRect[] = Array.from(element.matches("img") ? [element] : element.querySelectorAll("img")).map(image => image.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0);
            let node: Node | null;
            while ((node = walker.nextNode())) {
              if (!node.textContent?.trim() || node.parentElement?.closest(".sr-only")) continue;
              const range = document.createRange();
              range.selectNodeContents(node);
              rects.push(...Array.from(range.getClientRects()).filter(r => r.width > 0 && r.height > 0));
            }
            return rects;
          };
          const overlaps = (a: DOMRect, b: DOMRect) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
          return Array.from(groups).flatMap(group => {
            const columns = Array.from(group.children).map(textRects);
            const failures: string[] = [];
            for (let i = 0; i < columns.length; i++) {
              for (let j = i + 1; j < columns.length; j++) {
                if (columns[i].some(a => columns[j].some(b => overlaps(a, b)))) failures.push(`${group.className}: columns ${i + 1}/${j + 1}`);
              }
            }
            return failures;
          });
        });
        expect(collisions, `${theme} ${width}px ${route}`).toEqual([]);
      }
    }
  }
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(homePath);
  await page.locator("#projects h2").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "../output/brand-rollout/portfolio-overlap-fixed.png" });
});
