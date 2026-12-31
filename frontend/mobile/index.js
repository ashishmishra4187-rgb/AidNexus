import { registerRootComponent } from 'expo'
import React, { useState, useRef } from 'react'
import {
  View,
  ScrollView,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
  RefreshControl,
  StatusBar,
} from 'react-native'
import * as Location from 'expo-location'
import * as SQLite from 'expo-sqlite'
import * as SecureStore from 'expo-secure-store'
import * as Crypto from 'expo-crypto'

const base = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '')
const db = SQLite.openDatabaseSync('aidnexus.db')
db.execSync(
  'CREATE TABLE IF NOT EXISTS pending (id TEXT PRIMARY KEY, owner TEXT, delivery TEXT, payload TEXT, UNIQUE(owner,delivery))',
)
function Button({ title, onPress, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[s.button, disabled && { opacity: 0.5 }]}
    >
      <Text style={s.btn}>{title}</Text>
    </Pressable>
  )
}
function App() {
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [tasks, setTasks] = useState([]),
    [user, setUser] = useState(null),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(''),
    [pending, setPending] = useState([]),
    [amounts, setAmounts] = useState({})
  const token = useRef('')
  async function call(path, body, method = body ? 'POST' : 'GET', retry = true) {
    if (!base || (!base.startsWith('https://') && !(__DEV__ && base.startsWith('http://'))))
      throw Error('Set EXPO_PUBLIC_API_URL to your HTTPS API address.')
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000)
    let res
    try {
      res = await fetch(base + path, {
        method,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(token.current ? { Authorization: 'Bearer ' + token.current } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      })
    } finally {
      clearTimeout(timer)
    }
    if (res.status === 401 && retry && user && !path.startsWith('/auth/')) {
      const refreshToken = await SecureStore.getItemAsync('session')
      const next = await call('/auth/refresh', { refreshToken }, 'POST', false)
      await SecureStore.setItemAsync('session', next.refreshToken)
      token.current = next.token
      return call(path, body, method, false)
    }
    if (!res.ok)
      throw Error(
        res.status === 409
          ? 'Version conflict. Review the assignment before discarding a pending update.'
          : res.status === 401
            ? 'Check credentials or sign in again.'
            : 'Server returned ' + res.status,
      )
    const text = await res.text()
    return text ? JSON.parse(text) : null
  }
  async function run(fn) {
    if (busy) return
    setBusy(true)
    setNotice('')
    try {
      await fn()
    } catch (e) {
      setNotice(e.message)
    } finally {
      setBusy(false)
    }
  }
  function queued(id) {
    return db.getAllSync('SELECT * FROM pending WHERE owner=? ORDER BY rowid', id)
  }
  async function sync(id) {
    setPending(queued(id))
    let problem = ''
    for (const row of queued(id)) {
      try {
        await call('/sync', JSON.parse(row.payload))
        db.runSync('DELETE FROM pending WHERE id=? AND owner=?', row.id, id)
      } catch (e) {
        problem = e.message
      }
    }
    setPending(queued(id))
    setTasks(await call('/deliveries'))
    setNotice(problem)
  }
  async function login() {
    token.current = ''
    const credentials = await call('/auth/login', { email: email.trim(), password })
    setPassword('')
    token.current = credentials.token
    const profile = await call('/me')
    if (profile.user_role !== 'VOLUNTEER') {
      await call('/auth/logout', {})
      token.current = ''
      throw Error('A volunteer account is required.')
    }
    await SecureStore.setItemAsync('session', credentials.refreshToken)
    setUser(profile)
    await sync(profile.id)
  }
  function update(task, status, deliveredQuantity = 0) {
    if (
      !Number.isInteger(deliveredQuantity) ||
      deliveredQuantity < 0 ||
      deliveredQuantity > task.quantity ||
      (['DELIVERED', 'PARTIAL'].includes(status) && !deliveredQuantity)
    ) {
      setNotice('Enter a valid whole quantity.')
      return
    }
    Alert.alert('Confirm update', status + ' · ' + task.id, [
      { text: 'Cancel' },
      {
        text: 'Confirm',
        onPress: () =>
          run(async () => {
            const operationId = Crypto.randomUUID()
            const body = {
              operationId,
              deliveryId: task.id,
              status,
              deliveredQuantity,
              expectedVersion: task.version,
              recordedAt: new Date().toISOString(),
            }
            db.runSync(
              'INSERT INTO pending VALUES (?,?,?,?)',
              operationId,
              user.id,
              task.id,
              JSON.stringify(body),
            )
            await sync(user.id)
          }),
      },
    ])
  }
  async function share(task) {
    const permission = await Location.requestForegroundPermissionsAsync()
    if (!permission.granted) throw Error('Location permission was declined.')
    const fix = await Location.getCurrentPositionAsync({})
    await call(
      '/deliveries/' + task.id + '/position',
      {
        location: { latitude: fix.coords.latitude, longitude: fix.coords.longitude },
        recordedAt: new Date(fix.timestamp).toISOString(),
      },
      'PUT',
    )
    setNotice('Position sent once.')
  }
  async function logout() {
    try {
      await call('/auth/logout', {})
    } finally {
      token.current = ''
      setUser(null)
      setTasks([])
      setPending([])
      setAmounts({})
      await SecureStore.deleteItemAsync('session')
    }
  }
  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={s.content}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        user ? <RefreshControl refreshing={busy} onRefresh={() => run(() => sync(user.id))} /> : undefined
      }
    >
      <StatusBar barStyle="dark-content" />
      <Text style={s.brand}>AidNexus / Volunteer</Text>
      <Text style={s.title}>{user ? 'My assignments' : 'Sign in'}</Text>
      {!!notice && <Text accessibilityLiveRegion="polite">{notice}</Text>}
      {!user ? (
        <View style={s.card}>
          <Text>Email</Text>
          <TextInput
            style={s.input}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Text>Password</Text>
          <TextInput style={s.input} secureTextEntry value={password} onChangeText={setPassword} />
          <Button title="Sign in" disabled={busy || !email || !password} onPress={() => run(login)} />
        </View>
      ) : (
        <>
          <Text>{user.email}</Text>
          <Button
            title={'Sync updates (' + pending.length + ')'}
            disabled={busy}
            onPress={() => run(() => sync(user.id))}
          />
          {pending.map((row) => (
            <View key={row.id} style={s.card}>
              <Text>
                Pending {JSON.parse(row.payload).status} · {row.delivery}
              </Text>
              <Button
                title="Discard local change"
                disabled={busy}
                onPress={() =>
                  Alert.alert('Remove local update?', 'A server change cannot be undone here.', [
                    { text: 'Cancel' },
                    {
                      text: 'Remove',
                      onPress: () => {
                        db.runSync('DELETE FROM pending WHERE id=? AND owner=?', row.id, user.id)
                        setPending(queued(user.id))
                      },
                    },
                  ])
                }
              />
            </View>
          ))}
          {!tasks.length && !busy && <Text>No assignments loaded.</Text>}
          {tasks.map((t) => (
            <View style={s.card} key={t.id}>
              <Text style={s.brand}>
                {t.status} · {t.quantity} units
              </Text>
              <Text>Delivery {t.id}</Text>
              <Text>Resource {t.resource_id}</Text>
              <Text>
                Pickup {t.pickup_lat}, {t.pickup_lon}
              </Text>
              <Text>
                Drop-off {t.lat}, {t.lon}
              </Text>
              {t.blocked && <Text>Route blocked. Contact your coordinator.</Text>}
              {!pending.some((row) => row.delivery === t.id) && (
                <>
                  {!t.blocked && t.status === 'ASSIGNED' && (
                    <Button title="Dispatch" disabled={busy} onPress={() => update(t, 'DISPATCHED')} />
                  )}
                  {!t.blocked && t.status === 'DISPATCHED' && (
                    <Button title="Start trip" disabled={busy} onPress={() => update(t, 'IN_TRANSIT')} />
                  )}
                  {t.status === 'IN_TRANSIT' && (
                    <>
                      <Button
                        title="Share position once"
                        disabled={busy}
                        onPress={() => run(() => share(t))}
                      />
                      <TextInput
                        accessibilityLabel="Delivered quantity"
                        placeholder="Delivered quantity"
                        style={s.input}
                        keyboardType="number-pad"
                        value={amounts[t.id] || ''}
                        onChangeText={(v) => setAmounts({ ...amounts, [t.id]: v })}
                      />
                      <Button
                        title="Record delivery"
                        disabled={busy}
                        onPress={() =>
                          update(
                            t,
                            Number(amounts[t.id]) === t.quantity ? 'DELIVERED' : 'PARTIAL',
                            Number(amounts[t.id]),
                          )
                        }
                      />
                    </>
                  )}
                  {['DISPATCHED', 'IN_TRANSIT'].includes(t.status) && (
                    <Button
                      title="Report failed delivery"
                      disabled={busy}
                      onPress={() => update(t, 'FAILED')}
                    />
                  )}
                </>
              )}
            </View>
          ))}
          <Button title="Sign out" disabled={busy} onPress={() => run(logout)} />
        </>
      )}
    </ScrollView>
  )
}
const s = StyleSheet.create({
  root: { backgroundColor: '#F4F7F8' },
  content: { padding: 20, paddingTop: 64, paddingBottom: 60, gap: 16 },
  brand: { color: '#006F66', fontSize: 18, fontWeight: '700' },
  title: { fontSize: 32, fontWeight: '700', color: '#102D40' },
  card: {
    backgroundColor: '#fff',
    borderColor: '#CEDBDF',
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    gap: 12,
  },
  input: { borderColor: '#86999D', borderWidth: 1, borderRadius: 8, minHeight: 48, padding: 10 },
  button: {
    backgroundColor: '#006F66',
    minHeight: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  btn: { color: 'white', fontWeight: '600' },
})
registerRootComponent(App)
