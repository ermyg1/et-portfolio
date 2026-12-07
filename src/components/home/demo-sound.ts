/** Original, short motifs. Tuple: [MIDI note, onset in seconds, duration in seconds]. */
type Note = readonly [number, number, number]
const motifs: readonly (readonly Note[])[] = [
  [[62, 0, .34], [69, .10, .38]],                          // opt-in
  [[57, 0, .38], [62, .12, .43], [65, .25, .42]],           // proposal
  [[53, 0, .39], [60, .09, .41], [64, .22, .43]],           // policy
  [[57, 0, .42], [64, .13, .44]],                          // human review
  [[62, 0, .50], [66, .12, .54], [69, .24, .57], [74, .39, .52]], // resolution
]
type Voice = { bus: GainNode, stopAt: number }

const themeDuration = 5.8
type Theme = { output: GainNode, duck: AudioParam, oscillators: OscillatorNode[] }

function createStartupTheme(engine: AudioContext, origin: number, onEnd: () => void): Theme {
  const output = engine.createGain()
  const ducking = engine.createGain()
  const filter = engine.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1450
  filter.Q.value = .45
  filter.connect(ducking).connect(output).connect(engine.destination)

  // Stereo-independent, centred midrange: recognisable even on a phone speaker.
  // Whole-score rise and fade, independent of the brief cue-ducking envelope.
  output.gain.setValueAtTime(0, origin)
  output.gain.linearRampToValueAtTime(.52, origin + 1)
  output.gain.setValueAtTime(.52, origin + 3.4)
  output.gain.linearRampToValueAtTime(0, origin + themeDuration)
  ducking.gain.setValueAtTime(1, origin)

  const oscillators: OscillatorNode[] = []
  const note = (pitch: number, offset: number, duration: number, amplitude: number, attack: number, type: OscillatorType = 'triangle') => {
    const oscillator = engine.createOscillator()
    const envelope = engine.createGain()
    const begin = origin + offset
    const end = begin + duration
    oscillator.type = type
    oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
    envelope.gain.setValueAtTime(0, begin)
    envelope.gain.linearRampToValueAtTime(amplitude, begin + attack)
    envelope.gain.exponentialRampToValueAtTime(.0001, end)
    envelope.gain.linearRampToValueAtTime(0, end + .015)
    oscillator.connect(envelope).connect(filter)
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect() }
    oscillator.start(begin)
    oscillator.stop(end + .025)
    oscillators.push(oscillator)
  }

  // Held D minor/add9 colours, followed by an airy suspended voicing.
  ;[62, 65, 69, 76].forEach((pitch, i) => note(pitch, i * .09, 3.45, i === 0 ? .009 : .006, 1.05 + i * .09))
  ;[60, 67, 69, 76].forEach((pitch, i) => note(pitch, 2.25 + i * .075, 3.2, i === 0 ? .009 : .006, .95 + i * .08))
  // Soft, finite clock-like electronic pulses; deliberately no kick or sub-bass.
  ;[62, 69, 65, 69, 60, 67, 69, 76].forEach((pitch, i) => note(pitch, .55 + i * .52, .44, .015, .035, 'sine'))

  // The last note ends just ahead of the output fade; schedule a silent marker
  // on the audio clock so resource cleanup does not depend on a background timer.
  const endMarker = engine.createOscillator()
  endMarker.onended = () => {
    endMarker.disconnect()
    output.disconnect()
    ducking.disconnect()
    filter.disconnect()
    onEnd()
  }
  endMarker.start(origin)
  endMarker.stop(origin + themeDuration + .025)
  oscillators.push(endMarker)
  return { output, duck: ducking.gain, oscillators }
}


export function createDemoSound() {
  let context: AudioContext | undefined
  let active: Voice | undefined
  let sequence = 0

  let theme: Theme | undefined

  function clearCue() {
    active?.bus.disconnect()
    active = undefined
  }

  function stop() {
    sequence++
    clearCue()
    if (!theme) return
    // Disconnect now, including notes that haven't started yet.
    const playing = theme
    theme = undefined
    playing.output.disconnect()
    playing.oscillators.forEach(oscillator => {
      try { oscillator.stop() } catch { /* already ended */ }
    })
  }

  async function play(cue: number, canPlay: () => boolean) {
    if (cue === 1) stop()
    else { sequence++; clearCue() }
    const ticket = sequence
    if (!canPlay()) return
    try {
      if (!context || context.state === 'closed') {
        const Audio = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (!Audio) return false
        context = new Audio()
      }
      const engine = context
      // The constructor and resume call are deliberately made before the first
      // await: Safari must receive them inside the caller's click/keyboard gesture.
      if (engine.state !== 'running') await engine.resume()
      if (ticket !== sequence || !canPlay()) return
      if (engine.state !== 'running') return false

      const bus = engine.createGain()
      bus.gain.value = .65
      bus.connect(engine.destination)
      const start = engine.currentTime + .015
      if (cue === 1) {
        const startup = createStartupTheme(engine, start, () => { if (theme === startup) theme = undefined })
        theme = startup
      }
      if (theme) {
        const duck = theme.duck
        duck.cancelScheduledValues(start)
        duck.setTargetAtTime(.54, start, .035)
        duck.setTargetAtTime(cue === 4 ? 0 : 1, start + (cue === 4 ? .12 : .48), cue === 4 ? .13 : .12)
      }
      const notes = motifs[cue]
      const stopAt = start + Math.max(...notes.map(([, offset, duration]) => offset + duration)) + .025
      active = { bus, stopAt }

      notes.forEach(([pitch, offset, duration]) => {
        const onset = start + offset
        const release = onset + duration
        const frequency = 440 * 2 ** ((pitch - 69) / 12)
        // A soft fundamental and quiet upper partial, with no sharp transients.
        ;[[1, .032], [2, .004]].forEach(([multiple, amplitude]) => {
          const oscillator = engine.createOscillator()
          const envelope = engine.createGain()
          oscillator.type = 'sine'
          oscillator.frequency.value = frequency * multiple
          envelope.gain.setValueAtTime(0, onset)
          envelope.gain.linearRampToValueAtTime(amplitude, onset + .055)
          envelope.gain.exponentialRampToValueAtTime(.0001, release)
          envelope.gain.linearRampToValueAtTime(0, release + .015)
          oscillator.connect(envelope).connect(bus)
          oscillator.onended = () => {
            oscillator.disconnect()
            envelope.disconnect()
            if (active?.bus === bus && engine.currentTime >= active.stopAt - .02) clearCue()
          }
          oscillator.start(onset)
          oscillator.stop(release + .02)
        })
      })
      return true
    } catch {
      if (ticket !== sequence) return
      stop()
      return false
    }
  }

  function dispose() {
    stop()
    if (context && context.state !== 'closed') void context.close().catch(() => {})
    context = undefined
  }

  return { play, stop, dispose }
}
