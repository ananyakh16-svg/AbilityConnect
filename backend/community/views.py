from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Post, Comment
from .serializers import PostSerializer, CommentSerializer


# =====================================================
# COMMUNITY POSTS
# =====================================================

class CommunityPostsView(APIView):

    permission_classes = [IsAuthenticated]

    # Get all posts
    def get(self, request):

        posts = Post.objects.all().order_by("-created_at")

        serializer = PostSerializer(
            posts,
            many=True
        )

        return Response(serializer.data)


    # Create new post
    def post(self, request):

        content = request.data.get("content")

        if not content or not content.strip():

            return Response(
                {
                    "error": "Content is required"
                },
                status=400
            )

        post = Post.objects.create(

            author=request.user,

            content=content.strip(),

            category=request.data.get(
                "category",
                "general"
            )

        )

        serializer = PostSerializer(post)

        return Response(
            serializer.data,
            status=201
        )


# =====================================================
# COMMENTS
# =====================================================

class CommentCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, post_id):

        text = request.data.get("text")

        if not text or not text.strip():

            return Response(
                {
                    "error": "Comment is required"
                },
                status=400
            )

        try:

            post = Post.objects.get(
                id=post_id
            )

        except Post.DoesNotExist:

            return Response(
                {
                    "error": "Post not found"
                },
                status=404
            )

        comment = Comment.objects.create(

            post=post,

            author=request.user,

            text=text.strip()

        )

        serializer = CommentSerializer(comment)

        return Response(
            serializer.data,
            status=201
        )


# =====================================================
# LIKE / UNLIKE
# =====================================================

class LikePostView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, post_id):

        try:

            post = Post.objects.get(
                id=post_id
            )

        except Post.DoesNotExist:

            return Response(
                {
                    "error": "Post not found"
                },
                status=404
            )


        if post.likes.filter(
            id=request.user.id
        ).exists():

            post.likes.remove(
                request.user
            )

            return Response({
                "message": "Like removed"
            })


        post.likes.add(
            request.user
        )

        return Response({
            "message": "Post liked"
        })