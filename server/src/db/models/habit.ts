import { Model } from 'sequelize'
import { HABIT_FREQUENCIES } from '../../constants'

export default (sequelize, DataTypes) => {
  class Habit extends Model {}

  Habit.init(
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      frequency: {
        type: DataTypes.ENUM(...HABIT_FREQUENCIES),
        allowNull: false
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      sequelize,
      modelName: 'Habit',
      underscored: true
    }
  )

  return Habit
}
