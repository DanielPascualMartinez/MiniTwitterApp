import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import PostCard from '@/components/post/PostCard';
import { Post } from '@/types/post';

interface Props {
    posts: Post[];
    className?: string;
    loadNextPage?: () => void;
}

const VerticalPost = ({ posts, className, loadNextPage }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [posts])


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
            data={posts}
            keyExtractor={(item, i) => `${item.id}-${i}`}
            renderItem={({ item }) => (
                <PostCard post={item}/>
            )}
            onScroll={onScroll} 
        />
    </View>
);
}

export default VerticalPost