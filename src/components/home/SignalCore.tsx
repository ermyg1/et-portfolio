import { useEffect, useId, useRef, useState } from 'react'
import { createDemoSound } from './demo-sound'
import './signal-core.css'

type Point = [number, number, number]
const TAU = Math.PI * 2
const initialAngle = -18
const degreesPerSecond = 10

const rings = [
  { rx: 148, ry: 109, tilt: .55, yaw: .32, colour: '#94eee0' },
  { rx: 137, ry: 119, tilt: 1.29, yaw: -.96, colour: '#a8a6ef' },
  { rx: 157, ry: 133, tilt: -.63, yaw: 1.13, colour: '#d8ebbd' },
]
const vertices: Point[] = [[0,-69,0],[0,70,0], ...Array.from({length:6},(_,i):Point=>[
  Math.cos(i*TAU/6)*59, Math.sin(i*TAU/3)*8, Math.sin(i*TAU/6)*59,
])]

function project([x,y,z]:Point, angle:number) {
  const a = angle * Math.PI / 180
  const depth = -x * Math.sin(a) + z * Math.cos(a)
  const horizontal = x * Math.cos(a) + z * Math.sin(a)
  const vertical = y * .956 + depth * .293
  const camera = 610 / (610 - depth * .956 + y * .293)
  return [208 + horizontal*camera, 176 + vertical*camera, depth] as const
}

function ringPoint(ring: typeof rings[number], a: number):Point {
  const x = ring.rx * Math.cos(a), y = ring.ry * Math.sin(a)
  const z = y * Math.sin(ring.tilt)
  return [x*Math.cos(ring.yaw)+z*Math.sin(ring.yaw),y*Math.cos(ring.tilt),-x*Math.sin(ring.yaw)+z*Math.cos(ring.yaw)]
}

