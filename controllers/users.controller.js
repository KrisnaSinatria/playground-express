
import prisma from '../database.js'

export const getUsers = async (req, res) => {
  const users = await prisma.users.findMany()
  res.json({
    "success": true,
    "message": "user retrieved successfully",
    "data": users
  })
}


export const getUserById = async (req, res) => {
  const id = parseInt(req.params.id)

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



export const createUser = async (req, res) => {
  const { name, email, password, role } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({
      message: 'Name, email, dan password wajib diisi!'
    })
  }

  try {
    const user = await prisma.users.create({
      data: { name, email, password, role }
    })
    res.json(user)

  } catch (error) {
    // Tangkap error unique dari Prisma
    if (error.code === 'P2002') {
      return res.status(400).json({
        message: 'Email sudah digunakan!'
      })
    }

    // Error lain yang tidak terduga
    res.status(500).json({ message: 'Internal server error' })
  }
}


export const updateUser = async (req, res) => {
  const id = parseInt(req.params.id)

  const { name, email, password, role } = req.body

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
    data: { name, email, password, role },
  })

  res.json({
    success: true,
    message: 'User updated successfully',
    data: user,
  })
}



export const deleteUser = async (req, res) => {
  const id = parseInt(req.params.id)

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