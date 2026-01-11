import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'
import { useProfile } from '@/hooks/useProfile'
import { useLocalSearchParams } from 'expo-router'
import ProfileCard from '@/components/Profile/ProfileCard'

const PerfilScreen = () => {

  const id = 3


  const {profileQuery} = useProfile(+id)


  if (profileQuery.isLoading || !profileQuery.data) {
        return (
            <View className='flex flex-1 justify-center items-center'>
                <Text className='mb-4'>Espere por favor</Text>
                <ActivityIndicator color='purple' size={30} />
            </View>
        )
    }

    return (
        <ProfileCard profile={profileQuery.data}/>
    )
}

export default PerfilScreen