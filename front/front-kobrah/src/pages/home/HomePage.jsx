import AboutPreview from './AboutPreview'
import ClaimSteps from './ClaimSteps'
import CompanyVideo from './CompanyVideo'
import HeroSection from './HeroSection'
import QuickServices from './QuickServices'
import ServicesTabs from './ServicesTabs'
import StatsBand from './StatsBand'
import WhyUs from './WhyUs'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickServices />
      <AboutPreview />
      <CompanyVideo />
      <ServicesTabs />
      <StatsBand />
      <WhyUs />
      <ClaimSteps />
    </>
  )
}
