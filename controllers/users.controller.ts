import type { Request, Response } from 'express'
import prisma from '../database.js'
import { log } from 'console'

export const getUsers = async (req: Request, res: Response) => {
  const users = await prisma.users.findMany()
  res.json({
    "success": true,
    "message": "user retrieved successfully",
    "data": users
  })
}


export const getUserById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string)

  const user = await prisma.users.findUnique({
    where: {
      id: id,
    },
  })

  if (!user) {
    return res.json({
      success: false,
      message: `User with ID: ${id} not found`,
    })
  }

  res.json({
    success: true,
    message: 'User retrieved successfully',
    data: user,
  })
}



export const createUser = async (req: Request, res: Response) => {
  const { email, password, role } = req.body

  if (!email || !password) {
    return res.status(400).json({
      message: 'email, dan password wajib diisi!'
    })
  }

  try {
    const user = await prisma.users.create({
      data: { email, password, role }
    })
    res.json(user)

  } catch (error: any) {
    
    // Tangkap error unique dari Prisma
    if (error.code === 'P2002') {
      return res.status(400).json({
        message: 'Email sudah digunakan!'
      })
    }

    // Error lain yang tidak terduga
    res.status(500).json({ 
      message: 'Internal server error', 
      error: error.message || error 
    })
  }
}


export const updateUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string)

  const { email, password, role } = req.body

  const user = await prisma.users.findUnique({
    where: {
      id: id,
    },
  })

  if (!user) {
    return res.json({
      success: false,
      message: `User with ID: ${id} not found`,
    })
  }

  await prisma.users.update({
    where: {
      id: id,
    },
    data: { email, password, role },
  })

  res.json({
    success: true,
    message: 'User updated successfully',
    data: user,
  })
}



export const deleteUser = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string)

  const user = await prisma.users.findUnique({
    where: {
      id: id,
    },
  })

  if (!user) {
    return res.json({
      success: false,
      message: `User with ID: ${id} not found`,
    })
  }

  await prisma.users.delete({
    where: {
      id: id,
    },
  })

  res.json({
    success: true,
    message: 'User deleted successfully',
  })
}