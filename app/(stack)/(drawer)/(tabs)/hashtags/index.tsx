import HashtagVertical from '@/components/hashtag/HashtagVertical'
import { useHashtag } from '@/hooks/useHashtag'

import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const HashtagScreen = () => {
    const { hashtagsQuery } = useHashtag()

    if (hashtagsQuery.isLoading || !hashtagsQuery.data) {
        return (<SafeAreaView className='justify-center items-center flex-1'>
            <ActivityIndicator color='purple' size={40} />
        </SafeAreaView>)
    }

    return (
        <HashtagVertical hashtags={hashtagsQuery.data.pages.flat()}  loadNextPage={hashtagsQuery.fetchNextPage}/>
    )
}

export default HashtagScreen