
import { useState } from "react";

export default function useRandomImage(images = []) {
  const [selectedImage] = useState(() => {
    if (!images.length) return null;

    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
  });

  return selectedImage;
}
