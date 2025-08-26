import { View, Text } from '@/components/Themed'
import React from 'react'
import { StyleSheet } from 'react-native'
import { useCounterStore } from '@/lib/store';

export default function Settings() {
  const { count } = useCounterStore(); // Define count with a default value or get it from props/context/state
  return (
    <View style={s.container}>
      <Text style={s.title}>Settings</Text>
      <Text style={s.subtitle}>Contador global {count}</Text>
    </View>
  )
}


const s = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    color: 'gray',
  },
})