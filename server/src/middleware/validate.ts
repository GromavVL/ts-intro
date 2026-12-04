import createHttpError from 'http-errors'
import {
  HABIT_SCHEMA_ON_CREATE,
  HABIT_SCHEMA_ON_UPDATE
} from '../utils/validationSchemas'

export const validateHabitOnCreate = async (req, res, next) => {
  const { body } = req
  try {
    const validatedHabit = await HABIT_SCHEMA_ON_CREATE.validate(body)
    req.body = validatedHabit
    next()
  } catch (err) {
    next(createHttpError(422, 'Validation Error'))
  }
}

export const validateHabitOnUpdate = async (req, res, next) => {
  const { body } = req
  try {
    const validatedHabit = await HABIT_SCHEMA_ON_UPDATE.validate(body)
    req.body = validatedHabit
    next()
  } catch (err) {
    next(createHttpError(422, 'Validation Error'))
  }
}
