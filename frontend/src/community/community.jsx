import { useEffect, useState } from "react";
import api from "../api/api";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

import CreatePost from "./CreatePost";
import PostCard from "./PostCard";

import "./Community.css";


function Community() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);


    const fetchPosts = async () => {

        try {

            const response = await api.get("/community/posts/");

            setPosts(response.data);

        } catch (error) {

            console.error(
                "Error fetching community posts:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchPosts();

    }, []);


    return (

        <div className="dashboard">

            {/* Sidebar */}

            <Sidebar />


            {/* Main Content */}

            <div className="main-content">

                <Topbar />


                <div className="community-page">


                    {/* Header */}

                    <div className="community-header">

                        <h1>
                            AbilityConnect Community
                        </h1>

                        <p>
                            Share, support and connect with others
                        </p>

                    </div>


                    {/* Create Post */}

                    <CreatePost
                        refreshPosts={fetchPosts}
                    />


                    {/* Posts */}

                    <div className="posts-container">

                        {loading ? (

                            <div className="community-loading">
                                Loading community posts...
                            </div>

                        ) : posts.length > 0 ? (

                            posts.map((post) => (

                                <PostCard
                                    key={post.id}
                                    post={post}
                                    refreshPosts={fetchPosts}
                                />

                            ))

                        ) : (

                            <div className="no-posts">

                                <h3>
                                    No posts yet
                                </h3>

                                <p>
                                    Be the first to share something with the community.
                                </p>

                            </div>

                        )}

                    </div>


                </div>

            </div>

        </div>

    );

}


export default Community;