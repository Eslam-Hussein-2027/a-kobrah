import { useRef, useState } from 'react'
import Bars from '../../components/ui/Bars'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import { useCopy } from '../../i18n/language'
import './CompanyVideo.css'

// Not part of the build: upload the file to the hosting as public_html/videos/company.mp4
const VIDEO_SRC = '/videos/company.mp4'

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

/** Company film behind a play button; the section hides itself if the video file is missing. */
export default function CompanyVideo() {
  const copy = useCopy(COPY)
  const videoRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  if (failed) return null

  const play = () => {
    setStarted(true)
    videoRef.current?.play().catch(() => {})
  }

  return (
    <section className="section video-section">
      <Bars white />
      <div className="container">
        <SectionHead kicker={copy.kicker} title={copy.title} highlight={copy.highlight} lead={copy.lead} />
        <Reveal className="video-frame" type="zoom">
          <video
            ref={videoRef}
            src={`${VIDEO_SRC}#t=0.1`}
            preload="metadata"
            playsInline
            controls={started}
            onPlay={() => setStarted(true)}
            onError={() => setFailed(true)}
            aria-label={copy.label}
          />
          {!started && (
            <button type="button" className="video-play" onClick={play}>
              <span className="video-play-ico">
                <Icon name="play" />
              </span>
              <span className="video-play-label">{copy.play}</span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  )
}
