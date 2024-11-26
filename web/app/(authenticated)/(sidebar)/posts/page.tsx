"use client"

import CreativeEditor from "@/components/creative-editor/CreativeEditor";

// import dynamic from 'next/dynamic';


// const CreativeEditorSDKWithNoSSR = dynamic(
//   () => import('@/components/creative-editor/CreativeEditor'),
//   {
//     ssr: false
//   }
// );


// // export default CreativeEditorSDKWithNoSSR;

export default function PostsPage() {

  // const image_src: ImageData | ArrayBuffer | Uint8Array | Blob | URL | string = "https://plus.unsplash.com/premium_photo-1664301771443-a6b2ceefe1fc?q=80&w=2968&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  //
  // useEffect(() => {
  //   // @ts-ignore
  //   imglyRemoveBackground(image_src).then((blob: Blob) => {
  //     // The result is a blob encoded as PNG. It can be converted to an URL to be used as HTMLImage.src
  //     const url = URL.createObjectURL(blob);
  //
  //     console.log("url", url)
  //   })
  // }, []);


  return (
    <div>
      <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
        Posts
      </h1>

      <div>
        <CreativeEditor />
      </div>
    </div>
  )
}