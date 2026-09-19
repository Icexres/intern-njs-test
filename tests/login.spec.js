const { test, expect } = require('@playwright/test');

test('user can login successfully', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await expect(
    page.getByRole('heading', { name: 'Login' })
  ).toBeVisible();

  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Password').fill('password123');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Login successful!')
  ).toBeVisible();
});

test('user sees error with invalid credentials', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await page.getByLabel('Email').fill('wrong@example.com');
  await page.getByLabel('Password').fill('wrongpassword');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Invalid email or password')
  ).toBeVisible();
});
