import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
 {
    title: {
        type: String,
        required: true
    },
    createdAt:{
        type: Date,
        default: new Date()
    }, 
    text: {
        type: String,
        required: true,
        unique: true
    },
    tags: {
        type: Array,
        default: []
    },
    viewsCount: {
        type: Number,
        default: 0
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
        imageUrl: String,
        fileUrl: String
    }, 
    {
        timeStamps: true,
    }
)

export default mongoose.model('Book', BookSchema)