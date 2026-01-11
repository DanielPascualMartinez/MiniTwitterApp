import { useLike } from '@/hooks/pressable/useLike'
import { useRetweet } from '@/hooks/pressable/useRetweet'
import { useReply } from '@/hooks/pressable/useReply'
import { useBookmark } from '@/hooks/pressable/useBookmark'
import { Ionicons } from '@expo/vector-icons'
import React, { useEffect } from 'react'
import { Pressable, PressableProps, Text, View } from 'react-native'

interface Props {
    likes: number
    retweets: number
    replies: number
    bookmarks: number
    id: string
}

interface ActionButtonProps extends PressableProps {
    iconName: React.ComponentProps<typeof Ionicons>['name']
    value: number
}

const ActionButton = ({ iconName, value, ...pressableProps }: ActionButtonProps) => {    
    return (
        <Pressable
            className="flex-row items-center gap-1 px-2 py-1 rounded-full active:opacity-70"
            {...pressableProps}
        >
            <Ionicons name={iconName} size={18} />
            <Text className="text-xs text-gray-600">{value}</Text>
        </Pressable>
    )
}

const PostActionButtons = ({ likes, retweets, replies, bookmarks, id }: Props) => {
    const { nLikes, liked, setLikesCount, toggleLike, setPostLikeId, setUserLikeId } = useLike()
    const { nRetweets, retweeted, setRetweetsCount, toggleRetweet, setPostRetweetId, setUserRetweetId } = useRetweet()
    const { nReplies, replied, setRepliesCount, toggleReply, setPostReplyId } = useReply()
    const { nBookmarks, bookmarked, setBookmarksCount, toggleBookmark, setPostBookmarkId, setUserBookmarkId } = useBookmark()

    const userId = 3;

    useEffect(() => {
        setPostLikeId(id)
        setUserLikeId(userId)
        setPostReplyId(id)
        setPostRetweetId(id)
        setUserRetweetId(userId)
        setPostBookmarkId(id)
        setUserBookmarkId(userId)
    }, [id])

    useEffect(() => setLikesCount(likes), [likes])
    useEffect(() => setRetweetsCount(retweets), [retweets])
    useEffect(() => setRepliesCount(replies), [replies])
    useEffect(() => setBookmarksCount(bookmarks), [bookmarks])

    return (
        <View className="mt-3 font-lg flex-row justify-between pr-8">
            <ActionButton
                iconName={liked ? 'heart' : 'heart-outline'}
                value={nLikes}
                onPress={toggleLike}
            />

            <ActionButton
                iconName={retweeted ? 'repeat' : 'repeat-outline'}
                value={nRetweets}
                onPress={toggleRetweet}
            />

            <ActionButton
                iconName={replied ? 'chatbubble' : 'chatbubble-outline'}
                value={nReplies}
                onPress={toggleReply}
            />

            <ActionButton
                iconName={bookmarked ? 'bookmark' : 'bookmark-outline'}
                value={nBookmarks}
                onPress={toggleBookmark}
            />
        </View>
    )
}

export default PostActionButtons