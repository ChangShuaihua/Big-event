import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(persist)

export default pinia

// import { useUserStore } from './modules/user'
// export { useUserStore }

// import { usecountStore } from './modules/counts'
// export { usecountStore }

export * from './modules/user'
export * from './modules/counts'
  