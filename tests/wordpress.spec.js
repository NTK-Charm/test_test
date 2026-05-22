const { test, expect } = require('@playwright/test');

test('Kiểm tra trang chào mừng cài đặt WordPress', async ({ page }) => {

    test.setTimeout(60000);

    await page.goto('http://127.0.0.1:8080', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    const title = await page.title();

    console.log('Tiêu đề trang hiện tại:', title);

    expect(title).toMatch(/WordPress|Installation/i);

    const response = await page.goto('http://127.0.0.1:8080');

    console.log('HTTP Status:', response.status());

    const wpMeta = await page.locator('meta[name="generator"]').getAttribute('content');

    console.log('WordPress generator:', wpMeta);

    await page.screenshot({
        path: 'wordpress-setup-passed.png',
        fullPage: true
    });

    console.log('--- Playwright Test PASSED ---');
});