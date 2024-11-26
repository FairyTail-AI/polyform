'use client';
import CreativeEditorSDK, { Configuration } from '@cesdk/cesdk-js';
import BackgroundRemovalPlugin from '@imgly/plugin-background-removal-web';
import { useEffect, useRef, useState } from 'react';
import { CE_SDK_KEY } from "@/lib/consts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const config: Configuration = {
  license: CE_SDK_KEY || process.env.NEXT_PUBLIC_LICENSE,
  // baseURL: 'https://cdn.img.ly/packages/imgly/cesdk-js/1.39.0/assets',
  callbacks: { onUpload: 'local' }
}

const CreativeEditor = () => {
  const cesdk_container = useRef(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [instance, setInstance] = useState<any>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!instance || !event.target.files?.[0]) return;

    const file = event.target.files[0];
    const imageUrl = URL.createObjectURL(file);

    try {
      // Reset the scene
      await instance.scene.loadFromURL('');

      // Add the image
      const image = await instance.asset.addFromURL(imageUrl);
      const imageBlock = await instance.block.create('image');
      await instance.block.setImage(imageBlock, image);

      // Set image position and size
      await instance.block.setFloat(imageBlock, 'x', 100);
      await instance.block.setFloat(imageBlock, 'y', 100);
      await instance.block.setFloat(imageBlock, 'width', 800);
      await instance.block.setFloat(imageBlock, 'height', 800);

      // Apply background removal
      await instance.block.setBackgroundRemoval(imageBlock, true);

      // Add text
      const textBlock = await instance.block.create('text');
      await instance.block.setText(textBlock, 'Your Text Here');
      
      // Set text position and properties
      await instance.block.setFloat(textBlock, 'x', 300);
      await instance.block.setFloat(textBlock, 'y', 400);
      await instance.block.setFloat(textBlock, 'width', 400);
      await instance.block.setString(textBlock, 'textAlign', 'center');
      await instance.block.setFloat(textBlock, 'fontSize', 48);

      // Set layer order
      await instance.block.setInt(textBlock, 'layer', 1);
    } catch (error) {
      console.error('Error processing image:', error);
    }
  };

  useEffect(() => {
    if (cesdk_container.current) {
      CreativeEditorSDK.create(cesdk_container.current, config).then(
        async (instance) => {
          setInstance(instance);
          
          instance.addDefaultAssetSources();
          instance.addDemoAssetSources({ sceneMode: 'Design' });
          await instance.addPlugin(BackgroundRemovalPlugin({
            ui: { locations: 'canvasMenu' },
            provider: {
              type: '@imgly/background-removal',
              configuration: {
                publicPath: 'https://cdn.img.ly/packages/imgly/background-removal-web/1.x/assets',
              }
            }
          }));

          await instance.createDesignScene();
        }
      );
    }
  }, []);

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Upload Image</Label>
              <div className="flex items-center gap-4">
                <Input
                  id="image-upload"
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button 
                  onClick={handleButtonClick}
                  className="w-full"
                >
                  Choose Image
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div
        ref={cesdk_container}
        className="w-full aspect-square max-w-[1200px] border rounded-lg shadow-sm"
      />
    </div>
  );
};

export default CreativeEditor;
