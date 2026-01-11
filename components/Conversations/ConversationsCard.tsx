import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Conversations } from '@/types/conversations';
import Avatar from '../post/Avatar';
import { router } from 'expo-router';

interface Props {
  conversations: Conversations; 
  onPress?: () => void;
}



const ConversationsCard = ({ conversations, onPress }: Props) => {
  return (
    <Pressable
      onPress={() => router.push(`/mensajes/${conversations.id}`)}
      className="flex-row px-4 py-3 border-b border-gray-200 bg-quaternary active:bg-gray-100"
    >
      <View className="mr-3">
        <Avatar
          userAvatar={conversations.avatarUrl}
          userName={conversations.name || conversations.username}
        />
      </View>


      <View className="flex-1 justify-center">
        

        <View className="flex-row justify-between items-center mb-1">
          <Text 
            className="font-chirp-bold text-gray-900 text-base shrink"
            numberOfLines={1}
          >
            {conversations.name}
          </Text>

  
          {conversations.createdAt && (
            <Text className="text-xs text-gray-500 ml-2">
              {new Date(conversations.createdAt).toLocaleDateString()}
            </Text>
          )}
        </View>

  
        <Text
          numberOfLines={1}
          className="text-sm text-gray-500 font-chirp-regular"
        >
          {conversations.bio ? conversations.bio : `@${conversations.username}`}
        </Text>
      </View>
    </Pressable>
  );
};

export default ConversationsCard;