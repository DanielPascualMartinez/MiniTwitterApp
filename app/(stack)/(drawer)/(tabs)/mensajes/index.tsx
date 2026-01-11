import ConversationsVertical from '@/components/Conversations/ConversationsVertical'
import { useUsuario } from '@/hooks/useUsuario'
import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const MessagesScreen = () => {

  const id = 3

    const { userConversationsQuery } = useUsuario(+id)

    if (userConversationsQuery.isLoading || !userConversationsQuery.data) {
        return (<SafeAreaView className='justify-center items-center flex-1'>
            <ActivityIndicator color='purple' size={40} />
        </SafeAreaView>)
    }

    return (
        <ConversationsVertical conversations={userConversationsQuery.data.pages.flat()}  loadNextPage={userConversationsQuery.fetchNextPage}/>
    )
}

export default MessagesScreen