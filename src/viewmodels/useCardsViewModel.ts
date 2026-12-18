import { useCallback, useMemo, useState } from 'react'
import { CARDS, DEFAULT_CARD_ID } from '../constants/cards'
import type { CardFilter, CardId } from '../types/card.type'

const MAX_COMPARE = 3

/**
 * Selected card (drives the 3D card and the tint of the card section only), filter and
 * comparison list. Nothing outside the card section changes colour.
 */
export function useCardsViewModel() {
  const [selectedId, setSelectedId] = useState<CardId>(DEFAULT_CARD_ID)
  const [filter, setFilter] = useState<CardFilter>('all')
  const [compareIds, setCompareIds] = useState<CardId[]>([])

  const selected = useMemo(() => CARDS.find((c) => c.id === selectedId) ?? CARDS[0], [selectedId])
  const visible = useMemo(() => (filter === 'all' ? CARDS : CARDS.filter((c) => c.kind === filter)), [filter])
  const compared = useMemo(() => compareIds.map((id) => CARDS.find((c) => c.id === id)!).filter(Boolean), [compareIds])

  const toggleCompare = useCallback((id: CardId) => {
    setCompareIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : ids.length >= MAX_COMPARE ? [...ids.slice(1), id] : [...ids, id]))
  }, [])

  return {
    cards: CARDS,
    visible,
    selected,
    select: setSelectedId,
    filter,
    setFilter,
    compared,
    compareIds,
    toggleCompare,
    clearCompare: () => setCompareIds([]),
    maxCompare: MAX_COMPARE,
  }
}
