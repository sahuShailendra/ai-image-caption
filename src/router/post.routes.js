const express = require('express')
const router = express.Router()
const multer = require('multer')
const authMiddleware = require('../middleware/auth.middleware')
const { createPostController } = require('../controllers/post.controller')

const upload = multer({Storage: multer.memoryStorage()})

router.post('/', 
    authMiddleware,
    upload.single('image'),
    createPostController
)

module.exports = router;