import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'
import { useMessageUsuario } from '@/hooks/useMessages';
import MessagesVertical from '@/components/Conversations/MessagesVertical';


const MensajesScreen= () => {

  const {id } = useLocalSearchParams();

  const id_other = 3 ;

  const { messageUsuarioQuery } = useMessageUsuario(+id_other,+id);


   if (messageUsuarioQuery.isLoading || !messageUsuarioQuery.data) {
        return (
            <View className='flex flex-1 justify-center items-center'>
                <Text className='mb-4'>Espere por favor</Text>
                <ActivityIndicator color='purple' size={30} />
            </View>
        )
    }

    return (

        <MessagesVertical messages={messageUsuarioQuery.data.pages.flat()}  loadNextPage={messageUsuarioQuery.fetchNextPage}/>

    )






}

export default MensajesScreen