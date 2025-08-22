const postModel = require("../models/post.model")
const generateContent = require("../service/ai.service")


async function createPostController(req, res, next) {
    const file = req.file   
    const base64ImageFile = Buffer.from(file.Buffer).toString('base64')

    const caption = await generateContent(base64ImageFile)

    res.json({
        caption
    })
}

module.exports = {
    createPostController
}