import express from 'express';
import * as commentController from '../controllers/comments.js';
const router = express.Router();

<<<<<<< Updated upstream
=======
// router.get('/:id', commentController.getCommentById); 

>>>>>>> Stashed changes
router.put('/:id', commentController.updateComment);

router.delete('/:id', commentController.deleteComment);

router.get('/', commentController.getCommentsByPostId);

router.post('/', commentController.createComment);

export default router;