import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

export const useUserStore = create(
  immer(
    combine(
      {
        user: {
          name: 'HEROPY',
          age: 5,
          address: {
            city: 'Seoul',
            emails: ['abc@gmial.com', 'xyz@gmail.com']
          }
        }
      },
      set => {
        return {
          setFirstEmail(newEmail: string) {
            set(state => {
              state.user.address.emails[0] = newEmail
            })
          }
        }
      }
    )
  )
)
