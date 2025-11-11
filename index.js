const express = require('express')
const app = express()
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

app.use(cors())
app.use(express.static('public'))
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
});

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,

})

.then(() => console.log('✅ Connecté à MongoDB Atlas'))
.catch((err) => console.error('❌ Erreur de connexion:', err));

app.use(express.urlencoded({ extended: true }))
app.use(express.json())


let Users;

const usersSchema = new mongoose.Schema({
  username:{
    type: String,
    required : true
  }
});


Users = mongoose.model('Users', usersSchema);

async function createAndSaveUser(username){
  const newUser = new Users({ username })
    const newwUser = await newUser.save()
    return newwUser 
}
app.route('/api/users')
  .post(async (req, res) => {
  try{
  const usernamee = req.body.username
  const data = await createAndSaveUser(usernamee)
  
  res.json({
      username: data.username,
      _id: data._id
    })
  }    
  catch (err) {
    res.status(500).json({ error: err.message })
  }
})

   .get(async (req, res) => {
    try{
    const data = await Users.find()
    res.status(200).json(data)   
    }catch(err) {
      res.status(500).json({message : err.message})
    }
   })



const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port)
})
