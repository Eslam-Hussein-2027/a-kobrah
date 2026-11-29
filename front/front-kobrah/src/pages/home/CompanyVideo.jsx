import { useRef, useState } from 'react'
import Bars from '../../components/ui/Bars'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import { useCopy } from '../../i18n/language'
import './CompanyVideo.css'

// Not part of the build: upload the files to the hosting under public_html/videos/
const VIDEOS = ['/videos/company.mp4', '/videos/company-2.mp4']

const COPY = {
  ar: {
    kicker: 'فيديو تعريفي',
    title: 'تعرّف على',
    highlight: 'العربية الكبرى',
    lead: 'نبذة مرئية عن الشركة وخدماتها للأفراد والشركات.',
    label: 'فيديو تعريفي بشركة العربية الكبرى للتأمين المساهمة',
    play: 'شاهد الفيديو',
  },
  en: {
    kicker: 'Company Video',
    title: 'Get to know',
    highlight: 'Great Arabia',
    lead: 'A short visual introduction to the company and its services for individuals and businesses.',
    label: 'Introduction video about The Great Arabia Insurance Company',
    play: 'Watch the video',
  },
}

/** One film behind a play button. */
function VideoCard({ src, label, playLabel, delay, onPlay, onError }) {
  const videoRef = useRef(null)
  const [started, setStarted] = useState(false)

  const play = () => {
    setStarted(true)
    videoRef.current?.play().catch(() => {})
  }

  return (
    <Reveal className="video-frame" type="zoom" delay={delay}>
      <video
        ref={videoRef}
        src={`${src}#t=0.1`}
        preload="metadata"
        playsInline
        controls={started}
        onPlay={(event) => {
          setStarted(true)
          onPlay(event.currentTarget)
        }}
        onError={() => onError(src)}
        aria-label={label}
      />
      {!started && (
        <button type="button" className="video-play" onClick={play}>
          <span className="video-play-ico">
            <Icon name="play" />
          </span>
          <span className="video-play-label">{playLabel}</span>
        </button>
      )}
    </Reveal>
  )
}

/** Company films side by side; a missing file drops out, and the section hides if none load. */
export default function CompanyVideo() {
  const copy = useCopy(COPY)
  const sectionRef = useRef(null)
  const [failed, setFailed] = useState([])
  const available = VIDEOS.filter((src) => !failed.includes(src))

  if (!available.length) return null

  // Only one film plays at a time.
  const pauseOthers = (current) =>
    sectionRef.current?.querySelectorAll('video').forEach((video) => video !== current && video.pause())

  return (
    <section className="section video-section" ref={sectionRef}>
      <Bars white />
      <div className="container">
        <SectionHead kicker={copy.kicker} title={copy.title} highlight={copy.highlight} lead={copy.lead} />
        <div className="video-grid">
          {available.map((src, index) => (
            <VideoCard
              key={src}
              src={src}
              label={available.length > 1 ? `${copy.label} (${index + 1})` : copy.label}
              playLabel={copy.play}
              delay={index * 120}
              onPlay={pauseOthers}
              onError={(missing) => setFailed((prev) => [...prev, missing])}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
