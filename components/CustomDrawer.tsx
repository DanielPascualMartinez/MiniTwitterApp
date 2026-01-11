import { View, Text } from 'react-native'
import React from 'react'
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer'
import { router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const CustomDrawer = (props: DrawerContentComponentProps) => {
    return (

        <DrawerContentScrollView {...props}>

            <View className='flex justify-center items-center mx-3 mb-10 p-10 h-[150px] rounded-xl bg-primary'>
                <View className='flex justify-center items-center bg-white rounded-full h-24 w-24'>

                    <Text className='text-primary font-work-black text-3xl'>AC</Text>

                </View>

            </View>


            {/*<DrawerItemList {...props}/>*/ }


            <DrawerItem 
                label="Inicio"
                icon={({color,size}) =>
                    
                <Ionicons  color={color}  size={size}   name='home-outline'/>

                }
                onPress={() => router.push('/feed')}
            />


            <DrawerItem 
                label="Perfil"
                icon={({color,size}) =>
                    
                <Ionicons  color={color}  size={size}   name='person-outline'/>

                }
                onPress={() => router.push('/perfil')}
            />


            <DrawerItem 
                label="Guardados"
                icon={({color,size}) =>
                    
                <Ionicons  color={color}  size={size}   name='bookmark-outline'/>

                }
                onPress={() => router.push('/guardados')}
            />


            <DrawerItem 
                label="Cerrar Sesión"
        
                icon={({color,size}) =>
                    
                <Ionicons  color={color}  size={size}   name='log-out-outline'/>

                }
                onPress={() => router.push('/auth')}
            />
    



            

        </DrawerContentScrollView>

    )
}

export default CustomDrawer