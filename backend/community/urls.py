from django.urls import path

from .views import (
    CommunityPostsView,
    CommentCreateView,
    LikePostView,
)


urlpatterns = [

    # Get posts / Create post
    path(
        "posts/",
        CommunityPostsView.as_view(),
        name="community-posts",
    ),

    # Add comment
    path(
        "posts/<int:post_id>/comments/",
        CommentCreateView.as_view(),
        name="create-comment",
    ),

    # Like / Unlike
    path(
        "posts/<int:post_id>/like/",
        LikePostView.as_view(),
        name="like-post",
    ),

]