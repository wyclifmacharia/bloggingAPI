const express = require('express');
const postsController = require('../controllers/post.controller');
const router = express.Router();
const checkAuthmiddleware = require('../middleware/check-auth');


router.post("/",checkAuthmiddleware.checkAuth,postsController.save);
router.get("/:id",postsController.show);
router.get("/",postsController.index);
router.patch("/:id",checkAuthmiddleware.checkAuth,postsController.update);
router.delete("/:id",checkAuthmiddleware.checkAuth,postsController.destroy);



module.exports = router; 