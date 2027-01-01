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
  const credits = '/demos/kfs/credits.html';
  const creditsPage = await fetch(origin + credits);
  assert.equal(creditsPage.status, 200);
  assert.match(await creditsPage.text(), /Credits and licenses/);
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
      if (feeds.has(path) || path === credits) continue;
      if (!results.has(path) || (id && !results.get(path).ids.includes(id))) errors.push({route, path, id});
    }
  }
  console.log(results.size, 'routes at five widths', errors);
  assert.equal(errors.length, 0);
}

async function checkCoverLayers(page, expectedCount) {
  // The covers must work both as standalone images and as transparent layers.
  const layers = await page.locator('.work-art, .work-art > div:visible, .article-cover, .article-cover > div:visible').evaluateAll(nodes => Promise.all(nodes.map(async el => {
    const image = new Image();
    image.src = getComputedStyle(el).backgroundImage.match(/url\("([^"]+)"\)/)[1];
    await image.decode();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0, 108, 50);
    const pixels = ctx.getImageData(0, 0, 108, 50).data;
    const painted = pixels.filter((value, i) => i % 4 === 3 && value > 0).length;
    return el.matches('.work-art, .article-cover') ? painted === 5400 : painted > 0 && painted < 5400;
  })));
  assert.equal(layers.length, expectedCount);
  assert(layers.every(Boolean), 'all cover layers render with the expected transparency');
}

async function checkMotion(browser) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const orbit = page.locator('.portrait-orbit').first();
  const animations = () => page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
  const toggle = page.locator('.motion-toggle');
  await page.goto(origin + '/en');
  await page.getByRole('heading', { level: 1, name: 'Romain Stride', exact: true }).waitFor();
  await page.locator('.writing-list [data-waiting]').first().waitFor({state:'attached'});
  assert.equal(await toggle.getAttribute('aria-label'), 'Pause animations');
  assert.equal(await orbit.evaluate(el => getComputedStyle(el).animationName), 'orbit');
  await checkCoverLayers(page, 6);
  await page.locator('.home-hero').hover({position: {x: 100, y: 100}});
  await page.waitForFunction(() => Number(document.querySelector('.home-hero').style.getPropertyValue('--pointer-x')) < 0);
  await page.evaluate(() => window.scrollTo({top: document.body.scrollHeight, behavior:'instant'}));
  await page.locator('.writing-list [data-entered]').first().waitFor();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.portrait-orbit')).animationPlayState === 'paused');
  await toggle.focus();
  await page.keyboard.press('Space');
  await page.locator('html[data-motion=off]').waitFor();
  assert.equal(await animations(), 0);
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-motion'), 'off');
  await page.getByRole('button', {name:'Enable animations'}).waitFor();
  await page.locator('.language-toggle').click();
  await page.waitForURL(origin + '/');
  await page.getByRole('button', {name:'Activer les animations'}).waitFor();
  assert.equal(await animations(), 0);
  await toggle.click();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.portrait-orbit')).animationName === 'orbit');
  await page.emulateMedia({reducedMotion:'reduce'});
  await toggle.waitFor({state:'hidden'});
  assert.equal(await orbit.evaluate(el => getComputedStyle(el).animationName), 'none');
  assert.equal(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior), 'auto');
  assert.equal(await page.locator('.home-intro').evaluate(el => getComputedStyle(el).opacity), '1');
  await page.goto(origin + '/en/projects');
  // With motion off each card is a single scene except the separate PrismaHunt logo.
  await checkCoverLayers(page, 5);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await checkCoverLayers(page, 10);
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Project layers, pointer, scroll, keyboard, stored preference and reduced motion passed');
}

async function checkProjectViews(browser) {
  for (const [prefix, width] of [['', 390], ['/en', 1440]]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const demoFiles = [];
    page.on('request', request => {
      const path = new URL(request.url()).pathname;
      if (path.startsWith('/demos/kfs/') && !path.endsWith('/preview.png')) demoFiles.push(path);
    });
    await page.goto(origin + prefix + '/projects');
    const radio = page.getByRole('radio');
    assert(await radio.first().isChecked());
    await radio.first().focus();
    await page.keyboard.press('ArrowRight');
    assert(await radio.last().isChecked());
    assert.equal(await page.locator('.project-card h2 a').count(), 4);
    assert.equal(await page.locator('.work-cover').first().isVisible(), width >= 640);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    await page.keyboard.press('ArrowLeft');
    assert(await radio.first().isChecked());
    assert(await page.locator('.work-cover').first().isVisible());
    assert.deepEqual(demoFiles, []);

    const demo = origin + prefix + '/projects/kfs';
    await page.locator('a[href$="/projects/kfs#demo"]').click();
    await page.waitForURL(demo + '#demo');
    const frame = page.frameLocator('#kfs-machine iframe');
    await frame.locator('.machine.running').waitFor();
    assert.equal(await frame.locator('html').getAttribute('lang'), prefix ? 'en' : 'fr');
    assert.equal(await frame.locator('.example').count(), 6);
    await frame.locator('.example').nth(2).click();
    await frame.locator('#terminal').filter({ hasText: /hello\s*kfs\$/ }).waitFor();
    assert(demoFiles.includes('/demos/kfs/machine/disk.gz'));
    await page.locator('#demo button').click();
    assert.equal(await page.locator('iframe').count(), 0);
    assert.equal(page.url(), demo);
    await page.close();
  }
  console.log('Both layouts, keyboard navigation, demo links and guest file I/O passed');
}

