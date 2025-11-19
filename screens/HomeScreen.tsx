import { View, Text, StyleSheet } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: Props) {

  useLayoutEffect(() => {
    navigation.setOptions({
        headerStyle: {backgroundColor: 'blue'},
        headerTintColor: 'white',
        headerTitleStyle: {color: 'white', fontWeight: 'bold'},
        headerRight: () => (
            <Ionicons
                name="arrow-forward"
                size={24}
                color="white"
                style={{marginRight: 15}}
                onPress={() => navigation.navigate('Second', {message: 'Hello from the other side'})}
            />
        )
    })
    
  }, []);


  return (
    <View style={styles.container}  >
      <Text>HomeScreen</Text>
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