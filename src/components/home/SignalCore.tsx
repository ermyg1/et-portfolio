import { useId, useState } from 'react'
import './signal-core.css'

type Point = [number, number, number]
const TAU = Math.PI * 2
const initialAngle = -18
const turnStep = 18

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

export default function SignalCore({ portrait }: { portrait: string }) {
  const [angle, setAngle] = useState(initialAngle)
  const id = useId()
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
  return <figure className="signal" aria-labelledby="signal-caption">
    <div className="signal-head"><span><i/> ET / FIG. 01</span><span>ORBITAL STUDY</span></div>
    <div className="signal-field">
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
        <circle cx="208" cy="176" r="5" fill="#ebffbe"/>
        {orbits.filter(orbit=>orbit.front).map(orbit=><g key={orbit.key} data-orbit="front"><path d={orbit.path} fill="none" stroke={orbit.colour} strokeWidth="6" opacity=".15"/><path d={orbit.path} fill="none" stroke={orbit.colour} strokeWidth="1.8" opacity=".94"/></g>)}
        {renderNodes(true)}
      </svg>
      <span className="signal-axis" aria-hidden="true">XYZ / 03</span>
    </div>
    <figcaption id="signal-caption" className="signal-caption">
      <img src={portrait} alt="" width="58" height="58" fetchPriority="high"/>
      <div><strong>Signal Core</strong><small>Use the arrow buttons to rotate.</small></div>
      <div role="group" aria-label="Rotate Signal Core" className="signal-controls">
        <button type="button" onClick={()=>setAngle(value=>value-turnStep)} aria-label="Rotate left">←</button>
        <button type="button" onClick={()=>setAngle(value=>value+turnStep)} aria-label="Rotate right">→</button>
        <button type="button" onClick={()=>setAngle(initialAngle)} aria-label="Reset rotation">↺</button>
      </div>
      <output className="signal-reading" aria-live="polite">View: {((angle%360)+360)%360} degrees</output>
    </figcaption>
  </figure>
}
