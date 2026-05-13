import { useEffect, useState } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'

import { router } from 'expo-router'

import { getPlans, initDatabase } from './services/database'

export default function Home() {
  const [plans, setPlans] = useState<any[]>([])

  function loadPlans() {
    const data = getPlans()
    setPlans(data)
  }

  useEffect(() => {
    initDatabase()
    loadPlans()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BondUp 🚀</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/create')}
      >
        <Text style={styles.buttonText}>
          Crear plan
        </Text>
      </TouchableOpacity>

      <FlatList
        data={plans}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {item.title}
            </Text>

            <Text>
              {item.description}
            </Text>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#111',
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },

  buttonText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
})