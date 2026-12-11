import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createDemoSound } from '../src/components/home/demo-sound.ts'

function fixture(...plans) {
  const engines = []
  const parameter = () => ({
    value: 0,
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
    cancelScheduledValues() {},
    setTargetAtTime() {},
  })
  class Engine extends EventTarget {
    constructor() {
      super()
      this.plan = plans.shift() ?? 'running'
      if (this.plan === 'constructor-error') throw new Error('temporary failure')
      this.state = this.plan === 'running' ? 'running' : 'suspended'
      this.destination = {}
      this.currentTime = 0
      this.connected = new Set()
      this.oscillators = []
      this.resumes = 0
      engines.push(this)
    }
    change(state) {
      this.state = state
      this.dispatchEvent(new Event('statechange'))
    }
    resume() {
      this.resumes++
      if (this.plan === 'reject') return Promise.reject(new Error('not allowed'))
      if (this.plan === 'pending') return new Promise(resolve => {
        this.release = () => { this.change('running'); resolve() }
      })
      this.change(this.plan === 'interrupt' ? 'interrupted' : 'running')
      return Promise.resolve()
    }
    close() { this.change('closed'); return Promise.resolve() }
    createGain() {
      const node = {
        gain: parameter(),
        connect: target => {
          if (target === this.destination) this.connected.add(node)
          return target
        },
        disconnect: () => this.connected.delete(node),
      }
      return node
    }
    createBiquadFilter() {
      return { frequency: parameter(), Q: parameter(), connect: target => target, disconnect() {} }
    }
    createOscillator() {
      const oscillator = {
        frequency: parameter(),
        connect: target => target,
        disconnect() {},
        start() {},
        stop() { this.stopCalls = (this.stopCalls ?? 0) + 1 },
      }
      this.oscillators.push(oscillator)
      return oscillator
    }
  }
  globalThis.window = { AudioContext: Engine }
  return { engines, Engine }
}

const inView = () => true

test('a gesture resumes suspended audio synchronously and starts the theme and opt-in cue', async () => {
  const { engines } = fixture('suspended')
  const player = createDemoSound()
  const attempt = player.play(0, inView)
  assert.equal(engines[0].resumes, 1)
  assert.equal(await attempt, 'played')
  assert.equal(engines[0].connected.size, 2)
  player.dispose()
})

for (const failure of ['constructor-error', 'reject', 'interrupt', 'pending']) {
  test(`${failure} permits a later attempt with a fresh context`, async () => {
    const { engines } = fixture(failure, 'running')
    const player = createDemoSound(() => {}, 12)
    assert.equal(await player.play(0, inView), 'retry')
    if (failure !== 'constructor-error') {
      assert.equal(engines[0].state, 'closed')
      assert.equal(engines[0].connected.size, 0)
    }
    assert.equal(await player.play(0, inView), 'played')
    const recovered = engines.at(-1)
    engines[0].release?.()
    assert.equal(recovered.connected.size, 2)
    assert.equal(engines.filter(engine => engine.connected.size).length, 1)
    player.dispose()
  })
}

test('stopping an unresolved start silences late resumption without reporting failure', async () => {
  const { engines } = fixture('pending')
  const player = createDemoSound()
  const attempt = player.play(1, inView)
  player.stop()
  engines[0].release()
  assert.equal(await attempt, 'cancelled')
  assert.equal(engines[0].connected.size, 0)
  assert.equal(engines[0].oscillators.length, 0)
  player.dispose()
})

test('newer cue replaces a pending cue; audio never starts out of view', async () => {
  const { engines } = fixture('pending')
  const player = createDemoSound()
  assert.equal(await player.play(1, () => false), 'cancelled')
  assert.equal(engines.length, 0)
  const first = player.play(1, inView)
  const second = player.play(2, inView)
  engines[0].release()
  assert.equal(await first, 'cancelled')
  assert.equal(await second, 'played')
  assert.equal(engines[0].connected.size, 1)
  player.dispose()
})

test('one theme and at most one cue are connected; interruption stops both and never replays', async () => {
  const { engines } = fixture('running', 'running')
  let interrupted = 0
  const player = createDemoSound(() => interrupted++)
  await player.play(1, inView)
  const engine = engines[0]
  assert.equal(engine.connected.size, 2)
  const initialVoices = engine.oscillators.slice(-6)
  for (const next of [2, 3, 4]) {
    assert.equal(await player.play(next, inView), 'played')
    assert.equal(engine.connected.size, 2)
  }
  assert.ok(initialVoices.every(voice => voice.stopCalls >= 2))
  engine.change('interrupted')
  assert.equal(engine.connected.size, 0)
  assert.equal(engine.state, 'closed')
  assert.equal(interrupted, 1)
  engine.change('running')
  assert.equal(engine.connected.size, 0)
  assert.equal(await player.play(0, inView), 'played')
  player.stop()
  assert.equal(engines[1].connected.size, 0)
  player.dispose()
})

test('missing Web Audio is distinct from recoverable failure; older compatible API still works', async () => {
  const { Engine } = fixture()
  globalThis.window = {}
  const player = createDemoSound()
  assert.equal(await player.play(1, inView), 'unsupported')
  globalThis.window = { webkitAudioContext: Engine }
  assert.equal(await player.play(1, inView), 'played')
  player.dispose()
})

test('sound opt-in starts music immediately and Run demo replaces it without overlap', async () => {
  const { engines } = fixture()
  const player = createDemoSound()
  assert.equal(engines.length, 0)
  assert.equal(await player.play(0, inView), 'played')
  const engine = engines[0]
  assert.equal(engine.connected.size, 2)
  const first = [...engine.connected]
  assert.equal(await player.play(1, inView), 'played')
  assert.equal(engine.connected.size, 2)
  assert.ok(first.every(node => !engine.connected.has(node)))
  player.stop()
  assert.equal(engine.connected.size, 0)
  player.dispose()
})
