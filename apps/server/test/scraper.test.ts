<<<<<<< HEAD
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { defaultTBQNParams, fetchTBQNcontent, getTBQNQuestions } from '../src/scraper'
=======


import { describe, it, vi, beforeEach, afterEach } from 'vitest'
import { getTBQNQuestions } from '../src/scraper'
>>>>>>> dbdb2c36fbd59b77bd5d5681b72dd912c266e73a
import { materialMap } from '@/scraper/scraper'
import { getTBQNCacheKey } from '@/redis/key-setter'
import { writeFileSync } from 'fs'

console.log('NODE_ENV', process.env.NODE_ENV)

export async function fetchExampleData () {
  const response = await fetch('https://example.com/api/data')

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }

  return response.json()
}

describe('fetchTBQNData', () => {
  beforeEach(() => {
    // Reset or setup global stubs before each test
    vi.restoreAllMocks()
  })

  afterEach(() => {
    // Clean up stubs after each test run
    vi.unstubAllGlobals()
  })

<<<<<<< HEAD
  it('REturn data', async () => {
    const { data, success, error } = await getTBQNQuestions({
      materialNumbers: materialMap[materialMap.length - 1],
      questionType: 'question',
      submit: 'Print'
=======
  // Live request to TBQN; set TBQN_BASE_URL (e.g. in test-env.ts) to run it.
  it.skipIf(!process.env.TBQN_BASE_URL)("REturn data", async () => {
   const { data, success, error } = await getTBQNQuestions({ materialNumbers: materialMap[materialMap.length -1],
    questionType:"question",
    submit:"Print"
>>>>>>> dbdb2c36fbd59b77bd5d5681b72dd912c266e73a
    })

    if (!success) throw new Error('no scuccess')
    console.log('success', success, error, '\n')
    // console.log("data\n", JSON.stringify(data, null, 2))

    console.log('length', Object.keys(data ?? {}).length)
    console.log(getTBQNCacheKey(9, 'all'))
    console.log(getTBQNCacheKey(4, 3))

    writeFileSync('json', JSON.stringify(data, null, 2))
  })
})
