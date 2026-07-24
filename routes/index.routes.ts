import express from 'express'
import techniciansRoute from './technicians.routes.js'
import usersRoute from './users.routes.js'

const router = express.Router()

router.get('/', (req, res) => {
    res.send('Hello sis!')
})

router.use('/technicians', techniciansRoute)
router.use('/users', usersRoute)




export default router

