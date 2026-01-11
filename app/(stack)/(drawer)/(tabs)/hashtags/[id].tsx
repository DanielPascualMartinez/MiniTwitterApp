import VerticalPost from '@/core/actions/posts/VerticalPost';
import { useHashtagId } from '@/hooks/useHashtagId';
import { useLocalSearchParams } from 'expo-router';
import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'

const PostHashtagContentScreen = () => {
    const { id } = useLocalSearchParams();

    const { hashtagsQuery } = useHashtagId(+id);

    if (hashtagsQuery.isLoading || !hashtagsQuery.data) {
        return (
            <View className='flex flex-1 justify-center items-center'>
                <Text className='mb-4'>Espere por favor</Text>
                <ActivityIndicator color='purple' size={30} />
            </View>
        )
    }

    return (
        <VerticalPost posts={hashtagsQuery.data.pages.flat()}  loadNextPage={hashtagsQuery.fetchNextPage}/>
    )
}

export default PostHashtagContentScreen