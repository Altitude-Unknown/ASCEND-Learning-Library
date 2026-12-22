import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {readFileSync} from 'node:fs';

const software = JSON.parse(readFileSync(new URL('../content/_data/software.json', import.meta.url), 'utf8'));

test('Software page lists every app with current download links', async ({page}) => {
 for (const width of [1280, 390, 320]) {
  await page.setViewportSize({width, height: 900});
  await page.goto('/software/');
  await expect(page.locator('h1')).toHaveText('Software');
  for (const app of software.apps) {
   const card = page.locator('.software-card', {has: page.getByRole('heading', {name: app.name, exact: true})});
   await expect(card).toHaveCount(1);
   const download = card.getByRole('link', {name: /^Download latest/});
   if (app.download) {
    if (app.external) {
     expect(app.download).toMatch(/^https:\/\//);
    } else if (app.pinnedRelease) {
     // A repository whose "latest" release belongs to another app links to a specific
     // release tag instead; the data must say why, so it gets updated with each release.
     expect(app.pinnedRelease.length).toBeGreaterThan(20);
     expect(app.download).toMatch(/^https:\/\/github\.com\/Altitude-Unknown\/[^/]+\/releases\/tag\/[\w.-]+$/);
    } else {
     expect(app.download).toMatch(/^https:\/\/github\.com\/Altitude-Unknown\/[^/]+\/releases\/latest$/);
    }
    await expect(download).toHaveAttribute('href', app.download);
   } else {
    await expect(download).toHaveCount(0);
   }
   // A pre-release link points to one specific GitHub release, never "latest".
   const prerelease = app.prerelease ? card.getByRole('link', {name: new RegExp('^' + app.prerelease.label)}) : null;
   if (app.prerelease) {
    expect(app.prerelease.url).toMatch(/^https:\/\/github\.com\/Altitude-Unknown\/[^/]+\/releases\/tag\/[\w.-]+$/);
    await expect(prerelease).toHaveAttribute('href', app.prerelease.url);
   }
   // Altitude Unknown apps show their color-coded app icon; third-party apps don't have one.
   const icon = card.locator('img.software-icon');
   if (app.icon) {
    await expect(icon).toHaveAttribute('src', app.icon);
    expect(await icon.evaluate(img => img.complete && img.naturalWidth > 0)).toBeTruthy();
   } else {
    await expect(icon).toHaveCount(0);
   }
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  const scan = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(scan.violations).toEqual([]);
 }
});

test('Software is in the header, mobile menu, and footer', async ({page}) => {
 await page.setViewportSize({width: 1280, height: 900});
 await page.goto('/');
 await page.getByRole('navigation', {name: 'Primary navigation'}).getByRole('link', {name: 'Software'}).click();
 await expect(page).toHaveURL(/\/software\/$/);
 await expect(page.getByRole('navigation', {name: 'Primary navigation'}).getByRole('link', {name: 'Software'})).toHaveAttribute('aria-current', 'page');
 await expect(page.locator('.site-footer').getByRole('link', {name: 'Software'})).toHaveAttribute('href', '/software/');
 await page.setViewportSize({width: 390, height: 900});
 await page.locator('.topic-menu summary').click();
 await expect(page.getByRole('navigation', {name: 'Site menu'}).getByRole('link', {name: 'Software downloads'})).toHaveAttribute('href', '/software/');
});

test('Mission Planner is offered alongside QGroundControl, with the Configurator-only firmware warning', async ({page}) => {
 await page.goto('/software/');
 for (const name of ['QGroundControl', 'Mission Planner']) {
  const card = page.locator('.software-card', {has: page.getByRole('heading', {name, exact: true})});
  await expect(card).toContainText('update firmware only with the RC Configurator');
 }
 await expect(page.locator('.software-card', {has: page.getByRole('heading', {name: 'Mission Planner', exact: true})}).getByRole('link', {name: /^Download latest/})).toHaveAttribute('href', 'https://ardupilot.org/planner/');
 await page.goto('/resources/flight-controller-v4-setup/');
 await expect(page.locator('main')).toContainText('Flash the flight controller only with the Configurator.');
 await expect(page.locator('main a[href="https://ardupilot.org/planner/"]').first()).toBeVisible();
 for (const path of ['/flight-controllers/textbook/flight-controllers/', '/flight-controllers/flight-modes-and-missions/', '/resources/mission-planner-video/', '/resources/mission-planning-lab/', '/resources/sensor-installation-lab/']) {
  await page.goto(path);
  await expect(page.locator('main a[href="https://ardupilot.org/planner/"]').first()).toBeVisible();
 }
});

test('ASCEND Board Test says which file to download from the RC Configurator release', async ({page}) => {
 await page.goto('/software/');
 const card = page.locator('.software-card', {has: page.getByRole('heading', {name: 'ASCEND Board Test', exact: true})});
 await expect(card).toContainText('ASCEND-Board-Test');
 await expect(card.getByRole('link', {name: /^Download latest/})).toHaveAttribute('href', 'https://github.com/Altitude-Unknown/RC-Airplane/releases/latest');
 await expect(page.locator('section[aria-labelledby="software-builders"]')).toContainText('ASCEND Board Test');
});