async function checkArchive(browser) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference' });
  const indexes = [];
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (path.endsWith('/blog/search.json')) indexes.push(path);
  });
  await page.goto(origin + '/en/blog');
  await page.locator('.archive-feature').first().waitFor();
  await checkCoverLayers(page, 6);
  const articleCount = await page.locator('.archive article').count();
  assert.equal(await page.locator('.archive-card:visible').count(), 12);
  await page.getByRole('button', { name: 'Page 2', exact: true }).click();
  await page.waitForURL(origin + '/en/blog?page=2');
  await page.locator('#archive-title:focus').waitFor();
  assert.equal(await page.locator('.archive-feature').count(), 0);
  await page.locator('.language-toggle').click();
  await page.waitForURL(origin + '/blog?page=2');
  await page.locator('.archive-pages [aria-current=page]').filter({hasText:'2'}).waitFor();
  await page.locator('.archive-topics').click();
  const searchTopics = page.getByRole('dialog').getByRole('searchbox');
  await searchTopics.fill('2026');
  await searchTopics.press('Enter');
  await page.waitForURL(origin + '/blog?tag=2026');
  assert.ok(await page.locator('.archive-topic').isVisible());
  assert.deepEqual(indexes, []);
  await page.locator('#blog-search-fr').fill('no-such-blog-article');
  await page.locator('.archive-empty').waitFor();
  assert.deepEqual(indexes, ['/blog/search.json']);
  await page.locator('.archive-reset').click();
  await page.waitForURL(origin + '/blog');
  await page.locator('.archive-feature').first().waitFor();
  await page.close();
  const fallback = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  await fallback.goto(origin + '/en/blog');
  assert.equal(await fallback.locator('.archive article:visible').count(), articleCount);
  assert.equal(await fallback.locator('.archive-tools, .archive-pages').filter({visible:true}).count(), 0);
  await fallback.close();
  console.log('Blog covers, pagination, language, topics, on-demand search, reset and no-JS archive passed');
}

async function journeys(browser, prefix) {
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  page.setDefaultTimeout(15000);
  await page.route('**/api/contact', route => route.abort());
  const go = async route => {
    await page.goto(origin + prefix + route);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
  };
  await go('');
  const homeName = prefix ? 'RS. Home of Romain Stride' : 'RS. Accueil de Romain Stride';
  assert(await page.getByRole('link', {name:homeName, exact:true}).isVisible());
  const contact = page.locator('.nav-actions a[href*="/contact"]');
  assert(await contact.isVisible());
  assert.equal(await contact.getAttribute('href'), prefix + '/contact?source=nav_cta');
  await page.locator('nav [aria-expanded]').click();
  await page.getByRole('dialog').getByRole('link', {name:homeName, exact:true}).waitFor();
  await page.keyboard.press('Escape');
  assert(await page.locator('nav [aria-expanded]').evaluate(el => el === document.activeElement));
  assert.equal(await page.locator('a[href*="/services"], a[href$="/cv"]').count(), 0);
  await page.locator('.home-actions a[href="#projects"]').click();
  await page.waitForURL(url => url.hash === '#projects');
  assert.deepEqual(await page.locator('.work-cover h3').allTextContents(), ['PrismaSec', 'PrismaHunt']);
  await page.locator('.work-link[href$="/projects/prismahunt"]').click();
  await page.waitForURL(origin + prefix + '/projects/prismahunt');
  assert.equal(await page.locator('.project-header h1').innerText(), 'PrismaHunt');
  assert.equal(await page.locator('.project-facts dt').first().textContent(), prefix ? 'Role' : 'Rôle');
  await page.locator('.project-cover img').evaluate(image => image.decode());
  await page.locator('.project-back').click();
  await page.waitForURL(origin + prefix + '/projects');
  assert.equal(await page.locator('.project-card').count(), 4);
  assert.equal(await page.locator('.project-card dl').count(), 0);
  await page.locator('.project-card h2 a[href$="/projects/kfs"]').click();
  await page.waitForURL(origin + prefix + '/projects/kfs');
  await page.locator('.project-prose').waitFor();
  assert.equal(await page.locator('iframe').count(), 0);
  await page.locator('.reading-progress').waitFor({state:'attached'});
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
  await page.locator('.reading-progress').waitFor({state:'attached'});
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
  const browser = await chromium.launch(process.env.CHROMIUM_PATH
    ? {executablePath:process.env.CHROMIUM_PATH}
    : {channel:'chrome'});
  try {
    await checkMotion(browser);
    await checkProjectViews(browser);
    await checkArchive(browser);
    await checkPages(browser);
    for (const prefix of ['', '/en']) await journeys(browser, prefix);
  } finally { await browser.close(); }
})();
