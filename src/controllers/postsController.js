const postController = {
    // GET
    index: (req, res) => {
        const posts = postModel.getAllPosts()
        res.render('index', { posts })
    }
}

module.export = postController 