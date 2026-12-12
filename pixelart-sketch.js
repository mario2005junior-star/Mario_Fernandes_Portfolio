let me1, me2, me3, me4, me5, me6
let escala = 5
let letterShapes = []
const CARPETA = 'assets/proyectos/pixelart/'

function preload (){
  me1 = loadImage(CARPETA + "IMG_5757.png")
  me2 = loadImage(CARPETA + "IMG_6681_3_11zon.jpeg")
  me3 = loadImage(CARPETA + "IMG_4431_4_11zon.png")
  me4 = loadImage(CARPETA + "Barna_2_11zon.png")
  me5 = loadImage(CARPETA + "IMG_3697.png")
  me6 = loadImage(CARPETA + "IMG_6690.png")
}

function setup() {
  createCanvas(400, 600);
  frameRate(30);
  me1.resize(400, 400)
  me2.resize(400, 400)
  me3.resize(400, 400)
  me4.resize(400, 400)
  me5.resize(400, 400)
  me6.resize(400, 400)
  me1.loadPixels()
  me2.loadPixels()
  me3.loadPixels()
  me4.loadPixels()
  me5.loadPixels()
  me6.loadPixels()
  strokeWeight(0)
}

function draw() {
  fill(20, 200, 150);
  rect(0, 0, 200, 600)
  
  fill(255, 50, 100);
  rect(200, 0, 200, 600)
  
  drawImageSaturated(me1, 0, 0)
  drawImageGeometric(me2, 200, 0)
  drawImageDisintegrate(me3, 0, 200)
  drawImageSaturated2(me4, 200, 200)
  drawImageGeometric2(me5, 0, 400)
  drawImageDisintegrate2(me6, 200, 400)
}

// EFECTO 1 - Con lupa
function drawImageSaturated(img, posX, posY) {
  image(img, posX, posY, 200, 200)
  
  for (let x = posX; x < posX + 200; x = x + escala){
    for (let y = posY; y < posY + 200; y = y + escala){
      let c = img.get(x - posX, y - posY)
      let d = dist(x, y, mouseX, mouseY)
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else {
        let r = constrain(c[0] * 2, 0, 255)  
        let g = constrain(255 - c[1] * 3, 0, 255)  
        let b = constrain(c[2] * 3.5, 0, 255)  
        
        fill(r, g, b);
        rect(x, y, escala, escala)
      }
    }
  }
}

// EFECTO 2 - Con lupa
function drawImageGeometric(img, posX, posY) {
  image(img, posX, posY, 200, 200)
  
  for (let x = posX; x < posX + 200; x = x + escala){
    for (let y = posY; y < posY + 200; y = y + escala){
      let c = img.get(x - posX, y - posY)
      let b = brightness(c)
      let d = dist(x, y, mouseX, mouseY)
      
      let t = map(mouseX, 0, width, 0, 1);
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else if(b > 200) {
        let color1 = lerpColor(color(0, 255, 150), color(255, 0, 200), t);
        fill(color1);
        circle(x + escala/2, y + escala/2, escala)
      }else if(b > 170) {
        let color2 = lerpColor(color(0, 100, 255), color(255, 200, 0), t);
        fill(color2);
        rect(x, y, escala, escala)
      }else if(b > 140) {
        let color3 = lerpColor(color(100, 255, 0), color(255, 0, 100), t);
        fill(color3);
        triangle(x + escala/2, y, x, y + escala, x + escala, y + escala)
      }else if(b > 110) {
        let color4 = lerpColor(color(0, 200, 255), color(255, 100, 50), t);
        fill(color4);
        circle(x + escala/2, y + escala/2, escala/2)
      }else if(b > 80) {
        let color5 = lerpColor(color(200, 0, 255), color(0, 255, 100), t);
        fill(color5);
        rect(x + escala/4, y + escala/4, escala/2, escala/2)
      }else {
        let color6 = lerpColor(color(255, 150, 0), color(50, 200, 255), t);
        fill(color6);
        triangle(x, y, x + escala, y, x + escala/2, y + escala)
      }
    }
  }
}

// EFECTO 3 - Con lupa
function drawImageDisintegrate(img, posX, posY) {
  image(img, posX, posY, 200, 200)
  
  let pixelSize = 20
  
  for (let x = posX; x < posX + 200; x += pixelSize) {
    for (let y = posY; y < posY + 200; y += pixelSize) {
      let c = img.get(x - posX, y - posY)
      let d = dist(x, y, mouseX, mouseY)
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else {
        let offsetX = sin(frameCount * 0.05 + x) * 3
        let offsetY = cos(frameCount * 0.05 + y) * 3
        
        fill(c)
        rect(x + offsetX, y + offsetY, pixelSize - 2, pixelSize - 2)
      }
    }
  }
}

// EFECTO 4 - Con lupa + imagen pequeña saturada encima
function drawImageSaturated2(img, posX, posY) {
  image(img, posX, posY, 200, 200)
  
  for (let x = posX; x < posX + 200; x = x + escala){
    for (let y = posY; y < posY + 200; y = y + escala){
      let c = img.get(x - posX, y - posY)
      let d = dist(x, y, mouseX, mouseY)
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else {
        let r = constrain(255 - c[0] * 2, 0, 255)  
        let g = constrain(c[1] * 4, 0, 255)  
        let b = constrain(c[2] * 1.5, 0, 255)  
        
        fill(r, g, b);
        rect(x, y, escala, escala)
      }
    }
  }
  
  // Imagen pequeña saturada encima
  for (let x = posX + 50; x < posX + 150; x = x + 2){
    for (let y = posY + 50; y < posY + 150; y = y + 2){
      let c = img.get((x - posX - 50) * 2, (y - posY - 50) * 2)
      let d = dist(x, y, mouseX, mouseY)
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else {
        let r = constrain(255 - c[0] * 2, 0, 255)  
        let g = constrain(c[1] * 4, 0, 255)  
        let b = constrain(c[2] * 1.5, 0, 255)  
        
        fill(r, g, b);
        rect(x, y, 2, 2)
      }
    }
  }
}

