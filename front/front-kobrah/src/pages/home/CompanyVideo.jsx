import { useRef, useState } from 'react'
import Bars from '../../components/ui/Bars'
import Icon from '../../components/ui/Icon'
import Reveal from '../../components/ui/Reveal'
import SectionHead from '../../components/ui/SectionHead'
import './CompanyVideo.css'

// Not part of the build: upload the file to the hosting as public_html/videos/company.mp4
const VIDEO_SRC = '/videos/company.mp4'

/** Company film behind a play button; the section hides itself if the video file is missing. */
export default function CompanyVideo() {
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
        <SectionHead
          kicker="فيديو تعريفي"
          title="تعرّف على"
          highlight="العربية الكبرى"
          lead="نبذة مرئية عن الشركة وخدماتها للأفراد والشركات."
        />
        <Reveal className="video-frame" type="zoom">
          <video
            ref={videoRef}
            src={`${VIDEO_SRC}#t=0.1`}
            preload="metadata"
            playsInline
            controls={started}
            onPlay={() => setStarted(true)}
            onError={() => setFailed(true)}
            aria-label="فيديو تعريفي بشركة العربية الكبرى للتأمين المساهمة"
          />
          {!started && (
            <button type="button" className="video-play" onClick={play}>
              <span className="video-play-ico">
                <Icon name="play" />
              </span>
              <span className="video-play-label">شاهد الفيديو</span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  )
}
