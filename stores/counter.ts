import { defineStore } from 'pinia'

export interface CounterState {
  count: number
  history: number[]
  lastAction: string | null
}

export const useCounterStore = defineStore('counter', {
  state: (): CounterState => ({
    count: 0,
    history: [0],
    lastAction: null
  }),

  getters: {
    doubleCount: (state) => state.count * 2,
    isEven: (state) => state.count % 2 === 0,
    historyLength: (state) => state.history.length,
    previousValue: (state) => state.history.length > 1 ? state.history[state.history.length - 2] : null
  },

  actions: {
    increment() {
      this.count++
      this.history.push(this.count)
      this.lastAction = 'increment'
    },

    decrement() {
      this.count--
      this.history.push(this.count)
      this.lastAction = 'decrement'
    },

    incrementBy(amount: number) {
      this.count += amount
      this.history.push(this.count)
      this.lastAction = `increment by ${amount}`
    },

    reset() {
      this.count = 0
      this.history.push(0)
      this.lastAction = 'reset'
    },

    undo() {
      if (this.history.length > 1) {
        this.history.pop()
        this.count = this.history[this.history.length - 1]
        this.lastAction = 'undo'
      }
    },

    setCount(value: number) {
      this.count = value
      this.history.push(value)
      this.lastAction = `set to ${value}`
    },

    clearHistory() {
      this.history = [this.count]
      this.lastAction = 'clear history'
    }
  }
})
