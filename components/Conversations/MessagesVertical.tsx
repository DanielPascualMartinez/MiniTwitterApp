import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import { Messages } from '@/types/messages';
import MessagesCard from '@/components/Conversations/MessageCard'


interface Props {
    messages: Messages[];
    className?: string;
    loadNextPage?: () => void;
}

const  MessagesVertical= ({ messages, className, loadNextPage }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [messages])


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
            data={messages}
            keyExtractor={(item, i) => `${item.id}-${i}`}
            renderItem={({ item }) => (
                <MessagesCard message={item} />
            )}
            onScroll={onScroll} 
        />
    </View>
);
}

export default MessagesVertical