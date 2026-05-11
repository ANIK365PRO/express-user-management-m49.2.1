const express = require('express')
const app = express()
const cors = require('cors')
const port = process.env.PORT || 8000

// middleware
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello from users World!')
})

const users = [
    {'id': 1, 'name': 'john Doe', 'email': 'john@doe.com'},
    {'id': 2, 'name': 'john', 'email': 'john@doe.com'},
    {'id': 3, 'name': 'Doe', 'email': 'john@doe.com'},
]

app.get('/users', (req, res) =>{
    res.send(users)
})

// POST method route
app.post('/users', (req, res) => {
    console.log('data in the request 22 : ', req.body);

    const newUser = req.body
    newUser.id = users.length + 1
    users.push(newUser)

  res.send({success: true, data:newUser, message:'users post method is working!'});
})


app.get('/products', (req, res) =>{
    res.send('Products are comming!')
})
app.get('/about', (req, res) =>{
    res.send('About is for user details!')
})
app.get('/profile', (req, res) =>{
    res.send('profile is jumping!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
