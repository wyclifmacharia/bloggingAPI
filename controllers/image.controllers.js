
function upload(req ,file){
    if (req.file.filename ){
        res.status(201).json({
            message:"image uploaded successfully ",
            url:req.file.filename

        });
    }else{
        res.status(500).json({
            message:"Something went wrong  "
            
        })
    }
}
module.exports ={
upload:upload
 
}