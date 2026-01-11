import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import UserCard from '@/components/user/UseCard';
import { User } from '@/types/user';

interface Props {
    users: User[];
    following: User[];
    className?: string;
    loadNextPage?: () => void;
    userId: number;
}

const VerticalUsuario = ({ users, following, className, loadNextPage, userId }: Props) => {

    const isLoading = useRef(false);

    useEffect(() => {
        setTimeout(() => {
            isLoading.current = false;
        }, 500);
    }, [users, following])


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

    const filteredUsers = users.filter(
        user => user.id !== userId && !following.some(f => f.id === user.id)
    );

    

    return (
        <View className={`${className}`}>
            <FlatList
                showsHorizontalScrollIndicator={false}
                nestedScrollEnabled={true}
                data={filteredUsers}
                keyExtractor={(item, i) => `${item.id}-${i}`}
                renderItem={({ item }) => (
                    <UserCard userId={userId} user={item}/>
                )}
                onScroll={onScroll} />
        </View>
    )
}

export default VerticalUsuario