const i18n = {
  "en-US": {
    title: "Image Grayscale & Binary",
    choose: "Choose an image",
    sample: "Use sample image",
    process: "Process",
    method: "Method",
    block: "Block size",
    C: "C",
    original: "Original",
    grayscale: "Grayscale (0–255)",
    binary: "Binary (0 / 255)",
    downloadGray: "Download Grayscale",
    downloadBinary: "Download Binary",
    saved: "Saved",
    errorLoad: "Could not load image",
    methodAdaptive: "Adaptive Gaussian",
    methodOtsu: "Otsu"
  },
  "pt-BR": {
    title: "Imagem Cinza & Binária",
    choose: "Escolher imagem",
    sample: "Usar imagem de exemplo",
    process: "Processar",
    method: "Método",
    block: "Tamanho do bloco",
    C: "C",
    original: "Original",
    grayscale: "Cinza (0–255)",
    binary: "Binária (0 / 255)",
    downloadGray: "Baixar Cinza",
    downloadBinary: "Baixar Binária",
    saved: "Salvo",
    errorLoad: "Não foi possível carregar a imagem",
    methodAdaptive: "Gaussiano Adaptativo",
    methodOtsu: "Otsu"
  },
  "es-ES": {
    title: "Imagen Escala de Grises & Binaria",
    choose: "Elegir imagen",
    sample: "Usar imagen de ejemplo",
    process: "Procesar",
    method: "Método",
    block: "Tamaño de bloque",
    C: "C",
    original: "Original",
    grayscale: "Escala de grises (0–255)",
    binary: "Binaria (0 / 255)",
    downloadGray: "Descargar Gris",
    downloadBinary: "Descargar Binaria",
    saved: "Guardado",
    errorLoad: "No se pudo cargar la imagen",
    methodAdaptive: "Gaussiano Adaptativo",
    methodOtsu: "Otsu"
  }
};

const els = {
  lang: document.getElementById('lang'),
  themeToggle: document.getElementById('theme-toggle'),
  fileInput: document.getElementById('file-input'),
  btnSample: document.getElementById('btn-sample'),
  processBtn: document.getElementById('process'),
  method: document.getElementById('method'),
  block: document.getElementById('block'),
  C: document.getElementById('C'),
  canvasOriginal: document.getElementById('canvas-original'),
  canvasGray: document.getElementById('canvas-gray'),
  canvasBinary: document.getElementById('canvas-binary'),
  downloadGray: document.getElementById('download-gray'),
  downloadBinary: document.getElementById('download-binary'),
  status: document.getElementById('status'),
  appTitle: document.getElementById('app-title'),
  fileLabel: document.getElementById('file-label')
};

let currentImage = null;
let currentLang = localStorage.getItem('lang') || 'en-US';
let currentTheme = localStorage.getItem('theme') || 'dark';

// Initialize UI state
function applyTheme(theme){
  if(theme === 'light'){
    document.documentElement.classList.add('light');
    els.themeToggle.setAttribute('aria-pressed','false');
  } else {
    document.documentElement.classList.remove('light');
    els.themeToggle.setAttribute('aria-pressed','true');
  }
  localStorage.setItem('theme', theme);
  currentTheme = theme;
}
function applyLang(lang){
  currentLang = lang;
  localStorage.setItem('lang', lang);
  const t = i18n[lang] || i18n['en-US'];
  els.appTitle.textContent = t.title;
  els.fileLabel.textContent = t.choose;
  els.btnSample.textContent = t.sample;
  els.processBtn.textContent = t.process;
  document.querySelector('label[for="method"]').textContent = t.method;
  document.querySelector('label[for="block"]').textContent = t.block;
  document.querySelector('label[for="C"]').textContent = t.C;
  document.querySelector('#gallery-title').textContent = 'Results';
  // Update figcaptions
  document.querySelectorAll('.image-card figcaption')[0].textContent = t.original;
  document.querySelectorAll('.image-card figcaption')[1].textContent = t.grayscale;
  document.querySelectorAll('.image-card figcaption')[2].textContent = t.binary;
  els.downloadGray.textContent = t.downloadGray;
  els.downloadBinary.textContent = t.downloadBinary;
  // Update method options
  document.querySelector('#method option[value="adaptive"]').textContent = t.methodAdaptive;
  document.querySelector('#method option[value="otsu"]').textContent = t.methodOtsu;
}

// Theme toggle handler
els.themeToggle.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// Language selector
els.lang.value = currentLang;
els.lang.addEventListener('change', (e) => applyLang(e.target.value));
applyLang(currentLang);
applyTheme(currentTheme);

// File input
els.fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if(!file) return;
  loadImageFromFile(file);
});

