import type { HABIT_FREQUENCIES } from '../constants'

export type HabitFrequency = typeof HABIT_FREQUENCIES[number]

export type HabitId = number & { readonly __brand: 'HabitId' }

export interface Habit {
  id: HabitId
  title: string
  frequency: HabitFrequency
  isActive: boolean
}

export type CreateHabitDto = Omit<Habit, 'id'>

export type UpdateHabitDto = Partial<Omit<Habit, 'id'>>
