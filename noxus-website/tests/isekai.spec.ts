import { expect, test } from '@playwright/test'
import { byScore, headline, shelf, similar } from '../src/data/isekaiSeasons'

const at = '/#/analysis/isekai-seasons'

test('the isekai figures agree with each other', () => {
  const [isekai, other] = headline
  expect(shelf.length).toBe(isekai.shows)
  expect(shelf.filter((s) => s.back === 'yes').length).toBe(isekai.returned)
  expect(new Set(shelf.map((s) => s.name)).size).toBe(shelf.length)
  const sum = (k: 'shows' | 'returned') => similar.filter((s) => s.isekai).reduce((n, s) => n + s[k], 0)
  // The show builder leaves out shows that haven't had their three years yet.
  expect(sum('shows')).toBe(118)
  expect(sum('shows')).toBeLessThan(isekai.shows)
  expect(sum('returned')).toBeLessThanOrEqual(isekai.returned)
  // A handful of the others have no score, so they are in the total and not in the bands.
  expect(byScore.reduce((n, s) => n + s.other_shows, 0)).toBeLessThanOrEqual(other.shows)
})

test('nothing gives the isekai answer away before the guess', async ({ page }) => {
  await page.goto(at)
  const guess = page.locator('.play').first()
  await expect(guess).not.toContainText('20 in 100')
  await expect(page.locator('.post-head')).not.toContainText(/\b(20|13)\b/)
  await guess.getByRole('button', { name: 'Lock it in' }).click()
  await expect(guess).toContainText('Isekai: 20 in 100')
  await expect(guess).toContainText('Other TV anime: 13 in 100')
})

test('ticking isekai you have seen says what happened to them', async ({ page }) => {
  await page.goto(at)
  const list = page.locator('.shelf')
  await list.getByRole('checkbox', { name: /^KonoSuba/ }).check()
  await list.getByRole('checkbox', { name: /^No Game No Life/ }).check()
  await expect(list.getByRole('status')).toContainText('1 of 2')
  await list.getByRole('checkbox', { name: /^KonoSuba/ }).uncheck()
  await expect(list.getByRole('status')).toContainText('0 of 1')
})

test('the show builder counts real shows and owns up to small groups', async ({ page }) => {
  await page.goto(at)
  const toy = page.locator('.sandbox')
  await expect(toy.getByRole('status')).toContainText('25 of 118')
  await toy.getByRole('radio', { name: '8 or more' }).check()
  await expect(toy.getByRole('status')).toContainText('7 of 11')
  await expect(toy.getByRole('status')).toContainText('Too few shows')
})

test('the isekai report fits the screen and its charts say their numbers', async ({ page }) => {
  await page.goto(at)
  await expect(page.locator('.rchart')).toHaveCount(4)
  await expect(page.getByRole('img', { name: /Isekai\. 28 of 158 shows/ })).toHaveCount(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
})
