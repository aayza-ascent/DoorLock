import React, { useState, useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import { cuteGraphics } from './image_paths';

const imageFolders: Record<string, any[]> = {
  cuteGraphics,
};

export default function RandomImageComponent({
  folder = 'cuteGraphics',
  size = 500,
  trigger,
}: {
  folder?: string;
  size?: number;
  trigger: any; // changes whenever lock toggles
}) {
  const [currentImage, setCurrentImage] = useState(() =>
    getRandomImage(folder),
  );

  function getRandomImage(folderName: string) {
    const images = imageFolders[folderName] || cuteGraphics;
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
  }

  useEffect(() => {
    // whenever trigger changes → pick new random image
    setCurrentImage(getRandomImage(folder));
  }, [folder, trigger]);

  return (
    <Image
      source={currentImage}
      style={[styles.image, { width: size, height: size }]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'contain',
    margin: 10,
  },
});
