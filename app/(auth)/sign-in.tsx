import { View, Text, Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

const signIn = () => {
  return (
    <View>
      <Text>signIn</Text>
      <Button title='sign-Up' onPress={()=> router.push("/sign-up")}></Button>
    </View>
  )
}

export default signIn