import { View, Text } from 'react-native'
import React from 'react'
import { Drawer } from 'expo-router/drawer'
import CustomDrawer from '@/components/CustomDrawer'
import { Ionicons } from '@expo/vector-icons'

const DrawerLayout = () => {
  return (
    <Drawer 
    // drawerContent={CustomDrawer}
    drawerContent={(props) => <CustomDrawer {...props} />}
    >

      <Drawer.Screen
        name='(tabs)' 
        options={{
            title: 'Inicio',

        }}
      />
     



    </Drawer>




  )
}

export default DrawerLayout