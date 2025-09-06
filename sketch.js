var ladrao, diamante, laser1, laser2, laser3,laser4,laser5,laser6,laser7,paredes;
var estadoJogo;

function setup() {
  createCanvas(600,300);
  montarJogo();
  estadoJogo = 'parado';
}

function draw() {
  background(0);
  drawSprites();
 
  if (estadoJogo === 'parado') {
    textSize(20);
    fill('white');
    text('Pressione ESPAÇO para iniciar',120, 170);

    if (keyDown('SPACE')) {
      laser1.velocityY = 5;
      laser2.velocityY = 5;
      laser3.velocityY = 5;
      laser4.velocityY = 5;
      laser5.velocityY = 5;
      laser6.velocityY = 5;
      laser7.velocityY = 5;
      estadoJogo = 'play';
    }
  }

  if (estadoJogo === 'play') {
    laser1.bounceOff(paredes);
    laser2.bounceOff(paredes);
    laser3.bounceOff(paredes);
    laser4.bounceOff(paredes);    
    laser5.bounceOff(paredes);
    laser6.bounceOff(paredes);
    laser7.bounceOff(paredes);

    if (keyDown('left')) {
      ladrao.x -= 3;
    } else if (keyDown('right')) {
      ladrao.x += 3;
    } else if (keyDown('up')) {
      ladrao.y -= 3;
    } else if (keyDown('down')) {
      ladrao.y += 3;
    }

    // Verifica colisão com lasers
    if (ladrao.isTouching(laser1) || ladrao.isTouching(laser2) || ladrao.isTouching(laser3) || ladrao.isTouching(laser4) || ladrao.isTouching(laser5) || ladrao.isTouching(laser6) || ladrao.isTouching(laser7)) 
        {
 
      estadoJogo = 'gameOver';
      fimDeJogo();
    }

    // Verifica se o ladrão chegou ao diamante
    if (ladrao.isTouching(diamante)) {
      estadoJogo = 'winner';
      fimDeJogo();
    }
  }

  if (estadoJogo === 'gameOver') {

    fimDeJogo()
    fill("white")
    textSize(20)
    text('O ladrao foi capturado',200,135)
      
    
    textSize(15)
    text('pressione R para Reiniciar',210,190)
    
    if(keyDown('r')){
      estadoJogo = 'parado'
      montarJogo()
      
    }
    
    
  }

  if (estadoJogo === 'winner') {
    fill('white');
    textSize(30);
    text('Parabéns! Você venceu!',150,170);
    textSize(15);
    text('Pressione R para reiniciar', 210, 190);

    if (keyDown('R')) {
      resetarJogo();
    }
  }
}

function montarJogo() {
  ladrao = createSprite(50, 150, 15, 15);
  ladrao.shapeColor = 'white';

  diamante = createSprite(550,150,90,297)
  diamante.shapeColor = 'green';

  laser1 = createSprite(200, 295,10,10)                   
  laser1.shapeColor = 'red';

  laser2 = createSprite(150, 10, 10, 10);
  laser2.shapeColor = 'red';
  
  laser3 = createSprite(280,10,10,10)                 
  laser3.shapeColor = 'red';
  
  laser4 = createSprite(350,295,10,10)                 
  laser4.shapeColor = 'red';
  
  laser5 = createSprite(400,10,10,10)                 
  laser5.shapeColor = 'red';
  
  laser6 = createSprite(440,295,10,10)                 
  laser6.shapeColor = 'red';
  
  laser7 = createSprite(100,295,10,10)                 
  laser7.shapeColor = 'red';
   

  paredes = createEdgeSprites();
}

function fimDeJogo() {
  ladrao.remove();
  diamante.remove();
  laser1.remove();
  laser2.remove();
  laser3.remove();
  laser4.remove();
  laser5.remove();
  laser6.remove();
  laser7.remove();
}

function resetarJogo() {
  montarJogo();
  estadoJogo = 'parado';
}
