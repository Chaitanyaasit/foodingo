import { View, Text, Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router'
const signUp = () => {
  return (
    <View>
      <Text>sign-up</Text>
       <Button title='sign-In' onPress={()=> router.push("/sign-in")}>

       </Button>
    </View>
  )
}

export default signUp