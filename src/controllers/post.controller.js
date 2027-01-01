
import Post from '../models/post.model.js'

export const createPost = async (req, res) => {
    const user = req.user;
    const caption = req.body.caption;
    const files = req.files;

    const media = files.map(file => {
        return {
            url: `/uploads/${file.filename}`,
            mediaType: file.mimetype.startsWith('image/')
                ? 'image'
                : 'video'
        }
    });

    const post = await Post.create({
        user: user.id,
        caption,
        media
    });

    res.status(201).json({
        message: "Post Created Successfully",
        data: {
            post
        }
    });
};
