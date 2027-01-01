
import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import multer from "multer";
import { createPost, getPosts ,getUserPosts, addComment, addCommentReply, getComments , getReplies, likePost} from "../controllers/post.controller.js";
import path from "path";
import fs from "fs";

const router = Router();

// Upload directory
const uploadDir = path.join(process.cwd(), "public", "uploads");

// Create directory if it doesn't exist
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },

    filename: function (req, file, cb) {
        const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1E9);

        cb(null, uniqueSuffix + "-" + file.originalname);
    }
});

// Multer upload middleware
const upload = multer({ storage });

// Create post route
router.post(
    "/",
    authenticate,
    upload.array("files", 10),
    createPost
);

router.get("/",authenticate, getPosts)


router.get("/:userId",authenticate,getUserPosts)

router.post("/comment/:postId",authenticate, addComment)

router.post("/comment/:postId/:commentId",authenticate, addCommentReply)

router.get("/comment/:postId", authenticate , getComments)

router.get("/comment/:postId/:commentId", authenticate, getReplies)

router.post("/like/:postId",authenticate, likePost)

export default router;
