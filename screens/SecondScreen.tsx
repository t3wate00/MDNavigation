import { View, Text, StyleSheet } from 'react-native'
import React, { useLayoutEffect } from 'react'

export default function SecondScreen({navigation, route}: any) {

  useLayoutEffect(() => {
    navigation.setOptions({
        headerStyle: {backgroundColor: 'green'},
        headerTintColor: 'white',
        headerTitleStyle: {color: 'white', fontWeight: 'bold'},
  }
)
    
  }, []);



  return (
    <View style={styles.container}  >
      <Text>SecondScreen {route.params.message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});