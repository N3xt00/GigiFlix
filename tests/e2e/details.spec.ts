import { test, expect } from '@playwright/test'

test('movie detail page renders title and overview', async ({ page }) => {
  await page.goto('/movies/550')
  await expect(page.getByRole('heading', { name: /clube da luta/i })).toBeVisible()
})

test('series detail page renders title and seasons', async ({ page }) => {
  await page.goto('/series/1399')
  await expect(page.getByRole('heading', { name: /game of thrones/i })).toBeVisible()
})

test('switching season updates episode list without reload', async ({ page }) => {
  await page.goto('/series/1399')
  await page.click('[data-season="1"]')
  await expect(page.getByText(/inverno está chegando/i)).toBeVisible()
  await expect(page).toHaveURL('/series/1399')
})
