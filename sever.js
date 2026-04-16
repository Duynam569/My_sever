const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()

app.use(cors())
app.use(express.json())

// Railway sẽ cấp PORT động
const PORT = process.env.PORT || 8080

app.post('/data', (req, res) => {
  const data = req.body
  fs.appendFileSync('data.txt', JSON.stringify(data) + '\n')
  console.log('Nhận:', data)
  res.send('OK')
})

app.get('/data', (req, res) => {
  const content = fs.existsSync('data.txt')
    ? fs.readFileSync('data.txt', 'utf8')
    : ''
  res.send(`<pre>${content}</pre>`)
})

app.get('/', (req, res) => {
  res.send('Server OK')
})

app.listen(PORT, () => {
  console.log('Server chạy cổng', PORT)
})