// EFECTO 5 - Con lupa
function drawImageGeometric2(img, posX, posY) {
  image(img, posX, posY, 200, 200)
  
  let palabra = "ANDORRA"
  let index = 0
  
  for (let x = posX; x < posX + 200; x = x + escala){
    for (let y = posY; y < posY + 200; y = y + escala){
      let c = img.get(x - posX, y - posY)
      let b = brightness(c)
      let d = dist(x, y, mouseX, mouseY)
      
      let t = map(mouseY, 0, height, 0, 1);
      let letra = palabra[index % palabra.length]
      index++
      
      let offsetX = noise(x * 0.01, frameCount * 0.01) * 6 - 3
      let offsetY = noise(y * 0.01, frameCount * 0.01) * 6 - 3
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else if(b > 200) {
        let color1 = lerpColor(color(255, 50, 150), color(50, 200, 255), t);
        fill(color1);
        circle(x + escala/2 + offsetX, y + escala/2 + offsetY, escala)
        
        fill(0)
        textSize(6)
        textAlign(CENTER, CENTER)
        text(letra, x + escala/2 + offsetX, y + escala/2 + offsetY)
      }else if(b > 170) {
        let color2 = lerpColor(color(200, 255, 0), color(0, 100, 255), t);
        fill(color2);
        rect(x + offsetX, y + offsetY, escala, escala)
        
        fill(0)
        textSize(6)
        textAlign(CENTER, CENTER)
        text(letra, x + escala/2 + offsetX, y + escala/2 + offsetY)
      }else if(b > 140) {
        let color3 = lerpColor(color(255, 0, 150), color(100, 255, 100), t);
        fill(color3);
        triangle(x + escala/2 + offsetX, y + offsetY, x + offsetX, y + escala + offsetY, x + escala + offsetX, y + escala + offsetY)
        
        fill(0)
        textSize(6)
        textAlign(CENTER, CENTER)
        text(letra, x + escala/2 + offsetX, y + escala/2 + offsetY)
      }else if(b > 110) {
        let color4 = lerpColor(color(150, 50, 255), color(255, 150, 0), t);
        fill(color4);
        circle(x + escala/2 + offsetX, y + escala/2 + offsetY, escala/2)
        
        fill(0)
        textSize(6)
        textAlign(CENTER, CENTER)
        text(letra, x + escala/2 + offsetX, y + escala/2 + offsetY)
      }else if(b > 80) {
        let color5 = lerpColor(color(0, 255, 200), color(255, 0, 100), t);
        fill(color5);
        rect(x + escala/4 + offsetX, y + escala/4 + offsetY, escala/2, escala/2)
        
        fill(0)
        textSize(6)
        textAlign(CENTER, CENTER)
        text(letra, x + escala/2 + offsetX, y + escala/2 + offsetY)
      }else {
        let color6 = lerpColor(color(100, 150, 255), color(255, 200, 50), t);
        fill(color6);
        triangle(x + offsetX, y + offsetY, x + escala + offsetX, y + offsetY, x + escala/2 + offsetX, y + escala + offsetY)
        
        fill(0)
        textSize(6)
        textAlign(CENTER, CENTER)
        text(letra, x + escala/2 + offsetX, y + escala/2 + offsetY)
      }
    }
  }
}

// EFECTO 6 - Con lupa
function drawImageDisintegrate2(img, posX, posY) {
  image(img, posX, posY, 200, 200)
  
  for (let x = posX; x < posX + 200; x = x + escala){
    for (let y = posY; y < posY + 200; y = y + escala){
      let c = img.get(x - posX, y - posY)
      let b = brightness(c)
      let d = dist(x, y, mouseX, mouseY)
      
      let t = map(frameCount, 0, 300, 0, 1);
      
      if (d < 30) {
        fill(c)
        rect(x, y, 1, 1)
      } else if(b > 200) {
        let color1 = lerpColor(color(0, 150, 255), color(255, 255, 0), t);
        fill(color1);
        rect(x, y, escala, escala)
      }else if(b > 170) {
        let color2 = lerpColor(color(255, 0, 255), color(0, 255, 0), t);
        fill(color2);
        circle(x + escala/2, y + escala/2, escala)
      }else if(b > 140) {
        let color3 = lerpColor(color(255, 100, 0), color(100, 0, 255), t);
        fill(color3);
        polygon(x + escala/2, y + escala/2, escala/2, 5)
      }else if(b > 110) {
        let color4 = lerpColor(color(0, 255, 150), color(255, 50, 200), t);
        fill(color4);
        triangle(x, y, x + escala, y + escala, x, y + escala)
      }else if(b > 80) {
        let color5 = lerpColor(color(150, 255, 50), color(50, 100, 255), t);
        fill(color5);
        polygon(x + escala/2, y + escala/2, escala/2, 6)
      }else {
        let color6 = lerpColor(color(255, 200, 0), color(0, 200, 255), t);
        fill(color6);
        rect(x, y, escala, escala)
      }
    }
  }
}

function polygon(x, y, radius, npoints) {
  let angle = TWO_PI / npoints;
  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    let sx = x + cos(a) * radius;
    let sy = y + sin(a) * radius;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}

function keyPressed() {
  if (key === "s") {
    saveCanvas("pic", "jpg");
  }
}
