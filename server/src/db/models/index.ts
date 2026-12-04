import { DataTypes, Sequelize } from 'sequelize'
import configByEnvironment from '../../config/db'
import initializeHabit from './habit'

const environment = process.env.NODE_ENV || 'development'
const config = configByEnvironment[environment]

if (!config) {
  throw new Error(`No database configuration found for "${environment}"`)
}

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
)

export const Habit = initializeHabit(sequelize, DataTypes)
export { sequelize, Sequelize }
