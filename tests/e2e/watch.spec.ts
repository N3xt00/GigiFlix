import { test, expect } from '@playwright/test'

test('página de assistir carrega o player de vídeo', async ({ page }) => {
  await page.goto('/watch/sample-hls?type=movie')
  await expect(page.getByRole('heading', { name: /sample-hls/i })).toBeVisible()
  await expect(page.locator('video')).toBeVisible()
})
