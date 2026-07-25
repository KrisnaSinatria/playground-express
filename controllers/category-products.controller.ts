import type { Request, Response } from 'express'
import prisma from '../database.js'

// Get all
export const getCategoryProducts = async (req: Request, res: Response) => {  
  try {
    const categories = await prisma.categoryProducts.findMany()
    res.json({ success: true, data: categories })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get by ID
export const getCategoryProductById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const category = await prisma.categoryProducts.findUnique({ where: { id } })
    
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' })
    }
    
    res.json({ success: true, data: category })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Create
export const createCategoryProduct = async (req: Request, res: Response) => {
  try {
    const { name } = req.body
    
    if (!name) {
      return res.status(400).json({ success: false, error: 'Name is required' })
    }

    const category = await prisma.categoryProducts.create({
      data: { name }
    })
    res.status(201).json({ success: true, data: category })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Update
export const updateCategoryProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const { name } = req.body
    
    if (!name) {
      return res.status(400).json({ success: false, error: 'Name is required for update' })
    }

    const category = await prisma.categoryProducts.update({
      where: { id },
      data: { name }
    })
    
    res.json({ success: true, data: category })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Delete
export const deleteCategoryProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    await prisma.categoryProducts.delete({ where: { id } })
    res.json({ success: true, message: 'Category deleted successfully' })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}
