import type { Request, Response } from 'express'
import prisma from '../database.js'

// Get all
export const getInventories = async (req: Request, res: Response) => {  
  try {
    const inventories = await prisma.inventories.findMany({
      include: {
        product: true,
        supplier: true
      }
    })
    res.json({ success: true, data: inventories })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get by ID
export const getInventoryById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const inventory = await prisma.inventories.findUnique({ 
      where: { id },
      include: {
        product: true,
        supplier: true
      }
    })
    
    if (!inventory) {
      return res.status(404).json({ success: false, message: 'Inventory record not found' })
    }
    
    res.json({ success: true, data: inventory })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Create
export const createInventory = async (req: Request, res: Response) => {
  try {
    const { productId, supplierId, stock, orderDate, operation } = req.body
    
    if (!productId || stock === undefined || !orderDate || !operation) {
      return res.status(400).json({ 
        success: false, 
        error: 'productId, stock, orderDate, and operation are required' 
      })
    }

    const inventory = await prisma.inventories.create({
      data: {
        productId: Number(productId),
        supplierId: supplierId ? Number(supplierId) : null,
        stock: Number(stock),
        orderDate: new Date(orderDate),
        operation
      }
    })
    res.status(201).json({ success: true, data: inventory })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Update
export const updateInventory = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const { productId, supplierId, stock, orderDate, operation } = req.body
    
    const inventory = await prisma.inventories.update({
      where: { id },
      data: {
        productId: productId ? Number(productId) : undefined,
        supplierId: supplierId !== undefined ? (supplierId ? Number(supplierId) : null) : undefined,
        stock: stock !== undefined ? Number(stock) : undefined,
        orderDate: orderDate ? new Date(orderDate) : undefined,
        operation
      }
    })
    
    res.json({ success: true, data: inventory })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Delete
export const deleteInventory = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    await prisma.inventories.delete({ where: { id } })
    res.json({ success: true, message: 'Inventory record deleted successfully' })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}
