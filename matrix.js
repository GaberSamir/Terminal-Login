const canvas = document.createElement('canvas');
const ctx    = canvas.getContext('2d');
document.getElementById('matrix').appendChild(canvas);

canvas.width  = window.innerWidth;
canvas.height = window.innerHeight;

const cols   = Math.floor(canvas.width / 20);
const drops  = Array(cols).fill(1);
const chars  = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

function draw(){
  ctx.fillStyle = 'rgba(0,0,0,.05)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#0f0';
  ctx.font = '15px monospace';
  drops.forEach((y,i)=>{
    const text = chars[Math.floor(Math.random()*chars.length)];
    ctx.fillText(text,i*20,y*20);
    if(y*20 > canvas.height && Math.random() > .975) drops[i]=0;
    drops[i]++;
  });
}
setInterval(draw,35);

window.addEventListener('resize',()=>{
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
});