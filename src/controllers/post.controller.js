
import Post from '../models/post.model.js'

import Comment from '../models/comment.model.js';

import Like from '../models/like.model.js';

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

export const getPosts = async (req,res)=>{
    const user = req.user;
    const posts = await Post.find({user: user.id})

    res.status(200).json({
        message : "Posts fetched successfully",
        data: {
            posts
        }
    })

}

export const getUserPosts = async (req,res)=>{
    const userId =  req.params.userId;
    const posts = await Post.find({user:userId}).populate("user","_id username")

    res.status(200).json({
        message: "Posts fetched Successfully",
        data: {
            posts
        }
    })
}


export const addComment = async (req,res)=>{
    const {content} = req.body;
    const user = req.user;
    const postId = req.params.postId;

    const post  = await Post.findById(postId);
    if(!post){
        return res.status(404).json({
            message:"Post not found"
        })
    }

    const comment =  await Comment.create({
        user: user.id,
        post: postId,
        content: content
    })

    res.status(201).json({
        message: "Comment Added Successfully",
        data:{
            comment
        }
    })
}

export const addCommentReply = async (req,res)=>{
    const {content} = req.body;
    const user = req.user;
    const postId = req.params.postId;
    const parentCommentId = req.params.commentId;

    const post = await Post.findById(postId);

    if(!post){
        return res.status(404).josn({
            message: "Post not found"
        })
    }

    const parentComment = await Comment.findOne({
        _id: parentCommentId,
        post: postId
    })

    if(!parentComment){
        return res.status(404).json({
            message: "Parent Comment not Found"
        })
    }

    const comment = await Comment.create({
        user: user.id,
        post: postId,
        content: content,
        parentComment: parentCommentId
    })

    res.status(201).json({
        message: 'Reply added Successfully',
        data:{
            comment
        }
    })
}

export const getComments = async (req,res)=>{
    const postId = req.params.postId;
    const post =  await Post.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "Post not found"
        })
    }

    const comments= await Comment.find({
        post:postId,
        parentComment: null
    })

    res.status(200).json({
        message: "Comments fetched successfully",
        data:{
            comments
        }
    })
}

export const getReplies = async (req,res)=>{
    const postId = req.params.postId;
    const parentCommentId= req.params.commentId;

    const post = await Post.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "Post not found"
        })
    }

    const parentComment = await Comment.findOne({
        _id: parentCommentId,
        post: postId
    })

    if(!parentComment){
        return res.status(404).json({
            message: "Parent comment not found"
        })
    }

    const replies =  await Comment.find({
        post: postId,
        parentComment: parentCommentId
    })

    res.status(200).json({
        message:"Replies Fetched Successfully",
        data:{
            replies
        }
    })
}

export const likePost = async (req,res)=>{
    const user= req.user;
    const postId = req.params.postId;
    const post = await Post.findById(postId);

    if(!post){
        return res.status(404).json({
            message: "Post not found"
        })
    }

    const isAlreadyLiked= await Like.findOne({
        user: user.id,
        post: postId
    })

    if(isAlreadyLiked){
        await Like.findByIdAndDelete(isAlreadyLiked._id)
        return res.status(200).json({
            message: "Post unliked successfully",
            data:{
                isLiked: false,
                likedId:isAlreadyLiked._id
            }
        })
    }

    const like = await Like.create({
        user: user.id,
        post: postId
    })
    
    res.status(201).json({
        message:"Post Liked successfully",
        data:{
            isLiked: true,
            likedId: like._id
        }
    })
}