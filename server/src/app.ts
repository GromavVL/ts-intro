import express from 'express'
import cors from 'cors'
import { errorHandler } from './middleware/errorHandlers'
import router from './routes/index'

const app = express()

const corsOptions = { origin: '*' }
app.use(cors(corsOptions))

app.use(express.json())

app.use('/api', router)

app.use(errorHandler)

export default app
