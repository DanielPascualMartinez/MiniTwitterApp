import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import { Hashtag } from '@/types/hashtag';
import HashCard from './HashtagCard';


interface Props {
    hashtags: Hashtag[];
    className?: string;
    loadNextPage?: () => void;
}

const  HorizontalHashtag= ({ hashtags, className, loadNextPage }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [hashtags])


    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (isLoading.current) return;

        const {
            contentOffset,
            layoutMeasurement,
            contentSize } = event.nativeEvent;

        const isEndReached = contentOffset.y + layoutMeasurement.height + 600 >= contentSize.height;

        if (!isEndReached) return;

        isLoading.current = true;

        loadNextPage && loadNextPage();
    };

    return (
    <View className={className}>
        <FlatList
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled={true}
            data={hashtags}
            keyExtractor={(item, i) => `${item.id}-${i}`}
            renderItem={({ item }) => (
                <HashCard Hashtag={item} />
            )}
            onScroll={onScroll} 
        />
    </View>
);
}

export default HorizontalHashtag