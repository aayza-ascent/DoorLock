import React, { useState } from 'react';
import { Image, TouchableOpacity, StyleSheet } from 'react-native';
import { cuteGraphics } from './image_paths';

const imageFolders: Record<string, any[]> = {
  cuteGraphics,
  // you can add more folders later
};

export default function RandomImageComponent({
  folder = 'cuteGraphics',
  size = 500,
  onPress,
}: {
  folder: string;
  size?: number;
  onPress?: (newImage: any) => void;
}) {
  const [currentImage, setCurrentImage] = useState(() =>
    getRandomImage(folder),
  );

  function getRandomImage(folderName: string) {
    const images = imageFolders[folderName] || cuteGraphics;
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
  }

  function handlePress() {
    const newImage = getRandomImage(folder);
    setCurrentImage(newImage);
    console.log(newImage);
    if (onPress) onPress(newImage);
  }

  return (
    <TouchableOpacity onPress={handlePress}>
      <Image
        source={currentImage}
        style={[styles.image, { width: size, height: size }]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    resizeMode: 'contain',
    margin: 10,
  },
});
