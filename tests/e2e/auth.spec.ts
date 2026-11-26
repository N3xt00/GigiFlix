import { test, expect } from '@playwright/test'

test('página de login carrega com formulário', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: /entrar/i })).toBeVisible()
  await expect(page.getByLabel(/e-mail/i)).toBeVisible()
  await expect(page.getByLabel(/senha/i)).toBeVisible()
  await expect(page.getByRole('button', { name: /entrar/i })).toBeVisible()
})

test('página de cadastro carrega com formulário', async ({ page }) => {
  await page.goto('/signup')
  await expect(page.getByRole('heading', { name: /criar conta/i })).toBeVisible()
  await expect(page.getByLabel(/nome completo/i)).toBeVisible()
  await expect(page.getByLabel(/e-mail/i)).toBeVisible()
  await expect(page.getByLabel(/senha/i)).toBeVisible()
})
