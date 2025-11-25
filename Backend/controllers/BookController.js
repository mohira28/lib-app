import BookModel from '../models/Book.js'

export const getLastTags = async (req, res) => {
    try {
        const posts = await BookModel.find().limit(5).exec()
        const tags = posts.reverse().map(obj => obj.tags).flat().slice(0, 5)
        res.json(tags)
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Не удалось получить статьи'
        })
    }
}

export const getAll = async (req, res) => {
    try {
        const posts = await BookModel.find().populate('user').exec()
        res.json(posts.reverse())
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Не удалось получить статьи'
        })
    }
}

export const getOne = async (req, res) => {
    try {
        const postId = req.params.id
        BookModel.findOneAndUpdate({
            _id: postId
        }, {
            $inc: { viewsCount: 1 }
        },{
            returnDocument: 'after'
        },
        (err, doc) => {
            if(err){
                console.log(err);
                return res.status(500).json({
                    message: 'Не удалось вернуть статью'
                })
            }
            if(!doc){
                return res.status(404).json({
                    message: 'Статья не найдена'
                })
            }

            res.json(doc)
        }).populate('user')
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Не удалось получить статью'
        })
    }
}

export const remove = async (req, res) => {
    try {
        const postId = req.params.id

        BookModel.findOneAndDelete({
            _id: postId
        }, (err, doc) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: 'Не удалось удалить статью'
                })
            }
            if(!doc){
                return res.status(404).json({
                    message: 'Статья не найдена'
                })
            }

            res.json({
                success: true
            })
        })
       
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Не удалось получить статьи'
        })
    }
}

export const create = async (req, res) => {
     try {
        console.log(req.body);
        
        const doc = new BookModel({
            title: req.body.title,
            text: req.body.text,
            imageUrl: req.body.imageUrl,
            fileUrl: req.body.fileUrl,
            tags: req.body.tags.split(','),
            user: req.userId,
        })

        const post = await doc.save()

        res.json(post)
     } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Не удалось создать статью'
        })
     }
}

export const update = async (req, res) => {
    console.log('Mohira: ', req);
    try {
        const postId = req.params.id

        const doc = await BookModel.updateOne(
            {
            _id: postId
            }, 
            {
                title: req.body.title,
                text: req.body.text,
                imageUrl: req.body.imageUrl,
                tags: req.body.tags.split(','),
                user: req.userId
            })

        res.json({
            success: true,
            _id: postId
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Не удалось обновить статью'
        })
    }
}