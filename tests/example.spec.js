import { test, expect } from '@playwright/test';

test('homepage should load successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('my-react-app');
});

test('login page should display email and password fields', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByPlaceholder('Enter email')).toBeVisible();
  await expect(page.getByPlaceholder('Enter password')).toBeVisible();
});

test('user should login and navigate to dashboard', async ({ page }) => {
  await page.goto('/login');

  await page.getByPlaceholder('Enter email').fill('test@example.com');
  await page.getByPlaceholder('Enter password').fill('test123');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/dashboard/);
});

test('should show error when login fields are empty', async ({ page }) => {
  await page.goto('/login');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Please enter email and password!')
  ).toBeVisible();
});