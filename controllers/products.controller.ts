import type { Request, Response } from 'express'
import prisma from '../database.js'

// Get all
export const getProducts = async (req: Request, res: Response) => {  
  try {
    const products = await prisma.products.findMany({
      include: {
        categoryProduct: true
      }
    })
    res.json({ success: true, data: products })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get by ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const product = await prisma.products.findUnique({ 
      where: { id },
      include: {
        categoryProduct: true
      }
    })
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' })
    }
    
    res.json({ success: true, data: product })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Create
export const createProduct = async (req: Request, res: Response) => {
  try {
    const { categoryProductId, codeProduct, nameProduct, price, stock } = req.body
    
    if (!categoryProductId || !codeProduct || !nameProduct || price === undefined || stock === undefined) {
      return res.status(400).json({ 
        success: false, 
        error: 'categoryProductId, codeProduct, nameProduct, price, and stock are required' 
      })
    }

    const product = await prisma.products.create({
      data: {
        categoryProductId: Number(categoryProductId),
        codeProduct,
        nameProduct,
        price: Number(price),
        stock: Number(stock)
      },
      include: {
        categoryProduct: true
      }
    })
    res.status(201).json({ success: true, data: product })
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ success: false, error: 'Product code already exists' })
    }
    res.status(500).json({ success: false, error: error.message })
  }
}

// Update
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const { categoryProductId, codeProduct, nameProduct, price, stock } = req.body
    
    const product = await prisma.products.update({
      where: { id },
      data: {
        categoryProductId: categoryProductId ? Number(categoryProductId) : undefined,
        codeProduct,
        nameProduct,
        price: price !== undefined ? Number(price) : undefined,
        stock: stock !== undefined ? Number(stock) : undefined
      }
    })
    
    res.json({ success: true, data: product })
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ success: false, error: 'Product code already exists' })
    }
    res.status(500).json({ success: false, error: error.message })
  }
}

// Delete
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    await prisma.products.delete({ where: { id } })
    res.json({ success: true, message: 'Product deleted successfully' })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}
