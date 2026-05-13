import { Stack } from 'expo-router'

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: '#F5F5F5',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'BondUp 🚀',
        }}
      />

      <Stack.Screen
        name="create"
        options={{
          title: 'Nuevo plan',
          presentation: 'modal',
        }}
      />

      <Stack.Screen
        name="plan/[id]"
        options={{
          title: 'Detalle del plan',
        }}
      />
    </Stack>
  )
}