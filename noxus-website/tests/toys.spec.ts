import { expect, test, type Page } from '@playwright/test'

// Every toy on the passion pages, used from start to finish.

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => {
    throw e
  })
})

const noSideScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)

async function savesCard(page: Page, file: RegExp) {
  const waiting = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download the card' }).click()
  expect((await waiting).suggestedFilename()).toMatch(file)
  await expect(page.getByRole('button', { name: 'Saved' })).toBeVisible()
  await noSideScroll(page)
}

test('a link to a toy lands on that toy', async ({ page }) => {
  for (const [lane, toy, title] of [
    ['anime', 'isekai', 'How much isekai have you actually seen?'],
    ['sports', 'card', 'Build a player'],
    ['sneakers', 'wear', 'What does a wear cost you?'],
  ]) {
    await page.goto(`/?t=${toy}#/lanes/${lane}/${toy}`)
    await expect(page.getByRole('heading', { name: title })).toBeInViewport()
  }
})

test('player card: spend it all, get named, save the card', async ({ page }) => {
  await page.goto('/#/lanes/sports/card')
  const toy = page.locator('.toy')
  await expect(toy.getByRole('button', { name: 'Spend 260 more' })).toBeDisabled()
  await toy.getByRole('button', { name: 'Wing' }).click()
  const set = (name: string, to: number) => toy.getByRole('slider', { name }).fill(String(to))
  await set('Finishing', 92)
  await set('Interior D', 80)
  await set('Shooting', 66)
  await set('Playmaking', 61)
  await set('IQ', 63)
  await set('Perimeter D', 27)
  // More than is left, so it stops where the points run out.
  await set('Athleticism', 99)
  await expect(toy.getByRole('status')).toHaveText('0 points left')
  await toy.getByRole('button', { name: 'Name my player' }).click()
  await expect(toy.getByRole('heading', { name: /Cherry-Picking Inside Threat/ })).toBeVisible()
  await expect(toy.getByRole('img', { name: /Player card/ })).toBeVisible()
  await savesCard(page, /cherry-picking-inside-threat\.png/)
  await toy.getByRole('button', { name: 'Change it' }).click()
  await expect(toy.getByRole('slider', { name: 'Finishing' })).toHaveValue('92')
})

test('character sheet: ten questions, back works, same answers give the same sheet', async ({ page }) => {
  await page.goto('/#/lanes/anime/sheet')
  const toy = page.locator('.toy')
  const answer = (n: number) => toy.locator('.toy__options button').nth(n).click()
  const run = async () => {
    for (let i = 0; i < 10; i++) {
      await expect(toy.getByText(`${i + 1} of 10`)).toBeVisible()
      await answer(i % 4)
    }
    return toy.getByRole('heading', { level: 3 }).textContent()
  }
  await expect(toy.getByRole('button', { name: 'Back' })).toBeDisabled()
  await answer(0)
  await toy.getByRole('button', { name: 'Back' }).click()
  const first = await run()
  expect(first).toMatch(/^The /)
  await savesCard(page, /^the-.*\.png/)
  await toy.getByRole('button', { name: 'Do it again' }).click()
  expect(await run()).toBe(first)
})

test('isekai check counts what you tick', async ({ page }) => {
  await page.goto('/#/lanes/anime/isekai')
  const box = page.locator('.isekai')
  const status = box.getByRole('status')
  await box.getByRole('checkbox', { name: /Inuyasha/ }).check()
  await expect(box.getByRole('button', { name: 'Earlier' })).toBeDisabled()
  await box.getByRole('button', { name: 'Later' }).click()
  await box.getByRole('checkbox', { name: /Overlord/ }).check()
  await expect(status).toContainText('2 of 60')
  // What you ticked on one page is still ticked when you come back to it.
  await box.getByRole('button', { name: /^1983 to .*seen 1 of 12/ }).click()
  await box.getByRole('checkbox', { name: /Inuyasha/ }).uncheck()
  await expect(status).toContainText('1 of 60')
  // Every title can be reached.
  for (let page = 0; page < 5; page++) {
    for (const b of await box.getByRole('checkbox').all()) await b.check()
    if (page < 4) await box.getByRole('button', { name: 'Later' }).click()
  }
  await expect(status).toContainText('60 of 60')
  await expect(box.getByRole('button', { name: 'Later' })).toBeDisabled()
})

test('at phone width the anime tools each fit about one screen and no words spill out', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/#/lanes/anime')
  const spills = () =>
    page.locator('.isekai__item, .toy__options button').evaluateAll((all) =>
      all.filter((el) => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent),
    )
  for (let i = 0; i < 5; i++) {
    expect(await spills()).toEqual([])
    expect((await page.locator('.isekai').boundingBox())!.height).toBeLessThan(860)
    if (i < 4) await page.locator('.isekai').getByRole('button', { name: 'Later' }).click()
  }
  for (let i = 0; i < 10; i++) {
    expect(await spills()).toEqual([])
    expect((await page.locator('.toy').boundingBox())!.height).toBeLessThan(940)
    // However long the question is, the shadow under it stays big enough to make out.
    expect((await page.locator('.figure').boundingBox())!.height).toBeGreaterThan(110)
    await page.locator('.toy__options button').last().click()
  }
  // The card is on screen without scrolling back up for it.
  await expect(page.getByRole('img', { name: /Character card/ })).toBeInViewport({ ratio: 0.8 })
})

