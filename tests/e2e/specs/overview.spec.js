const { test, expect, tr, openTab } = require('../fixtures');

test('overview and transactions have independent content and share the selected month', async ({ adminPage: page }) => {
    await page.getByRole('searchbox').fill('casino');
    await openTab(page, tr('overviewTitle'));
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.locator('.overview-row')).toHaveCount(5);
    await expect(page.locator('.debit-body li').first()).toBeVisible();
    await page.locator('.overview-row').first().click();
    await expect(page.locator('.modal-overlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: tr('periodPrevious') }).click();
    const month = await page.locator('#month').inputValue();
    await page.getByRole('button', { name: tr('seeAllMovements') }).click();
    await expect(page.locator('#month')).toHaveValue(month);
    await expect(page.locator('.overview-page')).toHaveCount(0);
    await expect(page.getByRole('searchbox')).toHaveValue('');
});

test('phone home and insights remain accessible to a member', async ({ userPage: page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTab(page, tr('home'));
    await expect(page.locator('.monthly-overview')).toBeVisible();
    await expect(page.locator('.overview-row').first()).toBeVisible();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(390);
    await openTab(page, tr('tabInsights'));
    await expect(page.locator('.bottom-nav-more')).toHaveClass(/active/);
});
