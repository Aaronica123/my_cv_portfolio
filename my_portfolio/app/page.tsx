import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Beyond from '@/components/Beyond';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ProfileImage from '@/components/ProfileImage';
export default function Home(): React.JSX.Element {
  return (
    <>
      <Navbar />
      <ProfileImage/>
      <main><Hero /></main>
      <Ticker />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Beyond />
      <Contact />
      <Footer />
    </>
  );
}