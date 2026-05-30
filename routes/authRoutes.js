const authMiddleware = require('../middleware/authMiddleware');

const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt =require('jsonwebtoken');

//signup
router.post('/signup',async(req,res)=>{
  try{
    const {
      name,email,password
    } = req.body;

    const existingUser =await User.findOne({email});
    if(existingUser){
  return res.status(400).json({
    message:'User already exists'
  });
}
const hashedPassword =await bcrypt.hash(password,10);
const user =new User({name,email,password:hashedPassword,});
await user.save();
const token =jwt.sign(
{
  id: user._id
},
'secretkey',
{
  expiresIn: '7d'
});
res.status(201).json({
  message:'Signup successful',
  token,
   user: {
    id: user._id,
    name: user.name,
    email: user.email,
  }
});
  }
  catch(error){
    res.status(500).json({
    message:
    'Server error'
  });
 
  }

}
);


// login
router.post('/login',async(req,res)=>{
  try{
    const {
  email,
  password
} = req.body;

const user = await User.findOne({
  email
});
if(!user){
  return res.status(400).json({
    message:'Invalid email'
  });
}
const isMatch =await bcrypt.compare(
password,user.password
);
if(!isMatch){

  return res.status(400).json({
    message:'Invalid password'
  });
}
const token =jwt.sign(
{
  id: user._id
},
'secretkey',
{
  expiresIn: '7d'
});
res.status(200).json({
  message:'Login successful',
  token,

  user:{
    id: user._id,
    name: user.name,
    email: user.email,
  }

});
}catch(error){
  res.status(500).json({
    message:'Server error'
  });

  }
});

//protected route

router.get('/profile', authMiddleware, async (req, res) => {

  try {

    const user = await User.findById(req.user.id)
      .select('-password');

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: 'Server error',
    });

  }

});



 module.exports = router;