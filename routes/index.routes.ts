import express from 'express'
import techniciansRoute from './technicians.routes.js'
import categoryProductsRoute from './category-products.routes.js'
import suppliersRoute from './suppliers.routes.js'
import inventoriesRoute from './inventories.routes.js'
import productsRoute from './products.routes.js'
import transactionsRoute from './transactions.routes.js'
import authRoute from './auth.routes.js'
import { requireAuth } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/', (req, res) => {
    res.send('Hello sis!')
})

router.use('/auth', authRoute)

router.use(requireAuth)

router.use('/technicians', techniciansRoute)
router.use('/category-products', categoryProductsRoute)
router.use('/suppliers', suppliersRoute)
router.use('/inventories', inventoriesRoute)
router.use('/products', productsRoute)
router.use('/transactions', transactionsRoute)

export default router

