import { useCallback, useState } from 'react'

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'

import { router, useFocusEffect } from 'expo-router'

import {
  getPlans,
  initDatabase,
} from '../services/database'

export default function Home() {
  const [plans, setPlans] = useState<any[]>([])

  function loadPlans() {
    const data = getPlans()
    setPlans(data)
  }

  useFocusEffect(
    useCallback(() => {
      initDatabase()
      loadPlans()
    }, [])
  )

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        BondUp 🚀
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push('/create')
        }
      >
        <Text style={styles.buttonText}>
          Crear plan
        </Text>
      </TouchableOpacity>

      <FlatList
        data={plans}
        keyExtractor={(item) =>
          item.id.toString()
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {item.title}
            </Text>

            <Text style={styles.cardDescription}>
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
    backgroundColor: '#F5F5F5',
    padding: 20,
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
    fontSize: 16,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },

  cardDescription: {
    color: '#666',
    lineHeight: 22,
  },
})