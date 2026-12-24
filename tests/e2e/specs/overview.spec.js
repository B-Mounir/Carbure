const { test, expect, tr } = require('../fixtures');

test('monthly overview follows the transaction list and stays out of search results', async ({ adminPage: page }) => {
    const overview = page.locator('.monthly-overview');
    await expect(overview).toContainText(tr('monthlyNet'));
    await expect(overview.locator('.debit-body li').first()).toBeVisible();
    const search = page.locator('.transaction-search-main input');
    await search.fill('test');
    await expect(overview).toBeHidden();
    await search.fill('');
    await expect(overview).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('.bottom-nav')).toBeVisible();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
});
