import {B2BSuite, FAQ, Features, Footer, Header, Hero, UseCases} from "@/components/landing";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      {/*<Stats />           /!* Social proof early *!/*/}
      <Features />         {/* Core value proposition */}
      <UseCases />        {/* Show versatility */}
      <B2BSuite />        {/* Enterprise features */}
      {/*<Testimonials />    /!* Customer validation *!/*/}
      {/*<PricingCTA />      /!* Clear next steps *!/*/}
      <FAQ />             {/* Address concerns */}
      <Footer />
    </>
  );
}
