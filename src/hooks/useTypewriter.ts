import { useEffect, useState } from 'react'

type TypeState = { index: number; text: string; deleting: boolean }

/**
 * Types each word in turn, pauses, deletes it, then moves on to the next.
 * With reduced motion, it shows the first word and stays still.
 */
export function useTypewriter(words: readonly string[]) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [state, setState] = useState<TypeState>({ index: 0, text: '', deleting: false })

  useEffect(() => {
    if (reduceMotion) return
    const word = words[state.index]
    const finishedTyping = !state.deleting && state.text === word
    const delay = finishedTyping ? 1800 : state.deleting ? 55 : 110

    const timer = window.setTimeout(() => {
      setState((current) => {
        const currentWord = words[current.index]
        if (!current.deleting) {
          if (current.text === currentWord) return { ...current, deleting: true }
          return { ...current, text: currentWord.slice(0, current.text.length + 1) }
        }
        if (current.text === '') {
          return { index: (current.index + 1) % words.length, text: '', deleting: false }
        }
        return { ...current, text: current.text.slice(0, -1) }
      })
    }, delay)

    return () => window.clearTimeout(timer)
  }, [state, words, reduceMotion])

  return reduceMotion ? words[0] : state.text
}
