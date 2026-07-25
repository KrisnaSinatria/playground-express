import type { Request, Response } from 'express'
import prisma from '../database.js'

// Get all
export const getSuppliers = async (req: Request, res: Response) => {  
  try {
    const suppliers = await prisma.suppliers.findMany()
    res.json({ success: true, data: suppliers })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get by ID
export const getSupplierById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const supplier = await prisma.suppliers.findUnique({ where: { id } })
    
    if (!supplier) {
      return res.status(404).json({ success: false, message: 'Supplier not found' })
    }
    
    res.json({ success: true, data: supplier })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Create
export const createSupplier = async (req: Request, res: Response) => {
  try {
    const { name, address, phoneNumber } = req.body
    
    if (!name || !address || !phoneNumber) {
      return res.status(400).json({ success: false, error: 'name, address, and phoneNumber are required' })
    }

    const supplier = await prisma.suppliers.create({
      data: { name, address, phoneNumber }
    })
    res.status(201).json({ success: true, data: supplier })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Update
export const updateSupplier = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    const { name, address, phoneNumber } = req.body
    
    const supplier = await prisma.suppliers.update({
      where: { id },
      data: { name, address, phoneNumber }
    })
    
    res.json({ success: true, data: supplier })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Delete
export const deleteSupplier = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string)
    await prisma.suppliers.delete({ where: { id } })
    res.json({ success: true, message: 'Supplier deleted successfully' })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}
