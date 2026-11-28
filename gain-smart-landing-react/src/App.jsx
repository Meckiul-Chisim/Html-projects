import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TrustBar from './components/TrustBar.jsx';
import Inside from './components/Inside.jsx';
import Approach from './components/Approach.jsx';
import Steps from './components/Steps.jsx';
import Pricing from './components/Pricing.jsx';
import Faq from './components/Faq.jsx';
import FinalCta from './components/FinalCta.jsx';
import Footer from './components/Footer.jsx';
import MobileBuy from './components/MobileBuy.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Inside />
        <Approach />
        <Steps />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBuy />
    </>
  );
}
