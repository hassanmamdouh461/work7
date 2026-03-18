import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface Img {
  src: string
  title: string
  subtitle: string
}

const IMAGES: Img[] = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&q=60', title: 'Alpine Peaks', subtitle: 'Landscape · 2025' },
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=60', title: 'Tropical Shore', subtitle: 'Escape · 2025' },
  { src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=500&auto=format&fit=crop&q=60', title: 'Waterfall', subtitle: 'Power · 2025' },
  { src: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=500&auto=format&fit=crop&q=60', title: 'Tropical Beach', subtitle: 'Paradise · 2025' },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&auto=format&fit=crop&q=60', title: 'Foggy Forest', subtitle: 'Mystery · 2025' },
  { src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&auto=format&fit=crop&q=60', title: 'Lake Reflection', subtitle: 'Serenity · 2025' },
  { src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=500&auto=format&fit=crop&q=60', title: 'Golden Meadow', subtitle: 'Warmth · 2025' },
  { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop&q=60', title: 'Mountain Vista', subtitle: 'Nature · 2025' },
  { src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&auto=format&fit=crop&q=60', title: 'Forest Path', subtitle: 'Journey · 2025' },
  { src: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&auto=format&fit=crop&q=60', title: 'Lake Sunset', subtitle: 'Tranquil · 2025' },
  { src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=500&auto=format&fit=crop&q=60', title: 'Ocean Cliff', subtitle: 'Edge · 2025' },
  { src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=500&auto=format&fit=crop&q=60', title: 'Valley View', subtitle: 'Expanse · 2025' },
  { src: 'https://images.unsplash.com/photo-1414609245224-afa02bfb3fda?w=500&auto=format&fit=crop&q=60', title: 'Misty Mountains', subtitle: 'Calm · 2025' },
  { src: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=500&auto=format&fit=crop&q=60', title: 'Northern Lights', subtitle: 'Wonder · 2025' },
  { src: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=500&auto=format&fit=crop&q=60', title: 'Canyon View', subtitle: 'Grand · 2025' },
]

// Larger thumbnails - horizontal/landscape orientation
const TW = 320  // Width bigger than height
const TH = 200  // Height smaller for landscape
const TG = 20   // Gap
const HERO_IDX = 2  // Left side image for zoom
const HERO_CTR = HERO_IDX * (TW + TG) + TW / 2

const P1 = 0.08  // Text fades, strip starts rising
const P2 = 0.18  // Strip centered, hero starts zoom  
const P3 = 0.38  // Hero fully zoomed - extended for full screen
const P4 = 0.42  // Hero stays at full screen before fading

function ScrubImage({ img, idx, sv }: { img: Img; idx: number; sv: MotionValue<number> }) {
  // 3 images after hero, moving from RIGHT to LEFT
  const seg = (1 - P4) / 3  // Start after P4 (when hero fades)
  const mid = P4 + idx * seg + seg / 2
  // Movement: RIGHT to LEFT (100vw -> 0 -> -100vw)
  const x = useTransform(sv, [mid - seg * 0.7, mid - seg * 0.08, mid + seg * 0.08, mid + seg * 0.7], ['100vw', '0vw', '0vw', '-100vw'])
  const opacity = useTransform(sv, [mid - seg * 0.5, mid - seg * 0.04, mid + seg * 0.04, mid + seg * 0.5], [0, 1, 1, 0])
  const textY = useTransform(sv, [mid - seg * 0.3, mid], ['30px', '0px'])

  return (
    <motion.div 
      style={{ 
        position: 'absolute', 
        inset: 0, 
        x, 
        opacity, 
        zIndex: 30, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0 10vw',
        pointerEvents: 'none' 
      }}
    >
      {/* Image on left */}
      <img
        src={img.src}
        alt={img.title}
        draggable={false}
        style={{ 
          width: 'clamp(300px, 40vw, 520px)', 
          height: 'clamp(360px, 52vh, 580px)', 
          objectFit: 'cover', 
          borderRadius: 6, 
          boxShadow: '0 50px 120px rgba(0,0,0,0.65)' 
        }}
      />
      
      {/* Text on right */}
      <motion.div 
        style={{ 
          maxWidth: '400px', 
          textAlign: 'left',
          y: textY,
        }}
      >
        <p style={{ 
          fontFamily: "'Playfair Display',serif", 
          fontStyle: 'italic', 
          fontSize: 'clamp(26px, 2.8vw, 44px)', 
          color: 'rgba(255,255,255,0.92)',
          lineHeight: 1.25,
        }}>
          {img.title}
        </p>
        <p style={{ 
          fontFamily: "'Inter',sans-serif", 
          fontSize: 10, 
          letterSpacing: '0.28em', 
          textTransform: 'uppercase', 
          color: 'rgba(255,255,255,0.38)',
          marginTop: 18,
        }}>
          {img.subtitle}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function EditorialGallery() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: sv } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })

  const bg = useTransform(sv, [P2, P3], ['#e9e9e4', '#111111'])
  const headerFade = useTransform(sv, [0, 0.1], [1, 0])
  const editionColor = useTransform(sv, [P2, P3], ['#1a1a1a', '#ffffff'])

  const textY = useTransform(sv, [0, P1], ['0vh', '-24vh'])
  const textOpacity = useTransform(sv, [0, 0.05], [1, 0])

  // Strip: rises from below, scrolls RIGHT continuously, exits top
  const stripY = useTransform(sv, 
    [0,      P1,     P2,      P3,      P3 + 0.15],
    ['100vh', '15vh', '-10vh', '-50vh', '-150vh']
  )
  const stripRotate = '-10deg'
  
  // ALWAYS moves LEFT to RIGHT (values go from negative to positive)
  // This keeps consistent visual direction throughout scroll
  const stripX = useTransform(sv, 
    [0,        P1,      P2,      P3],
    ['-100vw', '-60vw', '-30vw', '0vw']  // Always increasing = always moving right
  )

  const otherOpacity = useTransform(sv, [P2, P2 + 0.05], [1, 0])
  
  // Hero: zooms from strip position to fill entire screen
  // Image is 320x200, need to cover 100vw x 100vh
  // For 1920x1080 screen: scaleX = 1920/320 = 6, scaleY = 1080/200 = 5.4
  // Use scale ~6 to ensure full coverage on most screens
  const heroScale = useTransform(sv, [P2, P3, P4], [1, 6, 6])
  // Counter-rotate to straighten (strip is -10deg)
  const heroRotate = useTransform(sv, [P2, P3], ['0deg', '10deg'])
  // Move to center of screen - accounting for strip position and movement
  const heroY = useTransform(sv, [P2, P3, P4, P4 + 0.08], ['0vh', '50vh', '50vh', '50vh'])
  const heroX = useTransform(sv, [P2, P3, P4, P4 + 0.08], ['0vw', '45vw', '45vw', '-100vw'])

  return (
    <div ref={trackRef} className="relative h-[700vh]">
      <motion.div style={{ backgroundColor: bg }} className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-[100] px-12 pt-7">
          <div className="relative flex items-start justify-between">
            <motion.span style={{ color: editionColor }} className="font-['Playfair_Display'] text-[17px] font-bold uppercase tracking-[0.14em]">ÉDITION</motion.span>
            <motion.div style={{ opacity: headerFade }} className="absolute left-1/2 -translate-x-1/2 text-center">
              <p className="mb-1 font-['Inter'] text-[9px] uppercase tracking-[0.35em] text-[#888]">THE VISUAL ESSAYS</p>
              <h1 className="font-['Playfair_Display'] text-[clamp(18px,2.2vw,30px)] font-bold uppercase tracking-[0.07em] text-[#1a1a1a]">THE LIVING ARCHIVE</h1>
            </motion.div>
            <motion.div style={{ opacity: headerFade }} className="flex items-center gap-8 font-['Inter'] text-[10px] uppercase tracking-[0.22em] text-[#555]">
              <span>STORIES</span><span>ABOUT</span><span>CONTACT</span><span>SEARCH</span>
            </motion.div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="max-w-[1100px] px-[6vw] text-center">
            <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(20px,2.2vw,34px)', lineHeight: 1.65, color: '#1a1a1a' }}>
              Fragments of thought arranged in sequence <em>become patterns</em>—and patterns, over time, become the quiet grammar of a life examined.
            </p>
          </motion.div>
        </div>

        <motion.div 
          style={{ 
            x: stripX, 
            y: stripY, 
            rotate: stripRotate, 
            transformOrigin: 'center center',
            top: '50%',
            marginTop: '-90px',
          }}
          className="absolute left-0 z-20 flex gap-[14px]"
        >
          {IMAGES.map((img, i) => {
            const isHero = i === HERO_IDX
            return (
              <motion.div
                key={`${img.src}-${i}`}
                style={{ 
                  opacity: isHero ? 1 : otherOpacity,
                  scale: isHero ? heroScale : 1,
                  y: isHero ? heroY : 0,
                  x: isHero ? heroX : 0,
                  rotate: isHero ? heroRotate : 0,
                  transformOrigin: 'center center',
                  width: TW,
                  height: TH,
                  zIndex: isHero ? 50 : 1,
                }}
                className="relative shrink-0 overflow-hidden shadow-xl"
              >
                <img src={img.src} alt={img.title} draggable={false} className="h-full w-full object-cover" />
                {!isHero && <div className="absolute inset-0 bg-black/5" />}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Hero caption - removed per user request */}

        {/* 3 scrub images after hero - moving RIGHT to LEFT */}
        {IMAGES.slice(HERO_IDX + 1, HERO_IDX + 4).map((img, i) => (
          <ScrubImage key={`scrub-${i}`} img={img} idx={i} sv={sv} />
        ))}
      </motion.div>
    </div>
  )
}
