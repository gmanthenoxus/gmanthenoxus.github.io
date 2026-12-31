import { expect, test } from '@playwright/test'

test('the console hides its answer until you guess', async ({ page }) => {
  await page.goto('/#/analysis/gta-6')
  const picture = page.locator('.picture')
  const said = await picture.evaluate((el) => el.outerHTML)
  expect(said).not.toMatch(/17\.3|15\.7|1,?210,?706/)
  await picture.getByRole('slider').fill('10')
  await picture.getByRole('button', { name: /Lock it in/ }).click()
  await expect(picture).toContainText('17.3 months', { timeout: 6000 })
  await expect(picture).toContainText('You were 7.3 months short.')
  await picture.getByRole('button', { name: 'Now in the UK' }).click()
  await expect(picture).toContainText('6.3 days', { timeout: 6000 })
})