function line(points: readonly (readonly number[])[]) {
  return points.map(([x,y],i) => `${i===0?'M':'L'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ')
}

const demoSteps = [
  { label: 'Standby', description: 'See how a person stays in control of an AI proposal.', action: 'Run a demo' },
  { label: 'AI proposal', description: 'The agent suggests moving a fictional delivery to Friday, 2–4 pm.', action: 'Check policy' },
  { label: 'Policy check', description: 'The proposed slot is permitted, but the simulated policy requires human approval.', action: 'Review decision' },
  { label: 'Awaiting your decision', description: 'Approve the Friday slot in this simulation. Nothing will be sent or changed.', action: '' },
  { label: 'Demo approval recorded', description: 'You approved the fictional Friday slot. No delivery, message or external system was changed.', action: '' },
] as const

export default function SignalCore({ portrait }: { portrait: string }) {
  const [angle, setAngle] = useState(initialAngle)
  const [motion, setMotion] = useState<'system' | 'play' | 'pause'>('system')
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const rotating = motion === 'play' || (motion === 'system' && !reduced)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const [step, setStep] = useState(0)
  const [soundOn, setSoundOn] = useState(false)
  const [soundIssue, setSoundIssue] = useState<'retry' | 'unsupported' | null>(null)
  const sound = useRef<ReturnType<typeof createDemoSound> | null>(null)
  const soundEnabled = useRef(false)
  const demoPanel = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLDivElement>(null)
  const demoHeading = useRef<HTMLParagraphElement>(null)
  const focusOnUpdate = useRef(false)
  const id = useId()
  const demo = demoSteps[step]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      setReduced(media.matches)
      if (media.matches) {
        setMotion('system')
        setAngle(initialAngle)
      }
    }
    const syncVisibility = () => setPageVisible(!document.hidden)
    syncMotion()
    syncVisibility()
    if (media.addEventListener) media.addEventListener('change', syncMotion)
    else media.addListener?.(syncMotion)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', syncMotion)
      else media.removeListener?.(syncMotion)
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  useEffect(() => {
    if (!field.current) return
    if (typeof IntersectionObserver === 'undefined') {
      const update = () => {
        const rect = field.current?.getBoundingClientRect()
        setVisible(Boolean(rect && rect.bottom > 0 && rect.top < window.innerHeight))
      }
      update()
      window.addEventListener('scroll', update, { passive: true })
      window.addEventListener('resize', update)
      return () => {
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', update)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
    })
    observer.observe(field.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!rotating || !visible || !pageVisible) return
    let frame = 0
    let last: number | undefined
    const advance = (now: number) => {
      if (last === undefined) last = now
      if (now - last >= 40) {
        const delta = Math.min(80, now - last) * degreesPerSecond / 1000
        last = now
        if (!document.hidden) setAngle(previous => (previous + delta) % 360)
      }
      frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [pageVisible, rotating, visible])

  useEffect(() => {
    const stop = () => sound.current?.stop()
    const onVisibility = () => { if (document.hidden) stop() }
    const onBackground = () => stop()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', onBackground)
    window.addEventListener('blur', onBackground)

    let observer: IntersectionObserver | undefined
    if (demoPanel.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop() })
      observer.observe(demoPanel.current)
    }
    return () => {
      observer?.disconnect()
      window.removeEventListener('blur', onBackground)
      window.removeEventListener('pagehide', onBackground)
      document.removeEventListener('visibilitychange', onVisibility)
      soundEnabled.current = false
      sound.current?.dispose()
      sound.current = null
    }
  }, [])

  function handleSoundIssue(issue: 'retry' | 'unsupported') {
    if (!soundEnabled.current) return
    soundEnabled.current = false
    setSoundOn(false)
    setSoundIssue(issue)
  }

  function playDemoCue(cue: number) {
    if (!soundEnabled.current) return
    const player = sound.current ??= createDemoSound(() => handleSoundIssue('retry'))
    const canPlay = () => {
      const rect = demoPanel.current?.getBoundingClientRect()
      return soundEnabled.current && !document.hidden && Boolean(rect &&
        rect.bottom > 0 && rect.top < window.innerHeight &&
        rect.right > 0 && rect.left < window.innerWidth)
    }
    void player.play(cue, canPlay).then(result => {
      if (sound.current !== player) return
      if (result === 'retry' || result === 'unsupported') handleSoundIssue(result)
    })
  }

  function toggleSound() {
    const enabled = !soundEnabled.current
    soundEnabled.current = enabled
    setSoundOn(enabled)
    if (enabled) {
      setSoundIssue(null)
      playDemoCue(0)
    } else sound.current?.stop()
  }

  function moveDemo(next: number) {
    if (next === 0) sound.current?.stop()
    else playDemoCue(next)
    focusOnUpdate.current = true
    setStep(next)
  }

  useEffect(() => {
    if (!focusOnUpdate.current) return
    focusOnUpdate.current = false
    demoHeading.current?.focus({ preventScroll: true })
  }, [step])

  const points = vertices.map(point => project(point,angle))
  const faces = Array.from({length:6},(_,i) => [[0,i+2,(i+1)%6+2],[1,i+2,(i+1)%6+2]]).flat()
    .sort((a,b)=>a.reduce((v,i)=>v+points[i][2],0)-b.reduce((v,i)=>v+points[i][2],0))
  // Each ring is centred on the origin; opposite points have opposite depth.
  // Split precisely at the camera plane instead of classifying arbitrary halves.
  const orbits = rings.flatMap((ring, index) => {
    const xDepth = project(ringPoint(ring, 0), angle)[2]
    const yDepth = project(ringPoint(ring, Math.PI / 2), angle)[2]
    const start = Math.atan2(-xDepth, yDepth)
    return [0, 1].map(half => {
      const offset = start + half * Math.PI
      const points = Array.from({ length: 49 }, (_, i) => project(ringPoint(ring, offset + i * Math.PI / 48), angle))
      return { path: line(points), front: points[24][2] > 0, colour: ring.colour, key: `${index}-${half}` }
    })
  })
  const nodes = rings.map((ring, index) => ({
    colour: ring.colour,
    projected: project(ringPoint(ring, [.39, 2.31, 4.38][index]), angle),
  }))
  const renderNodes = (front: boolean) => nodes
    .filter(({ projected }) => (projected[2] > 0) === front)
    .map(({ colour, projected: [x, y] }) => <g key={colour} opacity={front ? 1 : .44}>
      <circle cx={x} cy={y} r={front ? 8 : 5} stroke={colour} opacity=".75" fill="#10181d"/>
      <circle cx={x} cy={y} r={front ? 3.2 : 2} fill={colour}/>
    </g>)
  return <figure className="signal" aria-labelledby={`${id}-caption`}>
    <div className="signal-head"><span><i/> ET / FIG. 01</span><span>INTERACTIVE PROTOTYPE</span></div>
    <div className="signal-field" ref={field}>
      <div className="signal-reticle" aria-hidden="true"><span/><span/><span/><span/></div>
      <svg viewBox="0 0 416 352" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${id}-aura`}><stop stopColor="#6cddc7" stopOpacity=".48"/><stop offset="1" stopColor="#48bea5" stopOpacity="0"/></radialGradient>
          <linearGradient id={`${id}-metal`} x2="1" y2="1"><stop stopColor="#d9f7e6" stopOpacity=".83"/><stop offset=".48" stopColor="#419e9f" stopOpacity=".47"/><stop offset="1" stopColor="#262448" stopOpacity=".85"/></linearGradient>
        </defs>
        <circle cx="208" cy="176" r="135" fill={`url(#${id}-aura)`}/>
        <circle cx="208" cy="176" r="155" fill="none" stroke="#496462" strokeDasharray="1 8" opacity=".68"/>
        {orbits.filter(orbit=>!orbit.front).map(orbit=><path key={orbit.key} data-orbit="back" d={orbit.path} fill="none" stroke={orbit.colour} strokeWidth="1" opacity=".35" strokeDasharray="3 5"/>)}
        {renderNodes(false)}
        {faces.map((face,i)=><path key={face.join('-')} d={line(face.map(v=>points[v]))+' Z'} fill={`url(#${id}-metal)`} fillOpacity={.34+i*.045} stroke="#a7e3da" strokeOpacity={.24+i*.045} strokeWidth="1"/>)}
        <rect x="127" y="156" width="162" height="41" rx="9" fill="#102021" fillOpacity=".94" stroke="#93dcc6" strokeOpacity=".65"/>
        <text className="signal-core-title" x="208" y="183" textAnchor="middle" fill="#edffef">E.T. AGENT</text>
        {orbits.filter(orbit=>orbit.front).map(orbit=><g key={orbit.key} data-orbit="front"><path d={orbit.path} fill="none" stroke={orbit.colour} strokeWidth="6" opacity=".15"/><path d={orbit.path} fill="none" stroke={orbit.colour} strokeWidth="1.8" opacity=".94"/></g>)}
        {renderNodes(true)}
      </svg>
      <span className="signal-axis" aria-hidden="true">XYZ / 03</span>
    </div>
    <figcaption id={`${id}-caption`} className="signal-caption">
      <div className="signal-credit">
        <img src={portrait} alt="" width="58" height="58" fetchPriority="high"/>
        <div><strong>E.T. Agent</strong><small>Fictional demo · no live tools</small></div>
      </div>
      <div role="group" aria-label="Orbit controls" className="signal-controls">
        {reduced && motion === 'system' && <small className="signal-motion-note">Rotation off</small>}
        <button type="button" aria-label={rotating ? 'Pause rotation' : 'Play rotation'} onClick={() => setMotion(rotating ? 'pause' : 'play')}>{rotating ? 'Pause' : 'Play'}</button>
        <button type="button" onClick={() => { setMotion('pause'); setAngle(initialAngle) }} aria-label="Reset rotation">Reset</button>
      </div>
      <div className="signal-demo" ref={demoPanel}>
        <div className="signal-demo-status">
          <p ref={demoHeading} tabIndex={-1} aria-describedby={`${id}-description`} className="signal-demo-label"><span>{step === 0 ? 'DEMO' : `${step} / 4`}</span> {demo.label}</p>
          <p id={`${id}-description`}>{demo.description}</p>
        </div>
        <div className="signal-demo-actions">
          {step === 3 ? <>
            <button type="button" className="signal-demo-reset" onClick={() => moveDemo(0)}>Cancel demo</button>
            <button type="button" onClick={() => moveDemo(4)}>Approve in demo</button>
          </> : <>
            {demo.action && <button type="button" key={step} onClick={() => moveDemo(step + 1)}>{demo.action}</button>}
            {step > 0 && <button type="button" className="signal-demo-reset" onClick={() => moveDemo(0)}>Restart demo</button>}
          </>}
          <button
            type="button"
            className="signal-demo-reset signal-demo-sound"
            title="Play the startup music and enable demo tones"
            aria-pressed={soundOn}
            aria-describedby={soundIssue ? `${id}-sound-unavailable` : undefined}
            disabled={soundIssue === 'unsupported'}
            onClick={toggleSound}
          >
            {soundIssue === 'retry' ? 'Retry sound' : 'Demo sound'} <span aria-hidden="true">{soundOn ? 'On' : 'Off'}</span>
          </button>
        </div>
        {soundIssue && <p id={`${id}-sound-unavailable`} role="status">{
          soundIssue === 'retry'
            ? 'Sound could not start. Try again or continue without sound.'
            : 'This browser does not support demo sound. You can still use the demo.'
        }</p>}
      </div>
    </figcaption>
  </figure>
}
