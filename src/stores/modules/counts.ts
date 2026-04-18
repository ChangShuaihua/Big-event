import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usecountStore = defineStore('big-count', () => {
  const count = ref(100)
  const add = (n: number) => {
    count.value += n
  }

  return {
    count,
    add,
  }
})
