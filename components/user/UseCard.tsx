import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import Avatar from '../post/Avatar';
import { User } from '@/types/user';
import BotonSeguir from '../BotonSeguir';

interface Props {
    user: User;
    userId: number;
}

const UserCard = ({ user, userId }: Props) => {

    return (
        <View className="flex-row px-4 py-3 border-b border-gray-200 bg-quaternary">

            <View className="mr-3">
                <Avatar userAvatar={user.avatarUrl} userName={user.username} />
            </View>


            <View className="flex-1">
                <View className='flex-row justify-between'>
                    <Text className="text-lg font-chirp-bold font-semibold text-gray-900">
                        {user.username}
                    </Text>
                    <BotonSeguir id={user.id} userId={userId}/>
                </View>



                <Text className="mt-1 text-lg font-chirp-regular text-gray-800">
                    {user.bio}
                </Text>

            </View>
        </View>
    )
}

export default UserCard