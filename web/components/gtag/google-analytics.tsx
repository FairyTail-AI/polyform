import Script from "next/script";
import {env} from "@/env.mjs";

const GoogleAnalytics = () => {
  const GTAG = env.GTAG;

  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GTAG}`}
      />
      <Script id=''>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          
          gtag('config', '${GTAG}');
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;