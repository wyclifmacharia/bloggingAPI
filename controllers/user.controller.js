const models = require('../models');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');

 /**
     * TODO add data validation on the signup and login functions 
    
     */

 function signUp (req,res){
    models.user.findOne({where:{email:req.body.email}}).then(result =>{
        if(result){
            res.status(409).json({
                message:"Email alredy exists!",
            });
        }else{
            bcryptjs.genSalt(10,function(err,salt){
                bcryptjs.hash(req.body.password,salt,function(err,hash){
                    const User ={
                        name:req.body.name,
                        email:req.body.email,
                        password:hash
                    }
                    models.user.create(User).then( results =>{
                        res.status(201).json({
                            message:"Registration sucessfull",
                
                        });
                
                    }).catch(erro =>{
                        res.status(500).json({
                            message:"Something went wrong",
                
                        });
                    });
                });
            });
        }
    
    }).catch(erro =>{
        res.status(500).json({
            message:"Something went wrong",
        });
    })

 }
 //login fuctionality to check if user already exist and allow in if user already exist

 function login(req,res){
    models.user.findOne({where:{email: req.body.email}}).then(user => {
        if(user===null){
            res.status(401).json({
                message:"Invalid credentials!",
            });
        }else{
            bcryptjs.compare(req.body.password, user.password, function(err, result){
                if(result){
                    const token = jwt.sign({
                        email:user.email,
                        userdId: user.id
                
                    },process.env.JWT_KEY, function (err, token){
                        res.status(200).json({
                            message:"Authentication successful!",
                            token:token


                        });

                    });
                }else{

                    res.status(401).json({
                        message:"Invalid credentials",
                    })
                }


            });

        }

    }).catch(erro =>{
        res.status(500).json({
            message:"Something went wrong !",


    });
});

 }

 module.exports={
signUp:signUp,
login:login

 }