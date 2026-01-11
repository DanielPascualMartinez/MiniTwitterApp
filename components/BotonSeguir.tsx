import { View, Text, Pressable } from 'react-native'
import React, { useEffect } from 'react'
import { useFollow } from '@/hooks/useFollow';

interface Props {
    id: number;
    userId: number;
}

const BotonSeguir = ({id, userId}: Props ) => {
    const { pressed, toggleFollow, setFollowId, setFollowerId } = useFollow();

  useEffect(() => {
    setFollowId(id);
    setFollowerId(userId);
  }, [id, userId]);


  if (pressed){
    return(
      <Pressable className='rounded-full bg-tertiary p-3'
      onPress={toggleFollow}>
        <Text className='text-center font-chirp-bold'>Siguiendo</Text>
    </Pressable>
    )
  }

  
  return (
    <Pressable className='rounded-full bg-white p-3'
    onPress={toggleFollow}>
        <Text className='text-center font-chirp-bold'>Seguir</Text>
    </Pressable>
  )
}

export default BotonSeguir