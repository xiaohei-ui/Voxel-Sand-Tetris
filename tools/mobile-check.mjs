import { chromium } from 'playwright';
import path from 'node:path';

const pagePath = path.resolve('index.html').replace(/\\/g, '/');
const url = `file:///${pagePath}`;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 2200 }, isMobile: true });
await page.goto(url);
await page.click('#start-btn');
await page.screenshot({ path: 'output/web-game/prototype/mobile-page.png', fullPage: true, type: 'png' });
await browser.close();
