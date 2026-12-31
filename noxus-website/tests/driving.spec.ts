import { expect, test } from '@playwright/test'
import { centres, fragile, headline, stay } from '../src/data/drivingCentres'

const at = '/#/analysis/driving-test-centres'

test('the driving figures agree with each other', () => {
  expect(centres.length).toBe(headline.centres)
  expect(new Set(centres.map((c) => c.name)).size).toBe(centres.length)
  expect(centres.reduce((n, c) => n + c.tests, 0)).toBe(headline.tests)
  for (const c of centres) expect(Math.abs(c.rate - c.expected - c.left)).toBeLessThan(0.16)
  // The frozen rule: less than a fifth means the people don't explain it.
  for (const f of fragile) expect(f.shrink).toBeLessThan(20)
  const both = centres.filter((c) => c.lastYear !== null)
  expect(both.length).toBe(stay[0].centres)
})

test('nothing gives the driving answer away before the guess', async ({ page }) => {
  await page.goto(at)
  const guess = page.locator('.picture')
  await expect(page.locator('.post-head')).not.toContainText(/\b15\b/)
  await expect(guess).not.toContainText('Still 15 points')
  await guess.getByRole('slider').fill('4')
  await expect(guess).toContainText('4 points apart')
  await guess.getByRole('button', { name: 'Lock it in' }).click()
  await expect(guess).toContainText('Still 15 points')
  await expect(guess).toContainText('11 too low')
  await guess.getByRole('button', { name: 'Guess again' }).click()
  await expect(guess).not.toContainText('Still 15 points')
})

test('look up a centre, then swap the crowds of two', async ({ page }) => {
  await page.goto(at)
  const mine = page.locator('.centre')
  await expect(mine).toContainText('About what you’d expect')
  await mine.getByLabel('Test centre').selectOption('Glasgow (Shieldhall)')
  await expect(mine).toContainText('9 points below')
  const swap = page.locator('.sandbox')
  await expect(swap.getByRole('status')).toContainText('They were 36 points apart')
  await swap.getByLabel('Second centre').selectOption('Wolverhampton')
  await expect(swap.getByRole('status')).toContainText("They were 0 points apart. Now it's 0.")
})

test('the driving report fits a phone and every chart draws', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(at)
  await expect(page.locator('.rchart')).toHaveCount(4)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
})
