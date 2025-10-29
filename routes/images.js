const imageController = require('../controllers/image.controllers');
const express = require('express');
const imageUploader = require('../helpers/image-uploder');
const router = express.Router();
const checkAuth = require('../middleware/check-auth')

router.post('/upload',checkAuth.checkAuth,imageUploader.upload.single('image'),imageController.upload);
 module.exports = router;