// Sample image (creates a simple gradient sample if no external image)
els.btnSample.addEventListener('click', () => {
  createSampleImage();
});

// Process button
els.processBtn.addEventListener('click', () => {
  if(!currentImage){
    setStatus(i18n[currentLang].errorLoad, true);
    return;
  }
  processImage();
});

// Download buttons
els.downloadGray.addEventListener('click', () => downloadCanvas(els.canvasGray, 'grayscale.png'));
els.downloadBinary.addEventListener('click', () => downloadCanvas(els.canvasBinary, 'binary.png'));

// Helpers
function setStatus(msg, isError=false){
  els.status.textContent = msg;
  els.status.style.color = isError ? 'var(--danger)' : 'var(--muted)';
}

// Load image from file
function loadImageFromFile(file){
  const reader = new FileReader();
  reader.onload = function(ev){
    const img = new Image();
    img.onload = () => {
      currentImage = img;
      drawToCanvas(img, els.canvasOriginal);
      setStatus('');
    };
    img.onerror = () => setStatus(i18n[currentLang].errorLoad, true);
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

// Create a simple sample image (gradient + circle) for offline demo
function createSampleImage(){
  const c = els.canvasOriginal;
  const ctx = c.getContext('2d');
  const w = c.width;
  const h = c.height;
  // gradient background
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'#2b6ea3');
  g.addColorStop(1,'#f7b733');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,w,h);
  // circle
  ctx.beginPath();
  ctx.arc(w*0.5, h*0.45, Math.min(w,h)*0.25, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fill();
  // text
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.font = '28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Sample Image', w/2, h*0.9);
  // set currentImage from canvas
  const img = new Image();
  img.onload = () => { currentImage = img; setStatus(''); };
  img.src = c.toDataURL();
}

// Draw image to canvas with fit
function drawToCanvas(img, canvas){
  const ctx = canvas.getContext('2d');
  const maxW = canvas.width;
  const maxH = canvas.height;
  // compute scale to fit while preserving aspect ratio
  const ratio = Math.min(maxW / img.width, maxH / img.height);
  const w = Math.round(img.width * ratio);
  const h = Math.round(img.height * ratio);
  // clear and center
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim() || '#000';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const dx = Math.round((canvas.width - w)/2);
  const dy = Math.round((canvas.height - h)/2);
  ctx.drawImage(img, 0, 0, img.width, img.height, dx, dy, w, h);
}

// Convert to grayscale (0-255)
function convertToGrayscale(canvasSrc, canvasDst){
  const src = canvasSrc.getContext('2d').getImageData(0,0,canvasSrc.width,canvasSrc.height);
  const dstCtx = canvasDst.getContext('2d');
  const dst = dstCtx.createImageData(src.width, src.height);
  for(let i=0;i<src.data.length;i+=4){
    const r = src.data[i], g = src.data[i+1], b = src.data[i+2];
    // standard luminance formula
    const y = Math.round(0.299*r + 0.587*g + 0.114*b);
    dst.data[i] = dst.data[i+1] = dst.data[i+2] = y;
    dst.data[i+3] = src.data[i+3];
  }
  dstCtx.putImageData(dst, 0, 0);
}

// Apply Gaussian blur (simple separable kernel) - small kernel for noise reduction
function gaussianBlurImageData(imageData){
  // small 5x5 kernel weights (approx)
  const kernel = [1,4,6,4,1];
  const ksum = 16;
  const w = imageData.width, h = imageData.height;
  const src = imageData.data;
  const tmp = new Uint8ClampedArray(src.length);
  // horizontal pass
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      for(let c=0;c<3;c++){
        let acc = 0;
        for(let k=-2;k<=2;k++){
          const xx = Math.min(w-1, Math.max(0, x+k));
          acc += src[(y*w+xx)*4 + c] * kernel[k+2];
        }
        tmp[(y*w+x)*4 + c] = acc / ksum;
      }
      tmp[(y*w+x)*4 + 3] = src[(y*w+x)*4 + 3];
    }
  }
  // vertical pass into new ImageData
  const out = new Uint8ClampedArray(src.length);
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      for(let c=0;c<3;c++){
        let acc = 0;
        for(let k=-2;k<=2;k++){
          const yy = Math.min(h-1, Math.max(0, y+k));
          acc += tmp[(yy*w+x)*4 + c] * kernel[k+2];
        }
        out[(y*w+x)*4 + c] = acc / ksum;
      }
      out[(y*w+x)*4 + 3] = tmp[(y*w+x)*4 + 3];
    }
  }
  return new ImageData(out, w, h);
}

