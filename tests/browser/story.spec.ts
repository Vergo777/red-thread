import { expect, test } from "@playwright/test";
import { resolve } from "node:path";

test("the story, year evidence and sources work by keyboard", async ({
  page,
}) => {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning")
      problems.push(message.text());
  });
  await page.goto("./");
  await expect(page).toHaveTitle("The Red Thread — Manchester · Maranello");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /The Living\s*Tapestry/,
  );
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to the story" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  await page
    .getByRole("link", { name: "Begin in 1878", exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/#prologue$/);
  await expect(page.locator("#prologue")).toBeFocused();
  await page.locator("#open-1999").press("Enter");
  await expect(page).toHaveURL(/\/archive\/before-barcelona\/$/);
  await expect(
    page.getByRole("heading", { name: "Before Barcelona", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "United 2–1 Tottenham" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Ferrari 1–2 in Monaco" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Compare the 1999 titles" })
    .press("Enter");
  await expect(page.locator("#evidence-1999")).toBeFocused();
  await page.getByRole("link", { name: /^2002:/ }).press("Enter");
  await expect(page).toHaveURL(/#evidence-2002$/);
  await expect(page.locator("#evidence-2002")).toContainText("Arsenal");
  await expect(page.locator("#evidence-2002")).toContainText(
    "Ferrari title year",
  );
  await expect(page.locator("#evidence-1999")).toBeHidden();
  await page.goBack();
  await expect(page.locator("#evidence-1999")).toBeVisible();
  await page
    .getByRole("link", { name: "Sources and method", exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/#sources$/);
  await expect(page.locator("#sources")).toBeFocused();
  await expect(page.getByRole("heading", { name: "Coverage" })).toBeVisible();
  expect(problems).toEqual([]);
});

test("all ten chart rows agree with their accessible table", async ({
  page,
}) => {
  await page.goto("./#tapestry");
  await page.locator("summary").press("Enter");
  await expect(page.getByRole("table")).toHaveAccessibleName(
    "1999–2008 championship comparison by year",
  );
  await expect(page.locator("tbody tr")).toHaveCount(10);
  const rendered = await page
    .locator("tbody tr")
    .evaluateAll((rows) =>
      rows.map((row) =>
        [...row.querySelectorAll("th, td")].map((cell) =>
          cell.textContent?.trim(),
        ),
      ),
    );
  expect(
    rendered
      .filter((row) => row[1] === "Yes" && row[2] === "Yes")
      .map((row) => row[0]),
  ).toEqual(["1999", "2000", "2001", "2003", "2007", "2008"]);
  for (const [year, united, ferrari] of rendered) {
    const mark = page.locator(`.year[data-year="${year}"]`);
    expect(
      (await mark.getAttribute("class"))?.split(" ").includes("football"),
    ).toBe(united === "Yes");
    expect(
      (await mark.getAttribute("class"))?.split(" ").includes("racing"),
    ).toBe(ferrari === "Yes");
  }
});

test("touch, reduced motion and deep links work with JavaScript disabled", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    await page.goto("./#evidence-2005");
    await expect(page.locator("#evidence-2005")).toBeVisible();
    await expect(page.locator("#evidence-2005")).toContainText(
      "Neither won the title",
    );
    await page.getByRole("link", { name: /^2008:/ }).tap();
    await expect(page.locator("#evidence-2008")).toBeVisible();
    await page.locator("summary").tap();
    await expect(page.getByRole("table")).toBeVisible();
    await page.goBack();
    await expect(page.locator("#evidence-2005")).toBeVisible();
    await page.goto("./#shared-date");
    await page.locator("#open-1999").tap();
    await expect(
      page.getByRole("heading", { name: "Before Barcelona" }),
    ).toBeVisible();
    await page
      .locator(".archive-breadcrumb")
      .getByRole("link", { name: "Return to the Tapestry" })
      .tap();
    await expect(page).toHaveURL(/#open-1999$/);
  } finally {
    await context.close();
  }
});

test("responsive layouts load their media and local links without overflow", async ({
  page,
}) => {
  for (const width of [320, 390, 720, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((element: HTMLImageElement) => element.naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const missingAnchors = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links
          .map((link) => link.getAttribute("href"))
          .filter((href) => !document.getElementById(href?.slice(1) ?? "")),
      );
    expect(missingAnchors).toEqual([]);

    await page.goto("./archive/munich-clock/");
    await expect(
      page.getByRole("heading", { name: "A clock for remembrance" }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});

test("the editorial page and expanded title table pass axe", async ({
  page,
}) => {
  await page.goto("./#tapestry");
  await page.locator("summary").press("Enter");
  await page.addScriptTag({
    path: resolve("node_modules/axe-core/axe.min.js"),
  });
  const violations = await page.evaluate(async () => {
    const axe = (window as Window & { axe?: typeof import("axe-core") }).axe;
    if (!axe) throw new Error("axe-core did not load in the preview page");
    const result = await axe.run();
    return result.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      targets: nodes.map((node) => node.target),
    }));
  });
  expect(violations).toEqual([]);
});

test("archive exhibits can cross sports and return to the chronology", async ({
  page,
}) => {
  await page.goto("./");
  await page.locator("#open-stretford").press("Enter");
  await expect(
    page.getByRole("heading", { name: "The Stretford End", level: 1 }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Follow the crowd to Monza" })
    .press("Enter");
  await expect(
    page.getByRole("heading", { name: "Below the podium", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /View photograph/ }),
  ).toHaveAttribute("href", /commons\.wikimedia\.org/);
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "The Stretford End", level: 1 }),
  ).toBeVisible();
  await page
    .locator(".archive-breadcrumb")
    .getByRole("link", { name: "Return to the Tapestry" })
    .press("Enter");
  await expect(page.locator("#open-stretford")).toBeFocused();
  await page.locator("#open-brawn").press("Enter");
  await expect(
    page.getByRole("heading", { name: "The United fan on Ferrari’s pit wall" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Compare the 2003 titles" })
    .press("Enter");
  await expect(page.locator("#evidence-2003")).toBeFocused();
});
