import VerticalUsuario from '@/core/actions/user/VerticalUsuario'
import { useUser} from '@/hooks/usuUser'
import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const UsersScreen = () => {

    const id = 3


    const { usersQuery } = useUser()

    if (usersQuery.isLoading || !usersQuery.data) {
        return (<SafeAreaView className='justify-center items-center flex-1'>
            <ActivityIndicator color='purple' size={40} />
        </SafeAreaView>)
    }

    return (
        <VerticalUsuario users={usersQuery.data.pages.flat()}  loadNextPage={usersQuery.fetchNextPage} userId={id} following={[]} />
    )
}

export default UsersScreen