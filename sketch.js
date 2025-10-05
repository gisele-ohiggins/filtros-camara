let video;
let posterizeLevels = 10;
let blurAmount = 0;
let geoDensity = 20;
let geoType = 'circles';

let enablePosterize = true;
let enableBlur = false;
let enableGeo = false;

function setup() {
  // Crear el canvas y colocarlo en el contenedor
  const canvas = createCanvas(640, 480);
  canvas.parent('canvas-container');
  
  // Iniciar la captura de video
  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();
  
  // Configurar los controles
  setupControls();
}

function draw() {
  background(0);
  
  // Cargar los píxeles del video
  video.loadPixels();
  
  // Crear una copia de la imagen para aplicar efectos
  let img = createImage(video.width, video.height);
  img.copy(video, 0, 0, video.width, video.height, 0, 0, img.width, img.height);
  
  // Aplicar efectos según las opciones seleccionadas
  if (enableBlur) {
    img.filter(BLUR, blurAmount);
  }
  
  if (enablePosterize) {
    img.filter(POSTERIZE, posterizeLevels);
  }
  
  // Mostrar la imagen procesada
  if (!enableGeo) {
    image(img, 0, 0, width, height);
  } else {
    // Abstracción geométrica
    img.loadPixels();
    background(0);
    
    // Determinar el tamaño de la cuadrícula para el muestreo
    const step = floor(width / geoDensity);
    
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        // Obtener el color del píxel en esta posición
        const index = (y * width + x) * 4;
        const r = img.pixels[index];
        const g = img.pixels[index + 1];
        const b = img.pixels[index + 2];
        
        // Dibujar la figura geométrica correspondiente
        fill(r, g, b);
        noStroke();
        
        const size = step * 0.8;
        
        switch (geoType) {
          case 'circles':
            ellipse(x + step/2, y + step/2, size, size);
            break;
          case 'triangles':
            triangle(
              x + step/2, y,
              x, y + step,
              x + step, y + step
            );
            break;
          case 'rectangles':
            rect(x, y, size, size);
            break;
        }
      }
    }
  }
}

function setupControls() {
  // Controles de posterización
  const posterizeSlider = document.getElementById('posterize-levels');
  const posterizeValue = document.getElementById('posterize-value');
  posterizeSlider.addEventListener('input', function() {
    posterizeLevels = parseInt(this.value);
    posterizeValue.textContent = posterizeLevels;
  });
  
  // Controles de suavizado
  const blurSlider = document.getElementById('blur-amount');
  const blurValue = document.getElementById('blur-value');
  blurSlider.addEventListener('input', function() {
    blurAmount = parseInt(this.value);
    blurValue.textContent = blurAmount;
  });
  
  // Controles de abstracción geométrica
  const geoSlider = document.getElementById('geo-density');
  const geoValue = document.getElementById('geo-value');
  geoSlider.addEventListener('input', function() {
    geoDensity = parseInt(this.value);
    geoValue.textContent = geoDensity;
  });
  
  const geoSelect = document.getElementById('geo-type');
  geoSelect.addEventListener('change', function() {
    geoType = this.value;
  });
  
  // Checkboxes para habilitar/deshabilitar efectos
  document.getElementById('enable-posterize').addEventListener('change', function() {
    enablePosterize = this.checked;
  });
  
  document.getElementById('enable-blur').addEventListener('change', function() {
    enableBlur = this.checked;
  });
  
  document.getElementById('enable-geo').addEventListener('change', function() {
    enableGeo = this.checked;
  });
}