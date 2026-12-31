import { expect, test, type Page } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => {
    throw e
  })
})

const noSideScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)

test('every link on the site lands somewhere, and no page scrolls sideways', async ({ page }) => {
  const seen = new Set<string>()
  const queue = ['#/']
  while (queue.length > 0) {
    const href = queue.pop()!
    if (seen.has(href)) continue
    seen.add(href)
    // The query forces a fresh load: a hash change alone could be checked too early.
    await page.goto(`/?n=${seen.size}${href}`)
    await page.locator('main h1, main h2').first().waitFor()
    await expect(
      page.getByText(/Page not found|does not exist|^No (post|build|analysis) called|^Nothing called/),
      href,
    ).toHaveCount(0)
    await noSideScroll(page)
    // Closed tiles still hold their links, so textContent rather than what is visible.
    queue.push(...(await page.locator('a[href^="#/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))))
  }
  expect(seen.size).toBeGreaterThan(18)
})

test('the wall opens a passion in place and leads into it', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Dead or Injured/ }).first()).toBeVisible()
  const life = page.getByRole('button', { name: /Real life/ })
  await life.click()
  await expect(life).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('button', { name: /^Games/ })).toHaveAttribute('aria-expanded', 'false')
  await expect(life).toBeInViewport()
  await page.getByRole('link', { name: /What an extra hour is really worth/ }).click()
  await expect(page).toHaveURL(/analysis\/shift-pay/)
})

test('Dead or Injured can be played to the end', async ({ page }) => {
  // Math.random fixed at 0 makes the code 012.
  await page.addInitScript(() => (Math.random = () => 0))
  await page.goto('/#/builds/dead-or-injured')
  const game = page.getByRole('group', { name: /Play a small/ })
  const guess = async (digits: string) => {
    for (const d of digits) await game.getByRole('button', { name: d, exact: true }).click()
    await game.getByRole('button', { name: 'Guess' }).click()
  }
  await expect(game.getByRole('button', { name: 'Guess' })).toBeDisabled()
  await guess('102')
  await expect(game.getByRole('status')).toHaveText('1 dead, 2 injured. 5 left.')
  await guess('012')
  await expect(game.getByRole('status')).toContainText('Cracked in 2')
  await game.getByRole('button', { name: 'New code' }).click()
  for (let i = 0; i < 6; i++) await guess('789')
  await expect(game.getByRole('status')).toHaveText('It was 012. Go again?')
})

test('Evenweek answers, and copes with nonsense', async ({ page }) => {
  await page.goto('/#/builds/evenweek')
  const app = page.getByRole('group', { name: /small Evenweek/ })
  await app.getByLabel(/Pay an hour/).fill('15.32')
  await app.getByLabel(/Your month/).fill('1500')
  await expect(app.getByRole('status')).toContainText('25.2 hours a week')
  for (const bad of ['', '0', '-4']) {
    await app.getByLabel(/Pay an hour/).fill(bad)
    await expect(app.getByRole('status')).toHaveText('Add your pay and what your month costs.')
  }
  await app.getByLabel(/Pay an hour/).fill('0.01')
  await expect(app.getByRole('status')).toContainText("aren't enough hours")
  await app.getByLabel(/Pay an hour/).fill('1000000000')
  await expect(app.getByRole('status')).toContainText('0.0')
  await noSideScroll(page)
})

test('Sporelo scores a game and writes the report', async ({ page }) => {
  await page.goto('/#/builds/sporelo')
  const app = page.getByRole('group', { name: /small Sporelo/ })
  await app.getByRole('button', { name: 'Shirts plus 1' }).click()
  await app.getByRole('button', { name: 'Undo' }).click()
  await app.getByRole('button', { name: 'Shirts plus 2' }).click()
  for (let i = 0; i < 4; i++) await app.getByRole('button', { name: 'Bibs plus 2' }).click()
  await expect(app.getByRole('status')).toContainText('Bibs win 8 to 2')
  await expect(app.getByRole('button', { name: 'Bibs plus 2' })).toBeDisabled()
  await app.getByRole('button', { name: 'New game' }).click()
  await expect(app.getByRole('button', { name: 'Undo' })).toBeDisabled()
})

test('the clock hides the answer until you guess', async ({ page }) => {
  await page.goto('/#/analysis/shift-pay')
  const clock = page.locator('.picture')
  await expect(clock).not.toContainText('19 min')
  await clock.getByRole('button', { name: /Lock it in/ }).click()
  await expect(clock).toContainText('19 min', { timeout: 6000 })
})

test('the clock stays one round face when the answer comes', async ({ page }) => {
  await page.goto('/#/analysis/shift-pay')
  await page
    .locator('.picture')
    .getByRole('button', { name: /Lock it in/ })
    .click()
  await expect(page.locator('.picture h2')).toBeVisible({ timeout: 6000 })
  // Every slice still meets at the centre of the dial.
  const paths = await page
    .locator('path.clock__slice')
    .evaluateAll((els) => els.map((e) => [e.getAttribute('d'), e.closest('[transform]')]))
  expect(paths.length).toBe(3)
  for (const [d, moved] of paths) {
    expect(d).toMatch(/^M220 220L/)
    expect(moved).toBeNull()
  }
})

