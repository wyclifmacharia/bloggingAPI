const { where } = require('sequelize');
const models = require('../models');
const { response } = require('express');
const Validator = require('fastest-validator');
const { Types } = require('mysql2');


function save(req,res){ 
    const post ={
        title: req.body.title,
        content: req.body.content,
        imageUrl: req.body.image_url,
        categoryId:req.body.category_id,
        userId:1

    }
    const schema = {
        title:{type:"string",optional:false,max:"100"},
        content:{type:"string",optional:false,max:"500"},
        categoryId:{type:"number",optional:false}
    }

    const v = new  Validator();
    const ValidationResponse = v.validate(post,schema);
    if(ValidationResponse!==true){
        return res.status(400).json({
            message:"Validation failed",
            error:ValidationResponse
        });
    }


    models.post.create(post).then(result =>{
        res.status(201).json({
            message: "post created successfully",
            post:result


        });
        
    }).catch(error =>{
        res.status(500).json({
            message:"Something went wrong ",
            error:error


        });
    });
}

function show(req,res){
    const id = req.params.id;
    models.post.findByPk(id).then(result =>{
        
        if(result){
            res.status(200).json(result);  

         }else{
            res.status(404).json({ 
                message:"Post not found!"
        
            });
        }

     }).catch(error =>{
     res.status(500).json({ 
        message:"Something went wrong"

    });
});
 }

 function index(req,res){
    models.post.findAll().then(result =>{
        res.status(200).json(result)

    }).catch(error =>{
        res.status(500).json({
          message:"Something went wrong!"

        });
    });
 }

 function update (req,res){
    const id = req.params.id;
    const updatedpost ={
        title: req.body.title,
        content: req.body.content,
        imageUrl: req.body.image_url,
        categoryId:req.body.category_id
    }
    const schema = {
        title:{type:"string",optional:false,max:"100"},
        content:{type:"string",optional:false,max:"500"},
        categoryId:{type:"number",optional:false}
    }

    const v = new  Validator();
    const ValidationResponse = v.validate(updatedpost,schema);
    if(ValidationResponse!==true){
        return res.status(400).json({
            message:"Validation failed",
            error:ValidationResponse
        });
    }


    const userId =1;

    models.post.update(updatedpost,{where:{id:id, userId:userId}}).then(result =>{
        res.status(200).json({message:"Post updated successfully",
            post: updatedpost
        });


    }).catch(error =>{
        res.status(500).json({
            message:"Something went wrong",
            error: result
            
        });


    });
 }
 function destroy (req ,res){
    const id = req.params.id;
    const userId = 1;

    models.post.destroy({where:{id:id, userId:userId}}).then(result =>{
        res.status(200).json({
            message:"Post successfully deleted"

    });
    }).catch(error =>{
        res.status(200).json({
            message:"Something went wrong",
            error:error

        });   
    });
 }


module.exports = {
save:save,
show:show,
index:index,
update:update,
destroy:destroy

}