import { create } from 'zustand'
import {
  combine,
  subscribeWithSelector,
  persist,
  createJSONStorage
} from 'zustand/middleware'

export const useCountStore = create(
  persist(
    subscribeWithSelector(
      combine(
        {
          count: 7,
          double: 14
        },
        set => {
          return {
            setCount(newCount: number) {
              set({
                count: newCount
              })
            }
          }
        }
      )
    ),
    {
      version: 1,
      name: 'Count Store',
      storage: createJSONStorage(() => sessionStorage)
    }
  )
)

//useCountStore.subscribe( 선택자함수, 실행할함수)
useCountStore.subscribe(
  state => state.count,
  count => {
    //const { count } = useCountStore.getState()
    useCountStore.setState({ double: count * 2 })
  }
)
