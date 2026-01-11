import React from 'react';
import { Text, View } from 'react-native';
import { User } from '@/types/user';
import Avatar from '../post/Avatar'; // Asegúrate de que la ruta sea correcta

interface Props {
    profile: User;

}

const ProfileCard = ({ profile }: Props) => {
    return (
        
        <View className="flex-row px-4 py-3 border-b border-gray-200 bg-quaternary">
            
 
            <View className="mr-3">
                <Avatar 
                    userAvatar={profile.avatarUrl} 
                    userName={profile.name} 
                />
            </View>


            <View className="flex-1 justify-center">
                

                <Text className="font-chirp-bold text-gray-900 text-base">
                    {profile.name}
                </Text>
                <Text className="text-sm text-gray-500 -mt-0.5">
                    @{profile.username}
                </Text>

                {profile.bio ? (
                    <Text className="mt-2 text-sm text-gray-800 font-chirp-regular leading-5">
                        {profile.bio}
                    </Text>
                ) : null}
            </View>
        </View>
    );
};

export default ProfileCard;