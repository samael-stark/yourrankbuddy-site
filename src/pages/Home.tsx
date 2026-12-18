import { Hero } from '../sections/Hero';
import { Stats } from '../sections/Stats';
import { About } from '../sections/About';
import { Services } from '../sections/Services';
import { Industries } from '../sections/Industries';
import { Work } from '../sections/Work';
import { Process } from '../sections/Process';
import { Experience } from '../sections/Experience';
import { Tools } from '../sections/Tools';
import { Testimonials } from '../sections/Testimonials';
import { Contact } from '../sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Industries />
      <Work />
      <Process />
      <Experience />
      <Tools />
      <Testimonials />
      <Contact />
    </>
  );
}
