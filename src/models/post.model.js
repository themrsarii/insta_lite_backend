import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true,'User is Required']
    },
    media: [{
        url: {
            type: String,
            required :[ true,'Media URL is Required']
        },
        mediaType:{
            type: String,
            enum: ['image','video'],
            required: [true,'Media type is Required']
        }
    }],
    caption: {
        type: String,
        trim: true,
        maxLength: [2200,'Captions cannot exceed 2200 characters']
    }
})

const postModel = mongoose.model('posts',postSchema);

export default postModel;