// Adaptive Gaussian threshold (blockSize odd, C integer)
function adaptiveThreshold(canvasGray, blockSize=199, C=5){
  const ctx = canvasGray.getContext('2d');
  const img = ctx.getImageData(0,0,canvasGray.width, canvasGray.height);
  // compute blurred luminance using gaussianBlurImageData
  const blurred = gaussianBlurImageData(img);
  const w = img.width, h = img.height;
  const out = ctx.createImageData(w,h);
  const half = Math.floor(blockSize/2);
  // integral image for fast local mean
  const integral = new Uint32Array((w+1)*(h+1));
  for(let y=0;y<h;y++){
    let rowSum = 0;
    for(let x=0;x<w;x++){
      const idx = (y*w + x)*4;
      const lum = img.data[idx]; // grayscale so R==G==B
      rowSum += lum;
      integral[(y+1)*(w+1) + (x+1)] = integral[y*(w+1) + (x+1)] + rowSum;
    }
  }
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      const x1 = Math.max(0, x - half);
      const y1 = Math.max(0, y - half);
      const x2 = Math.min(w-1, x + half);
      const y2 = Math.min(h-1, y + half);
      const area = (x2 - x1 + 1) * (y2 - y1 + 1);
      const sum = integral[(y2+1)*(w+1) + (x2+1)] - integral[(y1)*(w+1) + (x2+1)] - integral[(y2+1)*(w+1) + (x1)] + integral[(y1)*(w+1) + (x1)];
      const mean = sum / area;
      const idx = (y*w + x)*4;
      const val = img.data[idx] > (mean - C) ? 255 : 0;
      out.data[idx] = out.data[idx+1] = out.data[idx+2] = val;
      out.data[idx+3] = 255;
    }
  }
  return out;
}

// Otsu thresholding
function otsuThreshold(canvasGray){
  const ctx = canvasGray.getContext('2d');
  const img = ctx.getImageData(0,0,canvasGray.width, canvasGray.height);
  const hist = new Uint32Array(256);
  const total = img.width * img.height;
  for(let i=0;i<img.data.length;i+=4){
    hist[img.data[i]]++;
  }
  let sum = 0;
  for(let t=0;t<256;t++) sum += t * hist[t];
  let sumB = 0, wB = 0, wF = 0, varMax = 0, threshold = 0;
  for(let t=0;t<256;t++){
    wB += hist[t];
    if(wB === 0) continue;
    wF = total - wB;
    if(wF === 0) break;
    sumB += t * hist[t];
    const mB = sumB / wB;
    const mF = (sum - sumB) / wF;
    const varBetween = wB * wF * Math.pow(mB - mF, 2);
    if(varBetween > varMax){
      varMax = varBetween;
      threshold = t;
    }
  }
  const out = ctx.createImageData(img.width, img.height);
  for(let i=0;i<img.data.length;i+=4){
    const val = img.data[i] > threshold ? 255 : 0;
    out.data[i] = out.data[i+1] = out.data[i+2] = val;
    out.data[i+3] = 255;
  }
  return out;
}

// Process pipeline
function processImage(){
  // draw original into original canvas (fit)
  drawToCanvas(currentImage, els.canvasOriginal);

  // create a temporary canvas to hold the fitted image pixels for processing
  const tmp = document.createElement('canvas');
  tmp.width = els.canvasOriginal.width;
  tmp.height = els.canvasOriginal.height;
  const tctx = tmp.getContext('2d');
  tctx.drawImage(els.canvasOriginal, 0, 0);

  // convert to grayscale
  convertToGrayscale(tmp, els.canvasGray);

  // choose method
  const method = els.method.value;
  let binaryData;
  if(method === 'adaptive'){
    let block = parseInt(els.block.value, 10) || 199;
    if(block % 2 === 0) block += 1;
    if(block < 3) block = 3;
    const C = parseInt(els.C.value, 10) || 5;
    // adaptiveThreshold expects grayscale in canvasGray
    binaryData = adaptiveThreshold(els.canvasGray, block, C);
  } else {
    binaryData = otsuThreshold(els.canvasGray);
  }

  // put binary result into binary canvas
  const bctx = els.canvasBinary.getContext('2d');
  bctx.putImageData(binaryData, 0, 0);

  setStatus(i18n[currentLang].saved + ' ✓');
}

// Download helper
function downloadCanvas(canvas, filename){
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// Initialize: set canvases to a neutral background
function initCanvases(){
  [els.canvasOriginal, els.canvasGray, els.canvasBinary].forEach(c => {
    const ctx = c.getContext('2d');
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim() || '#111';
    ctx.fillRect(0,0,c.width,c.height);
  });
  setStatus('');
}
initCanvases();

// Keyboard accessibility: Enter on file label opens file dialog
document.querySelector('.file-label').addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    els.fileInput.click();
  }
});
