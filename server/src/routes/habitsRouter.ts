import { Router } from 'express'
import * as habitsController from '../controllers/habitsController'
import { validateHabitOnCreate, validateHabitOnUpdate } from '../middleware/validate'

const habitsRouter = Router()

habitsRouter
  .route('/')
  .post(validateHabitOnCreate, habitsController.createHabit)
  .get(habitsController.getHabits)

habitsRouter
  .route('/:habitId')
  .get(habitsController.getHabitById)
  .patch(validateHabitOnUpdate, habitsController.updateHabitById)
  .delete(habitsController.deleteHabitById)

export default habitsRouter
