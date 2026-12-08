//@ts-check
import { test, expect } from '@playwright/test';

test('Testing env and baseUrl', async ({ page }) => {
    // is the email from.env loaded ? (never print the password!)
    console.log('Email is ' + process.env.CLIENT_EMAIL);
    console.log('Email key with hidden characters: ' + JSON.stringify(Object.keys(process.env).filter(key => key.includes('EMAIL'))));

    // testing URL
    await page.goto('/client/');
    await expect(page).toHaveURL(/client/);

});