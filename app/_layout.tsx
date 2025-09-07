// if you wanna use code to multiple pages then use this file
import { SplashScreen, Stack } from "expo-router";
// splash screen - First screen shown when app launches
import './globals.css'
import {useFonts} from 'expo-font';
import { useEffect } from "react";
export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    "QuickSand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "QuickSand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "QuickSand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "QuickSand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "QuickSand-Light": require('../assets/fonts/Quicksand-Light.ttf'),
  });

  useEffect(() => {
    if(error) throw error;

    if(fontsLoaded) SplashScreen.hideAsync();
    //This ensures the user never sees a broken or half-loaded screen.
  }, [fontsLoaded, error]);

  return <Stack  screenOptions={{headerShown: false}}/>;
}

//