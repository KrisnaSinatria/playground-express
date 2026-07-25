import type { Request, Response } from 'express'
import prisma from '../database.js'

// Get all
export const getTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await prisma.transactions.findMany({
      include: {
        transactionItems: {
          include: {
            product: true
          }
        }
      }
    })
    res.json({ success: true, data: transactions })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get by ID
export const getTransactionById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const transaction = await prisma.transactions.findUnique({
      where: { id },
      include: {
        transactionItems: {
          include: {
            product: true
          }
        }
      }
    })

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' })
    }

    res.json({ success: true, data: transaction })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Create Transaction
export const createTransaction = async (req: Request, res: Response) => {
  try {
    const { paidAmount, items } = req.body

    // Basic validation
    if (!paidAmount || !items) {
      return res.status(400).json({
        success: false,
        error: 'paidAmount and items (non-empty array) are required'
      })
    }

    // Run database operations atomically in a transaction
    const result = await prisma.$transaction(async (tx) => {
      let totalAmount = 0
      const transactionItemsData = []

      // 1. Loop through items to validate products, calculate total, and prepare insert data
      for (const item of items) {
        const product = await tx.products.findUnique({
          where: { id: Number(item.productId) }
        })

        if (!product) {
          throw new Error(`Product with ID ${item.productId} not found`)
        }

        const quantity = Number(item.quantity)
        totalAmount += product.price * quantity

        // Store data for transaction items insertion
        transactionItemsData.push({
          productId: product.id,
          quantity: quantity,
          price: product.price
        })

        // 2. Decrement product stock (allowing negative as requested)
        await tx.products.update({
          where: { id: product.id },
          data: {
            stock: {
              decrement: quantity
            }
          }
        })
      }

      // Calculate change
      const changeAmount = Number(paidAmount) - totalAmount

      // Generate a unique transaction code
      const code = 'TX-' + Date.now().toString() + Math.floor(1000 + Math.random() * 9000).toString()

      // 3. Create the transaction and its items
      const transaction = await tx.transactions.create({
        data: {
          code,
          totalAmount,
          paidAmount: Number(paidAmount),
          changeAmount,
          transactionItems: {
            create: transactionItemsData
          }
        },
        include: {
          transactionItems: true
        }
      })

      return transaction
    })

    res.status(201).json({ success: true, data: result })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Delete
export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    await prisma.transactions.delete({ where: { id } })
    res.json({ success: true, message: 'Transaction deleted successfully' })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}
