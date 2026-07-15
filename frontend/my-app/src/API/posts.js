import { api } from "./api";

export const getPosts = (userId = null) => {
    const url = userId ? `/posts?userId=${userId}` : "/posts";
    return api.get(url);
};

export const addPost = (data) =>
  api.post("/posts", {
    userId: data.userId,
    title: data.title,
    body: data.body,
  });

export const updatePost = (id, data) =>
  api.put(`/posts/${id}`, {
    title: data.title,
    body: data.body,
  });

export const deletePost = (id) =>
  api.delete(`/posts/${id}`);

export const getCommentsByPost = (postId) =>
  api.get(`/comments?postId=${postId}`);

<<<<<<< Updated upstream
=======
// export const getCommentById = (commentId) =>
//   api.get(`/comments/${commentId}`);


>>>>>>> Stashed changes

export const addComment = (commentData) =>
  api.post("/comments", {
    postId: commentData.postId,
    userId: commentData.userId, 
    name: commentData.name,
    email: commentData.email,
    body: commentData.body
  });

<<<<<<< Updated upstream
=======
// שינוי ל-PUT
// export const updateComment = (id, data) =>
//   console.log(`[Frontend] Sending PUT to /comments/${id}, data:`, data);
//   api.put(`/comments/${id}`, { 
//     body: data.body 
//   });
// קובץ API/posts.js
// export const updateComment = async (commentId, data) => {
//     console.log(`[Frontend] מתחיל עדכון לתגובה מספר: ${commentId}`);
//     console.log(`[Frontend] הנתונים שנשלחים:`, data);
    
//     try {
//         // וודאי שהפרמטר הראשון הוא commentId
//         const response = await api.put(`/comments/${commentId}`, { 
//             body: data.body 
//         });
        
//         console.log(`[Frontend] תגובה מהשרת:`, response);
//         return response;
//     } catch (error) {
//         console.error(`[Frontend] שגיאה בשליחת העדכון:`, error);
//         throw error;
//     }
// };


// בקובץ ה-API של התגובות
// במקום לקבל אובייקט, נשלח ישר את הטקסט
>>>>>>> Stashed changes
export const updateComment = (id, textContent) =>
  api.put(`/comments/${id}`, { body: textContent });
export const deleteComment = (id) =>
  api.delete(`/comments/${id}`);