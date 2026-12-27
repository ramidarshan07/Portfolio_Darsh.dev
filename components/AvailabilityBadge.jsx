import {useEffect,useRef} from 'react'
import {useReducedMotion} from 'motion/react'
import styles from './AvailabilityBadge.module.css'

const DECAGON_POINTS=Array.from({length:10},(_,i)=>{
  const angle=(-90+i*36)*Math.PI/180
  return `${(100+52*Math.cos(angle)).toFixed(2)},${(100+52*Math.sin(angle)).toFixed(2)}`
}).join(' ')

const RAYS=Array.from({length:8},(_,i)=>i*45)

function Asterisk({cx,cy,r=6.8}){
  return <g transform={`translate(${cx} ${cy})`} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
    {RAYS.map(deg=><line key={deg} x1="0" y1={-r} x2="0" y2={r} transform={`rotate(${deg})`}/>)}
  </g>
}

export default function AvailabilityBadge(){
  const ringRef=useRef(null)
  const animRef=useRef(null)
  const frameRef=useRef(null)
  const reduced=useReducedMotion()

  useEffect(()=>{
    const el=ringRef.current
    if(!el||reduced)return
    const anim=el.animate(
      [{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],
      {duration:20000,iterations:Infinity,easing:'linear'}
    )
    animRef.current=anim
    return ()=>{
      if(frameRef.current)cancelAnimationFrame(frameRef.current)
      anim.cancel()
      animRef.current=null
    }
  },[reduced])

  function rampSpeed(target){
    const anim=animRef.current
    if(!anim)return
    if(frameRef.current)cancelAnimationFrame(frameRef.current)
    const start=anim.playbackRate
    const t0=performance.now()
    const dur=360
    function tick(now){
      const p=Math.min(1,(now-t0)/dur)
      const eased=1-(1-p)**3
      anim.playbackRate=start+(target-start)*eased
      if(p<1)frameRef.current=requestAnimationFrame(tick)
    }
    frameRef.current=requestAnimationFrame(tick)
  }

  return <a
    href="#contact"
    className={styles.badge}
    aria-label="Available for the right team — Contact me"
    onMouseEnter={()=>rampSpeed(4.5)}
    onMouseLeave={()=>rampSpeed(1)}
    onFocus={()=>rampSpeed(4.5)}
    onBlur={()=>rampSpeed(1)}
  >
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="hero-badge-top" d="M 100,176 a 76,76 0 1,1 0,-152 a 76,76 0 1,1 0,152"/>
        <path id="hero-badge-bottom" d="M 100,24 a 76,76 0 1,1 0,152 a 76,76 0 1,1 0,-152"/>
      </defs>
      <g ref={ringRef} className={styles.ring}>
        <text className={styles.text}>
          <textPath href="#hero-badge-top" startOffset="50%" textAnchor="middle">
            AVAILABLE FOR THE RIGHT TEAM
          </textPath>
        </text>
        <text className={styles.text}>
          <textPath href="#hero-badge-bottom" startOffset="50%" textAnchor="middle">
            AHMEDABAD GMT+5:30
          </textPath>
        </text>
        <Asterisk cx={173} cy={121}/>
        <Asterisk cx={27} cy={121}/>
      </g>
      <polygon points={DECAGON_POINTS} className={styles.shape}/>
      <g className={styles.arrow}>
        <path
          d="M 88,112 L 112,88 M 91,88 L 112,88 L 112,109"
          fill="none"
          stroke="#121212"
          strokeWidth="9.5"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
      </g>
    </svg>
  </a>
}
