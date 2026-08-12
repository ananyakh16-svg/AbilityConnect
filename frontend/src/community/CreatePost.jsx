import { useState } from "react";
import api from "../api/api";
import "./CreatePost.css";

function CreatePost({ refreshPosts }) {

    const [content, setContent] = useState("");
    const [category, setCategory] = useState("general");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (!content.trim()) {
            setError("Please write something before posting.");
            return;
        }

        try {

            setLoading(true);

            await api.post(
                "community/posts/",
                {
                    content: content.trim(),
                    category: category,
                }
            );

            // Clear form
            setContent("");
            setCategory("general");

            // Refresh community posts
            if (refreshPosts) {
                await refreshPosts();
            }

        } catch (error) {

            console.error(
                "Error creating post:",
                error
            );

            if (error.response?.data?.error) {
                setError(error.response.data.error);
            } else {
                setError(
                    "Unable to create post. Please try again."
                );
            }

        } finally {

            setLoading(false);

        }
    };


    return (

        <div className="create-post">

            <h2>
                Share with the Community
            </h2>

            <form onSubmit={handleSubmit}>

                <textarea
                    value={content}
                    onChange={(e) =>
                        setContent(e.target.value)
                    }
                    placeholder="Share something with the AbilityConnect community..."
                    rows="5"
                    disabled={loading}
                />


                <div className="create-post-bottom">

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        disabled={loading}
                    >

                        <option value="general">
                            General
                        </option>

                        <option value="therapy">
                            Therapy
                        </option>

                        <option value="accessibility">
                            Accessibility
                        </option>

                        <option value="success">
                            Success Stories
                        </option>

                    </select>


                    <button
                        type="submit"
                        disabled={
                            loading ||
                            !content.trim()
                        }
                    >

                        {loading
                            ? "Posting..."
                            : "Create Post"}

                    </button>

                </div>


                {error && (

                    <p className="create-post-error">
                        {error}
                    </p>

                )}

            </form>

        </div>

    );
}

export default CreatePost;