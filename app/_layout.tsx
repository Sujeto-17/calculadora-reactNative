import { Platform, View } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router';
import { GlobalStyle } from '@/styles/global-styles';
import * as NavigationBar from 'expo-navigation-bar';

const isAndroid = Platform.OS == 'android';

if(isAndroid){ NavigationBar.setBackgroundColorAsync('black');}

const RootLayout = () => {
  return (
    <View style={ GlobalStyle.background }>
      <Slot/>
    </View>
  )
}

export default RootLayout;