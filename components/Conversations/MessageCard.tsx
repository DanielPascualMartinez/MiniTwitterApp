import { Post } from '@/types/post';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Messages } from '@/types/messages';

interface Props {
    message: Messages;
}

const MessageCard = ({ message }: Props) => {
    const userId = "3";

    if (message.receiver.split("/")[3] != userId) {
        return (
            <View className="w-9/12 px-4 py-3 border-b border-gray-200 bg-quaternary self-start rounded-3xl">
                <Text className="text-lg font-chirp-bold font-semibold text-gray-900">
                    {message.content}
                </Text>
            </View>
        )
    }

    return (
        <View className="w-9/12 px-4 py-3 border-b border-gray-200 bg-primary self-end rounded-3xl">
            <Text className="text-lg font-chirp-bold font-semibold text-gray-900">
                {message.content}
            </Text>
        </View>
    )
}

export default MessageCard