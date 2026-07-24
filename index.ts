import express from 'express'
import swaggerUi from 'swagger-ui-express'
import swaggerJsdoc from 'swagger-jsdoc'
import router from './routes/index.routes.js'

const app = express()
const port = 3000

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Primdev API Documentation',
      version: '1.0.0',
      description: 'API documentation for our Node.js + TypeScript project',
    },
    servers: [
      {
        url: `http://localhost:${port}`,
      },
    ],
  },
  apis: ['./routes/*.ts', './controllers/*.ts', './routes/*.js', './controllers/*.js'],

}

const swaggerSpec = swaggerJsdoc(swaggerOptions)

app.use(express.json())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))


// Add this: Serve the raw JSON specification for Postman/other tools
app.get('/api-docs-json', (req, res) => {
  res.json(swaggerSpec)
})

app.use(router)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
