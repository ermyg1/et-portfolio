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

export function createDemoSound() {
  let context: AudioContext | undefined
  let active: Voice | undefined
  let sequence = 0

  function stop() {
    sequence++
    if (!active) return
    // Disconnecting the cue's bus also silences any notes scheduled to start later.
    active.bus.disconnect()
    active = undefined
  }

  async function play(cue: number, canPlay: () => boolean) {
    stop()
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
            if (active?.bus === bus && engine.currentTime >= active.stopAt - .02) stop()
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
