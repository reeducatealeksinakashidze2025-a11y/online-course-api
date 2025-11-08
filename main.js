
const express = require('express')
const userRouter = require('./users/user.controller')
const { logger } = require('./middlewares/logger.middleware')
const connectToDB = require('./config/db.config')
const authRouter = require('./auth/auth.controller')
const postRouter = require('./curse/curse.controller')
const app = express()


app.use(express.json())

app.use(logger)
app.use('/users', userRouter)
app.use('/auth', authRouter)
app.use('/curse', postRouter)


connectToDB().then(() => {
    app.listen(3000, () => {
        console.log('server running on http://localhost:3000')
    })
})

