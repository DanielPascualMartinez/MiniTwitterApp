import { Post } from '@/types/post';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Avatar from './Avatar';
import PostActionButtons from './PostActionButtons';
import { router } from 'expo-router';

interface Props {
    post: Post;
}

interface User {
    user: User
}


const PostCard = ({ post }: Props) => {

    const handlePress = () => {

        router.push(`/feed/${post.id}`);
    };

    return (
       <Pressable 
            onPress={handlePress}
          
        >
            <View className="flex-row px-4 py-3 border-b border-gray-200 bg-quaternary">
                {/* Avatar a la izquierda */}
                <View className="mr-3">
                    <Avatar
                        userAvatar={post.user?.avatarUrl}
                        userName={post.user?.name || 'Usuario'}
                    />
                </View>

                {/* Contenido a la derecha */}
                <View className="flex-1">
                    {/* Info del usuario */}
                    <View className="flex-row items-center">
                        <Text className="text-lg font-bold text-gray-900">
                            {post.user?.name}
                        </Text>
                        <Text className="ml-1 text-gray-500">
                            @{post.user?.username}
                        </Text>
                    </View>

                    {/* Contenido del post */}
                    {post.content ? (
                        <Text className="mt-1 text-lg text-gray-800">
                            {post.content}
                        </Text>
                    ) : null}

                    {/* Botonera */}
                    <PostActionButtons
                        id={String(post.id)}
                        likes={post.likesCount}
                        retweets={post.retweetsCount}
                        replies={post.repliesCount}
                        bookmarks={post.bookmarksCount}
                    />
                </View>
            </View>
        </Pressable>
    );
}

export default PostCard;