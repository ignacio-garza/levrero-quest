import type { EssayCard, Question } from '../types'
import questions from './questions.json'
import essays from './essays.json'
import { TOPICS } from './topics'

/** Everything in the bank, including the archived part-1 (midterm) material. */
export const ALL_QUESTIONS = questions as unknown as Question[]
const ACTIVE_TOPICS = new Set(TOPICS.map((t) => t.id))

/** What the app plays: part-2 topics only (the midterm is passed, part 1 no longer counts). */
export const QUESTIONS = ALL_QUESTIONS.filter((q) => ACTIVE_TOPICS.has(q.topic))
export const ESSAYS = (essays as unknown as EssayCard[]).filter((e) => !e.archived)
