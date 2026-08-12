import { useState } from "react";
import api from "../api/api";

import "./PostCard.css";


function PostCard({ post, refreshPosts }) {

    const [comment, setComment] = useState("");
    const [commentLoading, setCommentLoading] = useState(false);


    // ============================
    // LIKE / UNLIKE
    // ============================

    const likePost = async () => {

        try {

            await api.post(
                `community/posts/${post.id}/like/`
            );

            await refreshPosts();

        } catch (error) {

            console.error(
                "Error liking post:",
                error
            );

        }

    };


    // ============================
    // ADD COMMENT
    // ============================

    const addComment = async (e) => {

        e.preventDefault();

        if (!comment.trim()) {
            return;
        }

        try {

            setCommentLoading(true);

            await api.post(
                `community/posts/${post.id}/comments/`,
                {
                    text: comment.trim()
                }
            );

            // Clear input
            setComment("");

            // Reload posts
            await refreshPosts();

        } catch (error) {

            console.error(
                "Error adding comment:",
                error
            );

        } finally {

            setCommentLoading(false);

        }

    };


    const firstLetter =
        post.author_name
            ? post.author_name
                .charAt(0)
                .toUpperCase()
            : "U";


    return (

        <div className="post-card">


            {/* =========================
                POST HEADER
            ========================== */}

            <div className="post-header">

                <div className="post-author">

                    <div className="post-author-avatar">

                        {firstLetter}

                    </div>

                    <div>

                        <div className="post-author-name">

                            {post.author_name}

                        </div>

                        <div className="post-date">

                            {post.created_at
                                ? new Date(
                                    post.created_at
                                ).toLocaleDateString()
                                : ""}

                        </div>

                    </div>

                </div>

            </div>


            {/* =========================
                CATEGORY
            ========================== */}

            <div className="post-category">

                {post.category === "general"
                    ? "General"
                    : post.category === "therapy"
                    ? "Therapy"
                    : post.category === "accessibility"
                    ? "Accessibility"
                    : post.category === "success"
                    ? "Success Stories"
                    : post.category}

            </div>


            {/* =========================
                POST CONTENT
            ========================== */}

            <div className="post-content">

                {post.content}

            </div>


            {/* =========================
                LIKE
            ========================== */}

            <div className="post-actions">

                <button
                    className="like-button"
                    onClick={likePost}
                >

                    ❤️ {post.likes_count || 0}

                </button>

            </div>


            {/* =========================
                COMMENTS
            ========================== */}

            <div className="comments-section">


                <div className="comments-title">

                    Comments
                    {" "}
                    ({post.comments?.length || 0})

                </div>


                {/* Existing comments */}

                {post.comments &&
                post.comments.length > 0 ? (

                    post.comments.map(
                        (item) => (

                            <div
                                className="comment"
                                key={item.id}
                            >

                                <span className="comment-author">

                                    {item.author_name}

                                </span>

                                <span className="comment-text">

                                    {item.text}

                                </span>

                            </div>

                        )
                    )

                ) : (

                    <p className="no-comments">

                        No comments yet. Be the first to comment!

                    </p>

                )}


                {/* =========================
                    ADD COMMENT FORM
                ========================== */}

                <form
                    className="comment-form"
                    onSubmit={addComment}
                >

                    <input
                        type="text"
                        value={comment}
                        onChange={(e) =>
                            setComment(e.target.value)
                        }
                        placeholder="Write a comment..."
                        disabled={commentLoading}
                    />


                    <button
                        type="submit"
                        disabled={
                            commentLoading ||
                            !comment.trim()
                        }
                    >

                        {commentLoading
                            ? "Posting..."
                            : "Comment"}

                    </button>

                </form>


            </div>


        </div>

    );

}


export default PostCard;