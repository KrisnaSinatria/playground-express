import express from 'express'
import techniciansRoute from './technicians.routes.js'
import usersRoute from './users.routes.js'
import categoryProductsRoute from './category-products.routes.js'
import suppliersRoute from './suppliers.routes.js'
import inventoriesRoute from './inventories.routes.js'
import productsRoute from './products.routes.js'
import transactionsRoute from './transactions.routes.js'

const router = express.Router()

router.get('/', (req, res) => {
    res.send('Hello sis!')
})

router.use('/technicians', techniciansRoute)
router.use('/users', usersRoute)
router.use('/category-products', categoryProductsRoute)
router.use('/suppliers', suppliersRoute)
router.use('/inventories', inventoriesRoute)
router.use('/products', productsRoute)
router.use('/transactions', transactionsRoute)

export default router

