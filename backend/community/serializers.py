from rest_framework import serializers

from .models import Post, Comment


# =====================================================
# COMMENT SERIALIZER
# =====================================================

class CommentSerializer(serializers.ModelSerializer):

    author_name = serializers.CharField(
        source="author.full_name",
        read_only=True
    )

    class Meta:

        model = Comment

        fields = [
            "id",
            "author_name",
            "text",
            "created_at",
        ]


# =====================================================
# POST SERIALIZER
# =====================================================

class PostSerializer(serializers.ModelSerializer):

    author_name = serializers.CharField(
        source="author.full_name",
        read_only=True
    )

    comments = CommentSerializer(
        many=True,
        read_only=True
    )

    likes_count = serializers.SerializerMethodField()

    class Meta:

        model = Post

        fields = [
            "id",
            "author_name",
            "content",
            "category",
            "created_at",
            "comments",
            "likes_count",
        ]

    def get_likes_count(self, obj):

        return obj.likes.count()