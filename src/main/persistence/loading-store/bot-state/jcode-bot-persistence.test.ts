import { expect, it } from 'vitest'
import { makeTestBot } from '../../../bots/bot.test-fixture'
import {
  fixture,
  withReopenedProfileStore
} from '../profile-writing/profile-state-delayed-authority-fixture'

it('keeps Jcode bots outside both legacy bot lists and restores their position on reload', async () => {
  const { store, readState } = await fixture()
  const bots = [
    makeTestBot({ id: 'one', agent: 'jcode' }),
    makeTestBot({ id: 'two', agent: 'codex' }),
    makeTestBot({ id: 'three', agent: 'cursor' })
  ]
  for (const bot of bots) {
    store.saveBot(bot)
  }
  await store.flushPendingOrThrowAsync()
  const saved = readState()
  expect(saved.bots).toEqual([bots[1]])
  expect(saved.botsNewerAgents).toEqual([bots[2]])
  expect(saved.botsJcode).toEqual([bots[0]])
  await withReopenedProfileStore(saved, 'reopened.json', (reopened) => {
    expect(reopened.getBots()).toEqual(bots)
  })
})
