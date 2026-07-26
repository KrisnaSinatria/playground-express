import type { Request, Response } from 'express'
import prisma from '../database.js'

// Get all
export const getTechnicians = async (req: Request, res: Response) => {  
  try {
    const technicians = await prisma.technicians.findMany()
    res.json({ success: true, data: technicians })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Get by ID
export const getTechnicianById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string
    const technician = await prisma.technicians.findUnique({ where: { id } })
    
    if (!technician) {
      return res.status(404).json({ success: false, message: 'Technician not found' })
    }
    
    res.json({ success: true, data: technician })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Create
export const createTechnician = async (req: Request, res: Response) => {
  try {
    const { id, username, role } = req.body
    
    if (!id || !username) {
      return res.status(400).json({ success: false, error: 'id (Supabase UUID) and username are required' })
    }

    const technician = await prisma.technicians.create({
      data: { id, username, role: role || 'technician' }
    })
    res.status(201).json({ success: true, data: technician })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Update
export const updateTechnician = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string
    const { username, role } = req.body
    
    const technician = await prisma.technicians.update({
      where: { id },
      data: { username, role }
    })
    
    res.json({ success: true, data: technician })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}

// Delete
export const deleteTechnician = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string
    await prisma.technicians.delete({ where: { id } })
    res.json({ success: true, message: 'Deleted successfully' })
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message })
  }
}