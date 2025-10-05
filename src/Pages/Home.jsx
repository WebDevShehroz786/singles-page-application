import React from 'react'
import HeroCompnents from '../Components/UI/Home-components/Hero-compnents';
import Testimonials from '../Components/UI/Home-components/Testimonials';
import Hero from '../Components/UI/About-Components/Hero';
import Pricing from '../Components/UI/About-Components/Pricing';
import Step from '../Components/UI/Home-components/Step';
import CTA from '../Components/Shared/CTA';
import Form from '../Components/Shared/Form';
export default function Home() {
  return (
    <div>
      
               <HeroCompnents/>
        <Testimonials/>
        <Pricing/>
      <Hero/>
        <CTA/>
        <Step/>
        <Form/>
     
    </div>
  );
}
