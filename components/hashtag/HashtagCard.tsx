import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';


import { Hashtag } from '@/types/hashtag';
import { router } from 'expo-router';

interface Props {
    Hashtag: Hashtag;
}

const HashCard = ({ Hashtag }: Props) => {

    return (
        
        <Pressable className="flex-row px-4 py-3 border-b border-gray-200 bg-quaternary"
            onPress={() => router.push(`/hashtags/${Hashtag.id}`)}
        >

         


            <View className="flex-1">
                <View className='flex-row justify-between'>
                    <Text className="text-lg font-chirp-bold font-semibold text-gray-900">
                        {Hashtag.tag}
                    </Text>
             
                </View>




            </View>
        </Pressable>
    )
}

export default HashCard