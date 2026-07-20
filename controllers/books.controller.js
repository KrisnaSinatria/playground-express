
import prisma from '../database.js' 

export const getBooks = async (req, res) => {
  const books = await prisma.books.findMany()

  res.json({
    success: true,
    message: 'Books retrieved successfully',
    data: books,
  })
}

export const getBookById = async (req, res) => {
  const id = parseInt(req.params.id)

  const book = await prisma.books.findUnique({
    where: {
      id: id,
    },
  })

  if (!book) {
    return res.json({
      success: false,
      message: `Book with ID: ${id} not found`,
    })
  }

  res.json({
    success: true,
    message: 'Book retrieved successfully',
    data: book,
  })
}

export const createBook = async (req, res) => {
  const { title, author, year } = req.body

  const book = await prisma.books.create({
    data: {
      title,
      author,
      year,
    },
  })

  res.json({
    success: true,
    message: 'Book created successfully',
    data: book,
  })
}

export const updateBook = async (req, res) => {
  const id = parseInt(req.params.id)

  const { title, author, year } = req.body

  const book = await prisma.books.findUnique({
    where: {
      id: id,
    },
  })

  if (!book) {
    return res.json({
      success: false,
      message: `Book with ID: ${id} not found`,
    })
  }

  await prisma.books.update({
    where: {
      id: id,
    },
    data: {
      title,
      author,
      year,
    },
  })

  res.json({
    success: true,
    message: 'Book updated successfully',
    data: book,
  })
}

export const deleteBook = async (req, res) => {
  const id = parseInt(req.params.id)

  const book = await prisma.books.findUnique({
    where: {
      id: id,
    },
  })

  if (!book) {
    return res.json({
      success: false,
      message: `Book with ID: ${id} not found`,
    })
  }

      await prisma.books.delete({
    where: {
      id: id,
    },
  })

  res.json({
    success: true,
    message: 'Book deleted successfully',
  })
}