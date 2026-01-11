import { Stack } from 'expo-router'
import React from 'react'

const StackLayout = () => {
    return (
        <Stack screenOptions={{
            headerShown: false,
            headerShadowVisible: true,
            contentStyle: {
                backgroundColor: 'white'
            }
        }}>
            <Stack.Screen name='auth/index' 
            options={{ title: 'Login' }} />

            <Stack.Screen name='(drawer)' 
            options={{ title: 'Drawer' }} />
        </Stack>
    )
}

export default StackLayout