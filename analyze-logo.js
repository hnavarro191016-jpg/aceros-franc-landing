const { Jimp } = require('jimp');

async function analyzeLogo() {
  try {
    const image = await Jimp.read('public/logo.png');
    
    // Check if the image has transparency in the corners
    const pixels = [
      image.getPixelColor(0, 0),
      image.getPixelColor(image.bitmap.width - 1, 0),
      image.getPixelColor(0, image.bitmap.height - 1)
    ];
    
    pixels.forEach((p, i) => {
      const r = (p >> 24) & 255;
      const g = (p >> 16) & 255;
      const b = (p >> 8) & 255;
      const a = p & 255;
      console.log(`Pixel ${i}: rgba(${r}, ${g}, ${b}, ${a})`);
    });
  } catch (err) {
    console.error('Error analyzing image:', err);
  }
}

analyzeLogo();
