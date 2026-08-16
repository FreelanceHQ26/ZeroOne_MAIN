import Jimp from 'jimp';
import path from 'path';

async function removeBackground() {
  const imagePath = path.join(process.cwd(), 'public', 'splash-logo.png');
  console.log('Processing:', imagePath);
  const image = await Jimp.read(imagePath);
  
  // Tolerance for "black" (0-255)
  const threshold = 15; 
  
  image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
    const red = this.bitmap.data[idx + 0];
    const green = this.bitmap.data[idx + 1];
    const blue = this.bitmap.data[idx + 2];
    
    // If pixel is very dark, make it transparent
    if (red < threshold && green < threshold && blue < threshold) {
      this.bitmap.data[idx + 3] = 0; // Alpha channel to 0
    }
  });

  await image.writeAsync(imagePath);
  console.log('Background removed!');
}

removeBackground().catch(console.error);
