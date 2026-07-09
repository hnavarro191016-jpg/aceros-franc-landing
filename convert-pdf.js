const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');
const { createCanvas } = require('canvas');

const pdfPath = './Documentacion/LOGO MATERIALES Y ACEROS FRANC(1).pdf';
const pngPath = './public/logo.png';

async function convertPdfToPng() {
  try {
    const data = new Uint8Array(fs.readFileSync(pdfPath));
    const loadingTask = pdfjsLib.getDocument(data);
    const pdfDocument = await loadingTask.promise;
    console.log('PDF loaded, pages: ' + pdfDocument.numPages);
    
    const pageNumber = 1;
    const page = await pdfDocument.getPage(pageNumber);
    
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = createCanvas(viewport.width, viewport.height);
    const context = canvas.getContext('2d');
    
    const renderContext = {
      canvasContext: context,
      viewport: viewport,
    };
    
    await page.render(renderContext).promise;
    
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(pngPath, buffer);
    console.log('Logo converted successfully and saved to ' + pngPath);
  } catch (error) {
    console.error('Error converting PDF:', error);
  }
}

convertPdfToPng();
