import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import { Conversations } from '@/types/conversations';
import ConversationsCard from './ConversationsCard';


interface Props {
    conversations: Conversations[];
    className?: string;
    loadNextPage?: () => void;
}

const  ConversationsVertical= ({ conversations, className, loadNextPage }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [conversations])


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
            data={conversations}
            keyExtractor={(item, i) => `${item.id}-${i}`}
            renderItem={({ item }) => (
                <ConversationsCard conversations= {item}/>
            )}
            onScroll={onScroll} 
        />
    </View>
);
}

export default ConversationsVertical