test('scope freezer: list, cut to one, undo, freeze, save the card', async ({ page }) => {
  await page.goto('/#/lanes/tech/freeze')
  const toy = page.locator('.toy')
  await toy.getByLabel('What are you building?').fill('<b>Court</b> finder')
  const feature = toy.getByLabel('Something it should do')
  for (const f of ['Map of courts', 'Chat', '<img src=x onerror=alert(1)>', 'chat', '   ']) {
    await feature.fill(f)
    await feature.press('Enter')
  }
  await expect(toy.getByRole('listitem')).toHaveCount(3)
  await toy.getByRole('button', { name: 'Start cutting' }).click()
  await expect(toy.getByRole('button', { name: 'Freeze it' })).toBeDisabled()
  await toy.getByRole('button', { name: 'Give up Chat' }).click()
  await toy.getByRole('button', { name: 'Undo' }).click()
  await expect(toy.getByRole('status')).toHaveText('2 to go.')
  await toy.getByRole('button', { name: 'Give up Chat' }).click()
  await toy.getByRole('button', { name: /Give up <img/ }).click()
  await toy.getByRole('button', { name: 'Freeze it' }).click()
  await expect(toy.getByText('<b>Court</b> finder does one thing: Map of courts')).toBeVisible()
  await savesCard(page, /court.*scope\.png/)
})

test('a card holds one very long word without running off the edge', async ({ page }) => {
  await page.goto('/#/lanes/tech/freeze')
  const toy = page.locator('.toy')
  await toy.getByLabel('What are you building?').fill('W'.repeat(32))
  for (const n of ['1', '2', '3']) {
    await toy.getByLabel('Something it should do').fill('W'.repeat(43) + n)
    await toy.getByLabel('Something it should do').press('Enter')
  }
  await toy.getByRole('button', { name: 'Start cutting' }).click()
  for (let i = 0; i < 2; i++) await toy.getByRole('button', { name: /^Give up/ }).first().click()
  await toy.getByRole('button', { name: 'Freeze it' }).click()
  const canvas = toy.locator('canvas')
  await expect(canvas).toBeVisible()
  // The right margin beside the project's name is still plain paper.
  const edge = await canvas.evaluate((el: HTMLCanvasElement) => {
    const { data } = el.getContext('2d')!.getImageData(1040, 200, 30, 210)
    return Array.from(data).filter((v, i) => i % 4 === 0 && v < 200).length
  })
  expect(edge).toBe(0)
  await noSideScroll(page)
})

test('cost per wear: ranks pairs and refuses nonsense', async ({ page }) => {
  await page.goto('/#/lanes/sneakers/wear')
  const toy = page.locator('.toy')
  const pair = async (name: string, price: string, months: string, shape: string, use: string) => {
    await toy.getByLabel('Pair', { exact: true }).fill(name)
    await toy.getByLabel('What you paid').fill(price)
    await toy.getByLabel('Months owned').fill(months)
    await toy.getByLabel("Shape they're in").selectOption(shape)
    await toy.getByLabel('When you wear them').selectOption(use)
    await toy.getByRole('button', { name: 'Add the pair' }).click()
  }
  await pair('Free', '0', '3', 'worn', 'daily')
  await expect(toy.getByRole('alert')).toHaveText('Add what you paid.')
  await pair('Beaters', '120', '24', 'worn', 'daily')
  await pair('Party pair', '60', '12', 'new', 'special')
  await expect(toy.getByRole('listitem').first()).toContainText('Beaters')
  await expect(toy.getByRole('status')).toContainText('Your priciest pair is your cheapest to wear: Beaters.')
  await expect(toy.getByRole('status')).toContainText('£60.00 of it is sitting there like new.')
  await toy.getByRole('button', { name: 'Remove Beaters' }).click()
  await expect(toy.getByRole('listitem')).toHaveCount(1)
  await noSideScroll(page)
})

test('ten by ten: the weight, the plates, the rest and the count', async ({ page }) => {
  await page.clock.install()
  await page.goto('/#/lanes/fitness/gvt')
  const toy = page.locator('.toy')
  await toy.getByLabel('Your best single').fill('100')
  await expect(toy.getByRole('status')).toContainText('60 kg')
  await expect(toy.getByRole('status')).toContainText('20 kg bar, then 20 on each side.')
  await toy.getByLabel('Your best single').fill('-5')
  await expect(toy.getByRole('status')).toHaveText("That number doesn't look right.")
  await toy.getByRole('button', { name: '60 seconds' }).click()
  await toy.getByRole('button', { name: 'Set done' }).click()
  await expect(toy.getByRole('timer')).toHaveText('1:00')
  await page.clock.runFor(20_000)
  await expect(toy.getByRole('timer')).toHaveText('0:40')
  await page.clock.runFor(41_000)
  await expect(toy.getByRole('timer')).toHaveText('Set 2')
  for (let i = 0; i < 9; i++) await toy.getByRole('button', { name: 'Set done' }).click()
  await expect(toy.getByRole('timer')).toHaveText('Done')
  await expect(toy.getByRole('button', { name: 'Set done' })).toBeDisabled()
})

test('gamertag maker and playlist cover still work', async ({ page }) => {
  await page.goto('/#/lanes/games/handle')
  await page.getByLabel('Your word').fill('noxious')
  await expect(page.locator('.mangler__item').first()).toBeVisible()
  await page.goto('/?m=1#/lanes/music/cover')
  await page.getByLabel('Playlist name').fill('late shift')
  const waiting = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download' }).click()
  expect((await waiting).suggestedFilename()).toBe('late-shift-cover.jpg')
})

test('the 2026 post opens every project it talks about', async ({ page }) => {
  await page.goto('/#/writing/what-i-built-in-2026')
  await expect(page.locator('.post-body a.btn')).toHaveCount(6)
  // The extra hour report asks for a guess, so the post can't give the answer away.
  await expect(page.locator('main')).not.toContainText('4.96')
})
