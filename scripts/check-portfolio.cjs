// Run against a local production build with Playwright available on NODE_PATH.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const origin = 'http://127.0.0.1:' + (process.env.PORT || 3000);

async function checkPages(browser) {
  const xml = await (await fetch(origin + '/sitemap.xml')).text();
  const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  assert(routes.includes('/en/blog'));
  routes.push('/privacy', '/en/privacy');
  const feeds = new Set(['/feed.xml', '/en/feed.xml']);
  for (const feed of feeds) {
    const response = await fetch(origin + feed);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /<rss\b/);
  }
  const results = new Map();
  const errors = [];
  async function worker() {
    const page = await browser.newPage();
    while (routes.length) {
      const route = routes.shift();
      const response = await page.goto(origin + route);
      assert.equal(response.status(), 200, route);
      await page.evaluate(() => document.fonts.ready);
      const info = await page.evaluate(() => ({
        ids: [...document.querySelectorAll('[id]')].map(e => e.id),
        links: [...document.links].filter(a => a.origin === location.origin).map(a => [a.pathname, decodeURIComponent(a.hash.slice(1))]),
        headings: document.querySelectorAll('h1').length,
        canonical: new URL(document.querySelector('link[rel=canonical]').href).pathname,
        languages: document.querySelectorAll('link[hreflang]').length,
      }));
      results.set(route, info);
      assert.equal(info.headings, 1, route);
      assert.equal(info.canonical, route);
      assert.equal(info.languages, 3, route);
      for (const width of [320,390,768,1024,1440]) {
        await page.setViewportSize({width, height:844});
        const actual = await page.evaluate(async () => {
          await document.fonts.ready;
          return document.documentElement.scrollWidth;
        });
        if (actual > width) errors.push({route, width, actual});
      }
    }
    await page.close();
  }
  await Promise.all([worker(), worker(), worker()]);
  for (const [route, {links}] of results) {
    for (const [path, id] of links) {
      if (feeds.has(path)) continue;
      if (!results.has(path) || (id && !results.get(path).ids.includes(id))) errors.push({route, path, id});
    }
  }
  console.log(results.size, 'routes at five widths', errors);
  assert.equal(errors.length, 0);
}

async function journeys(browser, prefix) {
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  page.setDefaultTimeout(5000);
  await page.route('**/api/contact', route => route.abort());
  const go = async route => {
    await page.goto(origin + prefix + route);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
  };
  await go('');
  const contact = page.locator('.nav-actions a[href*="/contact"]');
  assert(await contact.isVisible());
  assert.equal(await contact.getAttribute('href'), prefix + '/contact?source=nav_cta');
  await page.locator('nav [aria-expanded]').click();
  await page.keyboard.press('Escape');
  assert(await page.locator('nav [aria-expanded]').evaluate(el => el === document.activeElement));
  assert.equal(await page.locator('a[href*="/services"], a[href$="/cv"]').count(), 0);
  await page.locator('.home-actions a[href="#projects"]').click();
  await page.waitForURL(url => url.hash === '#projects');
  await page.locator('.work-link[href$="/projects/kfs"]').click();
  await page.locator('.project-prose').waitFor();
  await page.locator('.project-closing a').click();
  await page.locator('form').waitFor();
  assert.equal(new URL(page.url()).searchParams.get('topic'), 'recruitment');
  assert.equal(await page.locator('select').count(), 0);
  const name = page.locator('input[required]').first();
  const field = (await name.boundingBox()).y;
  assert(field < 450);
  await page.locator('button[type=submit]').click();
  await page.locator('[aria-invalid=true]').first().waitFor();
  assert.equal(await page.locator('[aria-invalid=true]').count(), 3);
  assert(await name.evaluate(el => document.activeElement === el));
  await name.fill('Example');
  page.once('dialog', dialog => dialog.dismiss());
  await page.locator('nav button[title]').click();
  assert.equal(await name.inputValue(), 'Example');
  page.once('dialog', dialog => dialog.accept());
  await page.locator('nav button[title]').click();
  await page.waitForURL(origin + (prefix ? '' : '/en') + '/contact?**');
  const contactURL = new URL(page.url());
  assert.equal(contactURL.searchParams.get('topic'), 'recruitment');
  assert.equal(contactURL.searchParams.get('source'), 'project');
  assert(!contactURL.search.includes('Example'));
  await go('/services');
  assert.equal(new URL(page.url()).pathname, prefix + '/projects');
  await go('');
  await page.locator('.home-actions a[href$="/blog"]').click();
  await page.locator('.archive').waitFor();
  const first = (await page.locator('article').first().boundingBox()).y;
  console.log(prefix || 'fr', {field, first});
  assert(first < 500);
  await page.getByRole('button',{name:'Guides',exact:true}).click();
  assert.equal(await page.locator('article').count(), 2);
  await page.locator('article').first().click();
  await page.locator('.article-body').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.querySelectorAll('.table-scroll')].every(region =>
    region.classList.contains('is-wide') === (region.scrollWidth > region.clientWidth)));
  assert.equal(await page.locator('.article-body table').count(), await page.locator('.table-scroll table').count());
  await page.goBack();
  await page.locator('[aria-pressed=true]').filter({hasText:'Guides'}).waitFor();
  assert.equal(await page.locator('article').count(), 2);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    await checkPages(browser);
    for (const prefix of ['', '/en']) await journeys(browser, prefix);
  } finally { await browser.close(); }
})();
