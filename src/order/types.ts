/** A single line in the local (in-memory) order. */
export interface OrderLine {
  id: string
  productId: string
  extraIds: string[]
  quantity: number
}

export interface OrderLineInput {
  productId: string
  extraIds: string[]
  quantity: number
}

export interface OrderContextValue {
  lines: OrderLine[]
  count: number
  isOpen: boolean
  openOrder: () => void
  closeOrder: () => void
  addLine: (input: OrderLineInput) => void
  setQuantity: (id: string, quantity: number) => void
  removeLine: (id: string) => void
  clear: () => void
}
