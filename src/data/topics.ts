import type { TopicId } from '../types'

export interface Topic {
  id: TopicId
  name: string
  emoji: string
  blurb: string
}

/** Final-exam topics (part 2 of the course, from 10_20). These are the only ones shown. */
export const TOPICS: Topic[] = [
  { id: 'longrun', name: 'Neoclassical long run & Sidrauski', emoji: '⏳', blurb: 'Loanable funds, natural rate, dichotomy, Sidrauski conditions, super-neutrality' },
  { id: 'optimum', name: 'Optimum money & OLG', emoji: '🎯', blurb: 'Existence and stability, Friedman rule and deflation, Phelps, Samuelson OLG and its problems' },
  { id: 'cycles', name: 'Credit cycles & forced saving', emoji: '🌊', blurb: 'Neoclassical fluctuations, Fisher, Wicksell cumulative process, forced saving' },
  { id: 'keynes', name: 'Keynes, IS-LM & the synthesis', emoji: '📐', blurb: 'GT vs Treatise, multipliers, crowding out ak/h, Phillips menu, AD–AS' },
  { id: 'expect', name: 'Expectations & New Classicals', emoji: '🔮', blurb: 'Expectation schemes ★, Friedman, Lucas policy ineffectiveness, RBC' },
  { id: 'nk', name: 'New Keynesian model', emoji: '🧩', blurb: 'Dynamic IS, Calvo Phillips curve, natural rate, PRW–BRW' },
  { id: 'pk', name: 'Post-Keynesian demand & capital', emoji: '🏗️', blurb: 'Ch. 19, long-run effective demand, interest-inelastic demand, reswitching' },
  { id: 'distrib', name: 'Prices, distribution & conflict', emoji: '⚖️', blurb: 'Cost-push, price system, monetary theory of distribution, conflict inflation, supermultiplier' },
  { id: 'channels', name: 'Transmission channels', emoji: '🔀', blurb: 'Monetary, equity, credit, exchange rate, wealth; inside/outside money; Tobin' },
  { id: 'rules', name: 'Rules & inflation targeting', emoji: '🎚️', blurb: 'Poole, rules vs discretion, New Consensus model and reaction function ★' },
  { id: 'taylor', name: 'Taylor rule & its limits', emoji: '📏', blurb: 'Taylor principle, versions ★, natural vs quasi-natural rate, Gibson paradox, cost channel' },
  { id: 'debt', name: 'Public debt', emoji: '🏦', blurb: 'Budget identities, IBC ★, seigniorage Laffer curve, Domar, austerity, real limits' },
]

/** Part 1 (midterm) topics: passed, so hidden from the app. Their questions stay in questions.json. */
export const ARCHIVED_TOPICS: Topic[] = [
  { id: 'money', name: 'What is money', emoji: '🪙', blurb: '' },
  { id: 'origin', name: 'Origins & unit of account', emoji: '📜', blurb: '' },
  { id: 'liquidity', name: 'Liquidity & aggregates', emoji: '💧', blurb: '' },
  { id: 'cb', name: 'Central banks & base money', emoji: '🏛️', blurb: '' },
  { id: 'policy', name: 'Operations & rate systems', emoji: '⚙️', blurb: '' },
  { id: 'rates', name: 'Rates & term structure', emoji: '📈', blurb: '' },
  { id: 'sfc', name: 'Stock–flow accounting', emoji: '🧮', blurb: '' },
  { id: 'qt', name: 'Quantity theory & money demand', emoji: '🔢', blurb: '' },
  { id: 'endo', name: 'Money supply & endogeneity', emoji: '🏦', blurb: '' },
]

export const TOPIC_BY_ID = Object.fromEntries([...TOPICS, ...ARCHIVED_TOPICS].map((t) => [t.id, t])) as Record<TopicId, Topic>
