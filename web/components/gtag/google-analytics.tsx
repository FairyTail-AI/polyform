"use client"

import Script from "next/script";
import {env} from "@/env.mjs";

const GoogleAnalytics = () => {
  return (
    <>
      <Script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${env.NEXT_PUBLIC_GTAG}`}
      />
      <Script id=''>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          
          gtag('config', '${env.NEXT_PUBLIC_GTAG}');
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;