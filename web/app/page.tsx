import {B2BSuite, FAQ, Feature, Footer, Header, Hero, UseCases} from "@/components/landing";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      {/*<Stats />           /!* Social proof early *!/*/}
      <Feature />         {/* Core value proposition */}
      <UseCases />        {/* Show versatility */}
      <B2BSuite />        {/* Enterprise features */}
      {/*<Testimonials />    /!* Customer validation *!/*/}
      {/*<PricingCTA />      /!* Clear next steps *!/*/}
      <FAQ />             {/* Address concerns */}
      <Footer />
    </>
  );
}