test('a parked report is not on the published site', async ({ page }) => {
  await page.goto('/#/analysis/gta-6')
  await expect(page.getByRole('heading', { name: /No analysis called/ })).toBeVisible()
  for (const at of ['/#/', '/#/writing', '/#/analysis', '/#/lanes/games']) {
    await page.goto(at)
    await expect(page.locator('main')).not.toContainText(/GTA/)
  }
})

test('charts draw their bars once they are on screen, and say their numbers', async ({ page }) => {
  await page.goto('/#/analysis/shift-pay')
  const chart = page.locator('.rchart').first()
  await chart.scrollIntoViewIfNeeded()
  await expect(chart).toHaveClass(/is-seen/)
  await expect(chart.getByRole('img', { name: /Security guards.*£12\.95.*£15\.25/ })).toBeVisible()
})

test.describe('with motion turned off', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('charts and the wall show everything at once', async ({ page }) => {
    await page.goto('/#/analysis/shift-pay')
    const bar = page.locator('.rchart__bar').last()
    expect(await bar.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
    await page.goto('/')
    await page.getByRole('button', { name: /Real life/ }).click()
    const moving = await page.evaluate(
      () =>
        document
          .querySelector('.lane-wall')!
          .getAnimations({ subtree: true })
          .filter((a) => Number(a.effect?.getComputedTiming().duration) > 1).length,
    )
    expect(moving).toBe(0)
  })
})

test('the phone hides its answer until you guess, then shows any country', async ({ page }) => {
  await page.goto('/#/analysis/black-tax')
  const phone = page.locator('.picture')
  expect(await phone.evaluate((el) => el.outerHTML)).not.toMatch(/40 in 100|40\.1/)
  await phone.getByRole('slider').fill('20')
  await expect(phone.locator('.is-guess')).toHaveCount(20)
  await phone.getByRole('button', { name: /Lock it in/ }).click()
  await expect(phone).toContainText('40 in 100 sent money', { timeout: 6000 })
  await expect(phone).toContainText("You were 20 too low. It's nearly the same as Nigeria.")
  await expect(phone.locator('.is-sent')).toHaveCount(40)
  await phone.getByLabel('Try another country').selectOption('Morocco')
  await expect(phone).toContainText(/1[23] in 100 sent money/, { timeout: 6000 })
  await expect(phone).toContainText('23 in 100 older people there get a pension.')
})

test('the hunch test answers for the regions you pick', async ({ page }) => {
  await page.goto('/#/analysis/black-tax')
  const box = page.locator('.play', { hasText: 'Test the hunch' })
  await expect(box).toContainText('Barely any link')
  for (const r of ['Sub-Saharan Africa', 'Latin America', 'East Asia', 'Middle East', 'South Asia'])
    await box.getByRole('checkbox', { name: r }).uncheck()
  await expect(box).toContainText('A medium link, the opposite way')
  await box.getByRole('checkbox', { name: /Europe/ }).uncheck()
  await expect(box).toContainText('Too few countries to tell')
  await noSideScroll(page)
})

test('hours for family copes with nonsense', async ({ page }) => {
  await page.goto('/#/analysis/black-tax')
  const box = page.locator('.play', { hasText: 'How many hours do you work for family' })
  await expect(box).toContainText('9.2 hrs')
  await expect(box).toContainText('7.3 hrs')
  for (const bad of ['', '0', '-5']) {
    await box.getByLabel(/Your hourly rate/).fill(bad)
    await expect(box).not.toContainText(/NaN|Infinity/)
  }
})

test('what you type is readable when the device is set to dark', async ({ page }) => {
  for (const at of ['/#/analysis/black-tax', '/#/analysis/shift-pay', '/#/lanes/music', '/#/lanes/games', '/#/lanes/sneakers', '/#/lanes/tech']) {
    await page.goto(at)
    await page.evaluate(() => (document.documentElement.style.colorScheme = 'dark'))
    const fields = page.locator('input:not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea')
    await expect(page.locator('main')).toBeVisible()
    const bad = await fields.evaluateAll((els) => {
      const light = (c: string) => (c.match(/[\d.]+/g) ?? []).slice(0, 3).reduce((a, n) => a + Number(n), 0) / 3
      return els
        .filter((el) => Math.abs(light(getComputedStyle(el).color) - light(getComputedStyle(el).backgroundColor)) < 120)
        .map((el) => el.outerHTML.slice(0, 80))
    })
    expect(bad, at).toEqual([])
  }
})

test('every passion, report and post has its own drawing, and the menu stays on one line on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const lane of ['sports', 'anime', 'games', 'music', 'tech', 'fitness', 'sneakers', 'life']) {
    await page.goto(`/#/lanes/${lane}`)
    await expect(page.locator(`div.scene[data-lane=${lane}]`)).toHaveCount(1)
  }
  await page.goto('/#/writing')
  const cards = page.locator('main a.raised')
  expect(await cards.count()).toBeGreaterThan(3)
  await expect(page.locator('main a.raised > .spot')).toHaveCount(await cards.count())
  const tops = await page.locator('.nav__links a').evaluateAll((all) => all.map((a) => a.getBoundingClientRect().top))
  expect(new Set(tops).size).toBe(1)
})

test('with motion turned off, a scene goes straight to its last frame', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#/lanes/sports')
  expect(await page.locator('.go--shot').evaluate((el) => el.getAnimations().length)).toBe(0)
  await expect(page.locator('.go--shot')).toHaveCSS('transform', 'none')
})
