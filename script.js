//pegamos o canvas do HTML
let canvas=document.getElementById("gameArea");
let ctx=canvas.getContext("2d");

//jogador
let x=50;
let y=50;
let tamanho=50;
let velocidade=1;

//array de inimigos
let inimigos=[
    {x:50, y:50, tamanho:50},
    {x:100, y:100, tamanho:100},
    {x:25, y:25, tamanho:25}
];

//função para desenhar o jogador
function quadrado(){
    ctx.fillStyle="blue";
    ctx.fillRect(x,y,tamanho,tamanho);
}

//desenha os inimigos
function desenharInimigos(){
for(let i=0; i<inimigos.length; i++){
    let inimigo=inimigos[i];

    ctx.fillStyle="red";
    ctx.fillRect(inimigo.x,inimigo.y,inimigo.tamanho,inimigo.tamanho);
}
}

//movendo jogador com o teclado
document.addEventListener("keydown",function(event){
if(event.key==="ArrowUp"){
    y=y-velocidade;
}

   if(event.key==="ArrowRight"){ 
    x=x+velocidade;
}

   if(event.key==="ArrowLeft"){
    x=x-velocidade;
}

   if(event.key==="ArrowLeft"){
    x=x-velocidade;
}

if(event.key==="ArrowDown"){
    y=y+velocidade;
}
});

//limites da tela
if(x<0){
    x=0;
}

if(y<0){
    y=0;
}

if(x+tamanho>canvas.width){
    x=canvas.width-tamanho;
}

if(y+tamanho>canvas.height){
    y=canvas.height-tamanho;
}

//verifica colisão
function houveColisao(inimigo){
    return (
x<inimigo.x + inimigo.tamanho &&
x+tamanho > inimigo.x &&
y<inimigo.y + inimigo.tamanho &&
y+tamanho > inimigo.y 
    );
}
//função do jogo
function gameLoop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    quadrado();
    desenharInimigos();
}

//verifica a colisão com todos os inimigos
for(let i=0; i<inimigos.length; i++){
    if(houveColisao(inimigos[i])){
alert("Game Over");
   x=50;
   y=50; }
}

//atualiza o jogo 60fps
setInterval(gameLoop,1000/60);