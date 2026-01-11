import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBookmarkedPosts } from '@/components/Bookmark/useBookmarkedPosts';
import PostVertical from '@/core/actions/posts/VerticalPost'; 

const GuardadosScreen = () => {

    const Id = 3; 

    const { bookmarksQuery } = useBookmarkedPosts(Id);

    if (bookmarksQuery.isLoading) {
        return (
            <SafeAreaView className='flex-1 justify-center items-center bg-quaternary'>
                <ActivityIndicator color='#1DA1F2' size={30} />
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView className="flex-1 bg-quaternary" edges={['top']}>
            <View className="px-4 py-2 border-b border-gray-200">
                <Text className="font-chirp-bold text-xl">Guardados</Text>
            </View>

            <PostVertical 
                posts={bookmarksQuery.data?.pages.flat() ?? []} 
                loadNextPage={bookmarksQuery.fetchNextPage}
            />
        </SafeAreaView>
    )
}

export default GuardadosScreen;