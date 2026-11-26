import { test, expect } from '@playwright/test'

test('browses movies catalog without signing in', async ({ page }) => {
  await page.goto('/movies')
  await expect(page.getByRole('heading', { name: /filmes/i })).toBeVisible()
})

test('browses series catalog without signing in', async ({ page }) => {
  await page.goto('/series')
  await expect(page.getByRole('heading', { name: /séries/i })).toBeVisible()
})
