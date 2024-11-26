"use client";

import { setup } from "@loomhq/record-sdk";
import { isSupported } from "@loomhq/record-sdk/is-supported";
import { oembed } from "@loomhq/loom-embed";
import { useEffect, useState } from "react";
import {Button} from "@/components/ui/button";

const PUBLIC_APP_ID = "0083e234-7f91-4170-988e-4cd7fcddf766";
const BUTTON_ID = "loom-record-sdk-button";

export default function LoomApp() {
  const [isLoading, setIsLoading] = useState(true);

  const [videoHTML, setVideoHTML] = useState("");

  useEffect(() => {
    async function setupLoom() {
      const { supported, error } = await isSupported();

      if (!supported) {
        console.warn(`Error setting up Loom: ${error}`);
        return;
      }

      const button = document.getElementById(BUTTON_ID);

      if (!button) {
        return;
      }

      const { configureButton } = await setup({
        publicAppId: PUBLIC_APP_ID,
      });

      const sdkButton = configureButton({ element: button });

      sdkButton.on("insert-click", async (video) => {
        const { html } = await oembed(video.sharedUrl, { width: 400 });
        setVideoHTML(html);
      });

      setIsLoading(false);
    }

    setupLoom();
  }, []);


  const a = {}

  // @ts-ignore
  console.log(a.b)

  return (
    <>
      <Button id={BUTTON_ID} disabled={isLoading}>
        Record
      </Button>
      <div dangerouslySetInnerHTML={{ __html: videoHTML }}></div>
    </>
  );
}