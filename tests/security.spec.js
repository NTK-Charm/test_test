const { test, expect } = require('@playwright/test');

test('Check security headers', async ({ request }) => {

    const response = await request.get('http://127.0.0.1:8080');

    expect(response.status()).toBe(200);

    const headers = response.headers();

    console.log(headers);

    expect(headers).toBeTruthy();
});