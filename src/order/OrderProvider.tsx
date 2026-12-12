import { useCallback, useMemo, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import { OrderContext } from './OrderContext'
import type { OrderLine, OrderLineInput } from './types'

type Action =
  | { type: 'add'; line: OrderLine }
  | { type: 'quantity'; id: string; quantity: number }
  | { type: 'remove'; id: string }
  | { type: 'clear' }

const sameExtras = (a: string[], b: string[]) =>
  a.length === b.length && [...a].sort().join('|') === [...b].sort().join('|')

function reducer(state: OrderLine[], action: Action): OrderLine[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find(
        (line) =>
          line.productId === action.line.productId &&
          sameExtras(line.extraIds, action.line.extraIds),
      )
      if (existing) {
        return state.map((line) =>
          line.id === existing.id
            ? { ...line, quantity: line.quantity + action.line.quantity }
            : line,
        )
      }
      return [...state, action.line]
    }
    case 'quantity':
      return state.map((line) =>
        line.id === action.id
          ? { ...line, quantity: Math.max(1, Math.min(99, action.quantity)) }
          : line,
      )
    case 'remove':
      return state.filter((line) => line.id !== action.id)
    case 'clear':
      return []
    default:
      return state
  }
}

function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, [])
  const [isOpen, setIsOpen] = useState(false)

  const openOrder = useCallback(() => setIsOpen(true), [])
  const closeOrder = useCallback(() => setIsOpen(false), [])

  const addLine = useCallback((input: OrderLineInput) => {
    dispatch({
      type: 'add',
      line: {
        id: createId(),
        productId: input.productId,
        extraIds: [...input.extraIds],
        quantity: Math.max(1, Math.min(99, input.quantity)),
      },
    })
  }, [])

  const setQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: 'quantity', id, quantity })
  }, [])

  const removeLine = useCallback((id: string) => {
    dispatch({ type: 'remove', id })
  }, [])

  const clear = useCallback(() => dispatch({ type: 'clear' }), [])

  const count = useMemo(
    () => lines.reduce((total, line) => total + line.quantity, 0),
    [lines],
  )

  const value = useMemo(
    () => ({
      lines,
      count,
      isOpen,
      openOrder,
      closeOrder,
      addLine,
      setQuantity,
      removeLine,
      clear,
    }),
    [lines, count, isOpen, openOrder, closeOrder, addLine, setQuantity, removeLine, clear],
  )

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}
