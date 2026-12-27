import {useLayoutEffect,useRef} from 'react'
import Image from 'next/image'
import {motion,useMotionValue,useScroll,useTransform} from 'motion/react'
import {Terminal,Braces,Globe} from 'lucide-react'
import {SiReact} from 'react-icons/si'
import {about} from '../app/content'
import styles from './About.module.css'

export const marks=[
  <path key="spark" d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/>,
  <g key="flower">{[[12,6],[6,12],[18,12],[12,18]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="6"/>)}</g>,
  <path key="split" d="M11 0A12 12 0 0 0 0 11H11ZM13 0A12 12 0 0 1 24 11H13ZM0 13A12 12 0 0 0 11 24V13ZM13 24A12 12 0 0 0 24 13H13Z"/>
]

function PopIcon({children,progress,start,end}){
  const peak=start+(end-start)*.36
  const hold=start+(end-start)*.58
  const opacity=useTransform(progress,[start,start+(end-start)*.22],[0,1])
  const scale=useTransform(progress,[start,peak,hold,end],[.15,2.4,2.15,1])
  const rotate=useTransform(progress,[start,peak,end],[-180,-12,0])
  const y=useTransform(progress,[start,peak,hold,end],[12,-6,-4,0])
  return <motion.i aria-hidden="true" style={{opacity,scale,rotate,y}}>{children}</motion.i>
}

function Word({text,progress,start,end}){
  const opacity=useTransform(progress,[start,end],[0,1])
  return <motion.span style={{opacity}}>{text}</motion.span>
}

function Sentence({text,index,progress}){
  const slot=0.16
  const iconStart=0.40+index*slot
  const iconEnd=iconStart+0.09
  const textStart=iconEnd-0.005
  const textEnd=iconStart+slot
  const words=text.split(' ')
  const wordStep=(textEnd-textStart)/words.length

  return <span className={styles.sentence}>
    <PopIcon progress={progress} start={iconStart} end={iconEnd}>
      <svg viewBox="0 0 24 24" fill="currentColor">{marks[index%marks.length]}</svg>
    </PopIcon>{'\u00a0'}
    {words.map((word,i)=><Word
      key={i}
      text={word+(i<words.length-1?' ':'')}
      progress={progress}
      start={textStart+i*wordStep}
      end={Math.min(textEnd,textStart+(i+1.8)*wordStep)}
    />)}
    {index===about.length-1&&<>{' '}<PopIcon progress={progress} start={0.88} end={0.97}>
      <Globe strokeWidth={1.4}/>
    </PopIcon></>}
    {' '}
  </span>
}

export default function About(){
  const section=useRef(null)
  const stage=useRef(null)
  const title=useRef(null)
  const {scrollYProgress:progress}=useScroll({target:section,offset:['start start','end end']})
  const origin=useMotionValue({x:0,y:0,scale:1})

  // Measure the untransformed title slot only when the layout changes.
  useLayoutEffect(()=>{
    function measure(){
      const frame=stage.current.getBoundingClientRect()
      const slot=title.current.getBoundingClientRect()
      origin.set({
        x:frame.left+frame.width/2-slot.left-slot.width/2,
        y:frame.top+frame.height/2-slot.top-slot.height/2,
        scale:Math.min(frame.width*.83/slot.width,frame.height*.32/slot.height)
      })
    }
    measure()
    const observer=new ResizeObserver(measure)
    observer.observe(stage.current)
    observer.observe(title.current)
    return ()=>observer.disconnect()
  },[origin])

  const center=useTransform(progress,[.05,.31],[1,0],{ease:t=>t*t*(3-2*t)})
  const x=useTransform(()=>origin.get().x*center.get())
  const y=useTransform(()=>origin.get().y*center.get())
  const scale=useTransform(()=>1+(origin.get().scale-1)*center.get())
  const slide=useTransform(progress,[.29,.51],['105%','0%'],{ease:t=>1-(1-t)**3})
  const opacity=useTransform(progress,[.29,.46],[0,1])
  const zoom=useTransform(progress,[.29,.51],[.78,1])

  return <section ref={section} id="about" className={styles.story} aria-labelledby="about-heading">
    <div className={styles.stage} ref={stage}>
      <div className={'wrap '+styles.layout}>
        <div ref={title} className={styles.slot}>
          <motion.h2 id="about-heading" style={{x,y,scale}}>About Me.</motion.h2>
        </div>
        <motion.div className={styles.art} style={{x:slide,scale:zoom,opacity}}>
          <Image src="/about.webp" alt="Darshan sitting cross-legged with his laptop" fill unoptimized/>
          <div className={styles.floaters} aria-hidden="true">
            <span><Terminal/></span>
            <span><Braces/></span>
            <span><SiReact/></span>
          </div>
          <svg aria-hidden="true" viewBox="0 0 60 60"><path d="M9 39 1 13M24 36 34 4M36 47 57 29" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
        </motion.div>
        <p className={styles.copy}>
          {about.map((text,index)=><Sentence key={text} {...{text,index,progress}}/>)}
        </p>
      </div>
      <motion.div aria-hidden="true" className={styles.track} style={{scaleX:progress}}/>
    </div>
  </section>
}
