/**
 * Captures the 8 Google Play phone screenshots (1080×1920: 360×640 at 3×) from the exported web build.
 *   npm run build:web && npm run store:shots
 * Starts its own static server on port 4192 (or uses BASE_URL if set). Output: store/screenshots/0N-<name>.png
 * A fresh learner "Alex" goes through the welcome, finishes Day 1 (so Today, Path and the flashcards show progress),
 * and the screens are captured without the unlock setting.
 */
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';

const PORT = 4192;
const BASE = process.env.BASE_URL ?? `http://localhost:${PORT}`;
const OUT = 'store/screenshots';
const day1 = JSON.parse(readFileSync('content/days/day01.json', 'utf8'));

let server = null;
if (!process.env.BASE_URL) {
  server = spawn(process.execPath, ['scripts/serve-dist.mjs', 'dist', String(PORT)], { stdio: 'ignore' });
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(BASE)).ok) break;
    } catch {
      if (i > 50) throw new Error(`no server on ${BASE}`);
    }
    await new Promise((r) => setTimeout(r, 200));
  }
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 360, height: 640 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  colorScheme: 'light',
});
// headless Chromium has no voices; present an Arabic one so the screens show their normal state
await context.addInitScript(() => {
  const voices = [{ name: 'العربية', lang: 'ar-SA', voiceURI: 'ar', localService: true, default: false }];
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: {
      speaking: false,
      paused: false,
      pending: false,
      onvoiceschanged: null,
      getVoices: () => voices,
      speak() {},
      cancel() {},
      pause() {},
      resume() {},
      addEventListener() {},
      removeEventListener() {},
    },
  });
});
const page = await context.newPage();

const settle = async (ms = 1200) => {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(ms);
};
/** Scroll every scroll area to the top. */
const scrollTop = () =>
  page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const el of document.querySelectorAll('*')) if (el.scrollTop > 0) el.scrollTop = 0;
  });
/** Scroll so that the element starts `gap` px below the top of its scroll area. */
const toTop = (locator, gap = 12) =>
  locator.evaluate((el, g) => {
    el.scrollIntoView({ block: 'start' });
    let p = el.parentElement;
    while (p && !(p.scrollHeight > p.clientHeight && getComputedStyle(p).overflowY !== 'visible')) p = p.parentElement;
    if (p) p.scrollTop = Math.max(0, p.scrollTop - g);
  }, gap);
/** Scroll so that the element ends `gap` px above the bottom of its scroll area. */
const toBottom = (locator, gap = 12) =>
  locator.evaluate((el, g) => {
    el.scrollIntoView({ block: 'end' });
    let p = el.parentElement;
    while (p && !(p.scrollHeight > p.clientHeight && getComputedStyle(p).overflowY !== 'visible')) p = p.parentElement;
    if (p) p.scrollTop += g;
  }, gap);
const shoot = async (name) => {
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log('wrote', name);
};

// a fresh learner, default welcome, start at Day 1
try {
  await page.goto(BASE + '/');
  await page.getByTestId('learner-name').fill('Alex');
  await page.getByTestId('add-learner').click();
  await page.getByTestId('onb-next-0').click();
  await page.getByTestId('onb-next-1').click();
  await page.getByTestId('onb-start').click();
  await page.getByTestId('greeting').waitFor();

  // 03: Day 1, the first page with the word box open
  await page.getByTestId('start-lesson').click();
  await page.getByTestId('page-caption').waitFor();
  await settle();
  await page.locator('[data-testid="tap-word-0"]:visible').first().click();
  await page.locator('[data-testid="word-box"]:visible').first().waitFor();
  await shoot('03-lesson-word-box');
  await page.locator('[data-testid="word-box-close"]:visible').first().click();

  // 04: the dialogue page (page 7)
  while (!(await page.getByTestId('page-caption').textContent()).includes('Dialogue'))
    await page.getByTestId('next-page').click();
  await scrollTop();
  await shoot('04-dialogue');

  // finish Day 1: the quiz with the content's answer key
  while (!(await page.getByTestId('page-caption').textContent()).includes('Quiz')) await page.getByTestId('next-page').click();
  for (const q of day1.quiz) {
    const right = q.options[q.answer];
    const options = page.locator('[data-testid^="option-"]');
    await options.first().waitFor();
    const n = await options.count();
    let clicked = false;
    for (let k = 0; k < n && !clicked; k++) {
      const text = (await options.nth(k).innerText()).trim();
      if (text === right || text.split('\n')[0].trim() === right) {
        await options.nth(k).click();
        clicked = true;
      }
    }
    if (!clicked) throw new Error(`quiz option "${right}" not found`);
    await page.getByTestId('quiz-next').click();
  }
  await page.getByTestId('done').waitFor();

  // 01: Today, 02: Path
  await page.goto(BASE + '/');
  await settle();
  await shoot('01-today');
  await page.goto(BASE + '/path');
  await settle();
  await shoot('02-path');

  // 05: a scenario's photo scene with one word selected
  await page.goto(BASE + '/scenarios/cafe');
  await settle();
  const sceneTitle = page.getByText('The scene', { exact: true });
  await toTop(sceneTitle, 8);
  await page.getByTestId('scene-chip-1').click();
  await page.getByTestId('scene-label').waitFor();
  await toTop(sceneTitle, 8);
  await shoot('05-scenario-scene');

  // 06: a letter page with its four forms
  await page.goto(BASE + '/letter/jim');
  await settle();
  await toTop(page.getByText('Sound', { exact: true }), 24);
  await shoot('06-letter');

  // 07: the branching role-play: a right reply and its feedback
  await page.goto(BASE + '/scenarios/cafe');
  await settle();
  await toTop(page.getByTestId('roleplay'), 12);
  await page.getByTestId('roleplay-choice-0').click();
  await page.getByTestId('roleplay-feedback').waitFor();
  await toBottom(page.getByTestId('roleplay-next'), 16);
  await shoot('07-roleplay');

  // 08: Explore the Arab world, a culture chapter
  await page.goto(BASE + '/culture/cul.coffee');
  await settle(2000);
  await shoot('08-culture');
} finally {
  await browser.close();
  server?.kill();
}
