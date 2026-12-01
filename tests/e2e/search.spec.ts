import { test, expect } from '@playwright/test'

test('página de busca carrega e exibe input de pesquisa', async ({ page }) => {
  await page.goto('/search')
  await expect(page.getByRole('heading', { name: /pesquisa/i })).toBeVisible()
  await expect(page.getByPlaceholder(/pesquisar/i)).toBeVisible()
})

test('navega para página de busca pelo cabeçalho', async ({ page }) => {
  await page.goto('/')
  // Em mobile, o link de busca fica dentro do menu lateral (sidebar) fechado por padrão
  const menuToggle = page.locator('button[aria-label="Abrir menu"]').first()
  if (await menuToggle.isVisible()) {
    await menuToggle.click()
  }
  await page.locator('a[href="/search"]:visible').first().click()
  await expect(page).toHaveURL('/search')
})
