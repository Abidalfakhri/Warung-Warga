import { SiteFooter, SiteHeader } from '../ui.jsx'
import useTitle from '../useTitle.js'
import Hero from '../landing/Hero.jsx'
import Problems from '../landing/Problems.jsx'
import Program from '../landing/Program.jsx'
import HowItWorks from '../landing/HowItWorks.jsx'
import Showcase from '../landing/Showcase.jsx'
import Learning from '../landing/Learning.jsx'
import Compare from '../landing/Compare.jsx'
import Principles from '../landing/Principles.jsx'
import Faq from '../landing/Faq.jsx'
import Cta from '../landing/Cta.jsx'

export default function Landing() {
  useTitle()
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <Hero />
        <Problems />
        <Program />
        <HowItWorks />
        <Showcase />
        <Learning />
        <Compare />
        <Principles />
        <Faq />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  )
}
