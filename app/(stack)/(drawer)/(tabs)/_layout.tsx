import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const TabsLayout = () => {
  return (

    <Tabs
    screenOptions={{

        headerShown: false
    }}
    >

      <Tabs.Screen
        name='auth/index'
        options={{
          tabBarShowLabel: false,
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="home-outline" color={color} />,
        }}
        />


        <Tabs.Screen
        name='feed/index'
        options={{
          tabBarShowLabel: false,
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="home-outline" color={color} />,
        }}
        />
        <Tabs.Screen
        name='hashtags/index'
        options={{
          tabBarShowLabel: false,
          title: 'Hashtags',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="repeat-outline" color={color} />,
        }}
        />

        <Tabs.Screen
        name='mensajes/index'
        options={{
          tabBarShowLabel: false,
          title: 'Mensajes',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="chatbox-outline" color={color} />,
        }}
        />
        

        <Tabs.Screen
        name='usuarios/index'
        options={{
          tabBarShowLabel: false,
          title: 'Usuarios',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="people-outline" color={color} />,
        }}
        />

        <Tabs.Screen
        name='perfil/index'
        options={{
          href: null
        
        }}
        />  

        <Tabs.Screen
        name='guardados/index'
        options={{
          href: null
        }}
        />


        <Tabs.Screen
        name='mensajes/[id]'
        options={{
          href: null
        }}
        />

        <Tabs.Screen
        name='hashtags/[id]'
        options={{
          href: null
        }}
        />

        <Tabs.Screen
        name='feed/[id]'
        options={{
          href: null
        }}
        />





    </Tabs>


  )
}

export default TabsLayout