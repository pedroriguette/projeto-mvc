const postModel = require('../models/postModel')

const postController = {
    // GET
    index: (req, res) => {
        const posts = postModel.getAllPosts()
        res.render('index', { posts })
    }
}

module.exports = postController 