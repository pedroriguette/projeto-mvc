// Arquivo para leitura e persistencia de dados

let posts = []

const postModel = {
    getAllPosts() {
        return posts
    },

    getPostId(id) {
        return posts.find(post => post.id == id)
    },

    createPost(title, content) {
        const post = {
            id: Date.now().toString(),
            title: title,
            content: content,
            createdAt: new Date(),
            updatedAt: new Date()
        }
        return post
    },

    savePost(post) {
        posts.push(post)
    },

    uptadePost(id, updatedPost) {
        const index = posts.findIndex(post => post.id === id)
        posts[index] = { ...posts[index], ...updatedPost, updateAt: new Date() }
    },

    deletePost(id) {
        posts = posts.filter(post => post.id !== id)
    }
}

module.exports = postModel