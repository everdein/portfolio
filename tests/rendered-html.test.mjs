import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const outputRoot = new URL("../out/", import.meta.url);

test("enterprise architecture preserves anonymous sources, independent ownership, and qualified downstream uses", async () => {
  const html = await readFile(new URL("work/enterprise-data/index.html", outputRoot), "utf8");
  const svg = await readFile(new URL("diagrams/enterprise-data/architecture.svg", outputRoot), "utf8");
  assert.match(html, /Independent architecture and implementation/);
  assert.match(html, /Microsoft Fabric was already in use when I joined PBK/);
  assert.match(html, /We considered MuleSoft, Informatica, and Databricks as alternatives/);
  assert.match(html, /data volume was manageable in Fabric/);
  assert.match(html, /did not require extensive rework/);
  assert.match(html, /I independently designed and implemented/);
  assert.match(html, /schema and required-field validation/);
  assert.match(html, /reconciliation/);
  assert.match(html, /idempotent execution/);
  assert.match(html, /reprocessing from Bronze/);
  assert.match(html.replace(/<!--.*?-->/g, ""), /Independent application work: Pay Period Planner/);
  assert.match(html, /Back to experience/);
  assert.doesNotMatch(html, /Review draft|noindex/);
  assert.match(html, /rel="canonical" href="https:\/\/everdein\.github\.io\/portfolio\/work\/enterprise-data\//);
  assert.match(html, /Possible downstream consumers are not presented as delivered capabilities/);
  assert.match(svg, /Potential downstream consumers/);
  assert.match(svg, /Microsoft Fabric pipelines/);
  assert.doesNotMatch(html + svg, /Deltek|Salesforce|Burbio|Concur|Workday|Autodesk|1,200\+/i);
  for (const section of ["context", "approach", "operations", "tradeoffs", "capabilities"]) {
    assert.ok(html.includes(`id="${section}"`));
    assert.ok(html.includes(`href="#${section}"`));
  }
});

test("exports the Dojo case study with working local navigation and qualified claims", async () => {
  const html = await readFile(new URL("work/dsa-dojo/index.html", outputRoot), "utf8");
  const home = await readFile(new URL("index.html", outputRoot), "utf8");
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  assert.ok(home.includes(`href="${basePath}/work/dsa-dojo/"`));
  assert.match(html, /DSA Dojo Engineering Case Study/);
  assert.match(html, /Engineering case study/);
  for (const section of ["product", "decisions", "system", "evidence"]) {
    assert.ok(html.includes(`id="${section}"`));
    assert.ok(html.includes(`href="#${section}"`));
  }
  assert.match(html, /Learning gains, retention, and adoption have not been established/);
  assert.match(html, /independent solver/);
  assert.match(html, /retaining|Retaining/);
  assert.ok(html.includes(`href="${basePath}/work/pay-period-planner/"`));
  assert.match(html, /https:\/\/everdein\.github\.io\/portfolio\/work\/dsa-dojo\//);
  assert.match(html, /images\/dsa-dojo-lesson\.png/);
  await access(new URL("images/dsa-dojo-lesson.png", outputRoot));
});

test("exports the resume with professional content and a downloadable PDF", async () => {
  const html = await readFile(new URL("resume/index.html", outputRoot), "utf8");
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  assert.match(html, /<title>Resume \| Matthew Clark<\/title>/);
  for (const heading of ["Professional summary", "Professional experience", "Selected independent projects", "Technical skills", "Education"]) assert.ok(html.includes(heading));
  assert.match(html, /September 2026–Present/);
  assert.match(html, /Microsoft Fabric, integrating disparate business data through API and ODBC ingestion/);
  assert.match(html, /curated data and history in Gold/);
  assert.match(html, /Independently designed and implemented/);
  assert.match(html, /schema and required-field validation/);
  assert.match(html, /Bronze\/Silver\/Gold medallion architecture/);
  assert.match(html, /Work is ongoing/);
  assert.doesNotMatch(html, /Deltek|Salesforce|Burbio|Concur|Workday|Autodesk|1,200\+/);
  assert.match(html, /September 2023–September 2026/);
  assert.match(html, /3,335 test cases at 97\.08% coverage/);
  assert.match(html, /Local-first; not production hosted/);
  assert.match(html, /Bellevue College/);
  assert.ok(html.includes(`href="${basePath}/matthew-clark-resume.pdf" download=""`));
  assert.ok(html.includes(`href="${basePath}/matthew-clark-resume-dark.pdf" download=""`));
  assert.ok(html.includes(`href="${basePath}/matthew-clark-resume-regular.pdf" download=""`));
  assert.match(html, new RegExp(`href="${basePath}/matthew-clark-resume-regular.pdf"[^>]*target="_blank"`));
  assert.match(html, new RegExp(`href="${basePath}/matthew-clark-resume.pdf"[^>]*target="_blank"`));
  assert.match(html, new RegExp(`href="${basePath}/matthew-clark-resume-dark.pdf"[^>]*target="_blank"`));
  assert.doesNotMatch(html, /Print \/ save as PDF/);
  assert.match(html, /https:\/\/everdein\.github\.io\/portfolio\/resume\//);
  assert.match(html, /og-resume-20261024-syntax-accent\.png/);
});

test("exports the portfolio content and metadata", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  assert.match(html, /<title>Matthew Clark \| Senior Software Engineer<\/title>/i);
  assert.match(html, /<h1[^>]*>Matthew Clark<\/h1>/i);
  assert.match(html, /I design the parts of a system that several applications need/);
  for (const id of ["professional", "projects", "contact"]) {
    assert.ok(html.includes(`id="${id}"`));
    assert.ok(html.includes(`href="#${id}"`));
  }
  for (const id of ["approach", "about"]) {
    assert.ok(html.includes(`id="${id}"`), "legacy fragment " + id);
  }
  const pbk = html.indexOf('id="pbk-experience"');
  const stateFarm = html.indexOf('id="state-farm-experience"');
  const projects = html.indexOf('id="projects"');
  assert.ok(pbk > 0 && pbk < stateFarm && stateFarm < projects);
  const current = html.slice(pbk, stateFarm);
  const previous = html.slice(stateFarm, projects);
  assert.match(current, /PBK/);
  assert.match(current, /initial architecture independently/);
  assert.match(current, /APIs and ODBC/);
  assert.match(current, /original inputs in Bronze/);
  assert.match(current, /Sep(?:tember)? 2026\s*–\s*Present/);
  assert.doesNotMatch(current, /600 MB|six-engineer/);
  assert.match(previous, /State Farm/);
  assert.match(previous, /Sep(?:tember)? 2023\s*–\s*Sep(?:tember)? 2026/);
  assert.match(previous, /Jun(?:e)? 2021\s*–\s*Sep(?:tember)? 2023/);
  assert.match(previous, /six-engineer team/);
  assert.match(previous, /roughly 40 shared modules/);
  assert.match(previous, /more than 600 MB/);
  assert.doesNotMatch(html, /Deltek|Salesforce|Burbio|Concur|Workday|Autodesk|1,200\+/);
  assert.match(html, /Independent projects/);
  assert.match(html, /Pay Period Planner/);
  assert.match(html, /keeps your draft visible/);
  assert.match(html, /DSA Dojo/);
  assert.match(html, /55 lessons across 20 topics/);
  assert.ok(html.includes('href="https://everdein.github.io/dsa-dojo/studio/#lesson=arrays%2Ffind-largest"'));
  for (const slug of ["pay-period-planner", "dsa-dojo"]) {
    assert.ok(html.includes(`href="https://github.com/everdein/${slug}"`));
  }
  for (const path of ["work/enterprise-data/", "work/enterprise-data/#operations", "work/pay-period-planner/", "work/dsa-dojo/", "resume/"]) {
    assert.ok(html.includes(`href="${basePath}/${path}"`), path);
  }
  assert.match(html, /Compare notes/);
  assert.match(html, /https:\/\/(?:www\.)?linkedin\.com\/in\/everdein/);
  assert.match(html, /href="mailto:everdein@gmail\.com"[^>]*>Email Matthew<\/a>/);
  assert.match(html, /<footer[\s\S]*https:\/\/www\.goodreads\.com\/everdein/);
  assert.match(html, /https:\/\/everdein\.github\.io\/portfolio\/og-20261024-syntax-accent\.png/);
  assert.match(html, /Switch to light theme/);
  assert.match(html, /aria-pressed="true"/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Codex is building/i);
  for (const file of ["pay-period-planner-overview.png", "dsa-dojo-lesson.png", "matthew-clark-headshot.jpg"]) {
    assert.ok(html.includes(`${basePath}/images/${file}`));
  }
  assert.match(html, new RegExp(`${basePath}/icon\\.svg\\?`));
  await access(new URL(".nojekyll", outputRoot));
  await access(new URL("icon.svg", outputRoot));
  await access(new URL("og-20261024-syntax-accent.png", outputRoot));
  await access(new URL("matthew-clark-resume.pdf", outputRoot));
  await access(new URL("images/matthew-clark-headshot.jpg", outputRoot));
  await access(new URL("images/dsa-dojo-lesson.png", outputRoot));
});

test("exports the Pay Period Planner case study and approved evidence", async () => {
  const html = await readFile(
    new URL("work/pay-period-planner/index.html", outputRoot),
    "utf8",
  );
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  assert.match(html, /<title>Pay Period Planner Engineering Case Study \| Matthew Clark<\/title>/i);
  assert.match(html, /<h1[^>]*>Pay Period Planner<\/h1>/i);
  assert.match(html, /id="product"/);
  assert.match(html, /id="decisions"/);
  assert.match(html, /id="system"/);
  assert.match(html, /id="evidence"/);
  assert.doesNotMatch(html, /STAR interview narrative/);
  assert.match(html, /Engineering case study/);
  assert.match(html, /Product design and end-to-end engineering/);
  assert.match(html, /no employer code, data, or implementation details appear here/);
  assert.match(html, /Claims with scope and limits/);
  for (const [value, label] of [
    ["Unit + integration", "Product behavior"],
    ["Live browser", "Cross-layer workflows"],
    ["PostgreSQL", "Relational runtime"],
    ["Axe + keyboard", "Accessible workflows"],
    ["320-1024px", "Responsive layouts"],
    ["CI + scans", "Security gates"],
  ]) {
    assert.ok(html.includes(`<strong>${value}</strong><span>${label}</span>`));
  }
  assert.doesNotMatch(html, /<strong>(119|123|63|28|29)<\/strong>/);
  assert.match(html, /qualified evidence report/);
  assert.match(
    html,
    /github\.com\/everdein\/pay-period-planner\/blob\/main\/docs\/engineering-evidence\.md/,
  );
  assert.match(html, /reflow into labeled rows without horizontal scrolling/);
  assert.match(html, /All screenshots use synthetic household data/);
  assert.match(html, /https:\/\/github\.com\/everdein\/pay-period-planner/);
  assert.match(
    html,
    new RegExp(`href="${basePath}/#projects"[^>]*>Back to projects</a>`),
  );
  assert.doesNotMatch(html, /href="[^\"]*#work"/);
  assert.match(
    html,
    /https:\/\/everdein\.github\.io\/portfolio\/work\/pay-period-planner\//,
  );

  assert.match(
    html,
    new RegExp(`${basePath}/images/pay-period-planner-projection\\.png`),
  );
  assert.match(
    html,
    new RegExp(`${basePath}/images/pay-period-planner-mobile\\.png`),
  );
  await access(new URL("images/pay-period-planner-projection.png", outputRoot));
  await access(new URL("images/pay-period-planner-mobile.png", outputRoot));
});

test("keeps the static site focused and free of server runtime", async () => {
  const [page, layout, css, packageJson, nextConfig] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /pay-period-planner-overview\.png/);
  assert.match(page, /dsa-dojo-lesson\.png/);
  assert.match(layout, /matthew-clark-portfolio-theme/);
  assert.match(css, /html\[data-theme="dark"\]/);
  assert.match(css, /--rail-accent/);
  assert.match(nextConfig, /output: "export"/);
  assert.doesNotMatch(
    packageJson,
    /react-loading-skeleton|drizzle|tailwind|vinext|vite|wrangler|cloudflare/,
  );
  await assert.rejects(access(new URL("app/_sites-preview", root)));
  await assert.rejects(access(new URL("worker", root)));
  await assert.rejects(access(new URL(".openai", root)));
  await access(new URL("public/images/pay-period-planner-overview.png", root));
  await access(new URL("public/images/dsa-dojo-lesson.png", root));
  await access(new URL("public/images/matthew-clark-headshot.jpg", root));
  await access(new URL("public/.nojekyll", root));
});

test("all internal page links and section anchors resolve", async () => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const pages = ["", "resume/", "work/pay-period-planner/", "work/dsa-dojo/", "work/enterprise-data/"];
  for (const page of pages) {
    const html = await readFile(new URL(`${page}index.html`, outputRoot), "utf8");
    for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const [path, anchor] = href.split("#");
      const relative = path ? path.slice(basePath.length).replace(/^\//, "") : page;
      const target = relative.endsWith("/") || !relative ? `${relative}index.html` : relative;
      await access(new URL(target, outputRoot));
      if (anchor) {
        const destination = await readFile(new URL(target, outputRoot), "utf8");
        assert.ok(destination.includes(`id="${anchor}"`), `${page}: ${href}`);
      }
    }
  }
});

test("case studies display all diagrams inline with route context", async () => {
 for (const project of ["pay-period-planner", "dsa-dojo"]) {
  const html = await readFile(new URL(`work/${project}/index.html`, outputRoot), "utf8");
  assert.match(html, /aria-label="Architecture diagrams"/);
  assert.match(html, /aria-label="Breadcrumb"/);
  assert.match(html, /aria-current="page"/);
  assert.doesNotMatch(html, /Download Mermaid|View diagram|case-study-rail/);
  const images = [...html.matchAll(/src="([^"]*\/diagrams\/[^"?#]+\.svg)"/g)];
  assert.equal(images.length, 3);
  for (const [, src] of images) {
   const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
   await access(new URL(src.slice(basePath.length).replace(/^\//, ""), outputRoot));
  }
 }
});
