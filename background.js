const canvas = document.getElementById('background-canvas');
const ctx = canvas.getContext('2d');
let width, height;
function resize() {
  width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();
const maxParticles = 50;
const particles = [];
class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.r = 5 + Math.random() * 8;
    this.dx = (Math.random() - 0.5) * 0.3;
    this.dy = (Math.random() - 0.5) * 0.3;
    this.alpha = 0.11 + Math.random() * 0.27;
    this.alphaChange = 0.003 * (Math.random() > 0.5 ? 1 : -1);
  }
  update() {
    if(this.x + this.r > width || this.x - this.r < 0) this.dx *= -1;
    if(this.y + this.r > height || this.y - this.r < 0) this.dy *= -1;
    this.x += this.dx; this.y += this.dy;
    if(this.alpha >= 0.38 || this.alpha <= 0.11) this.alphaChange *= -1;
    this.alpha += this.alphaChange;
  }
  draw(ctx){
    const gradient = ctx.createRadialGradient(this.x,this.y,this.r*0.2,this.x,this.y,this.r);
    gradient.addColorStop(0, `rgba(181,127,237,${this.alpha})`);
    gradient.addColorStop(1, 'rgba(181,127,237,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
  }
}
for(let i=0; i<maxParticles; i++) particles.push(new Particle());
function animate() {
  ctx.clearRect(0, 0, width, height);
  for(let i=0; i<maxParticles; i++) {
    particles[i].draw(ctx);
    for(let j=i+1;j<maxParticles;j++) {
      const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 128){
        ctx.strokeStyle = `rgba(181,127,237,${(128 - dist)/128 * 0.13})`;
        ctx.lineWidth = 1; ctx.beginPath();
        ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke();
      }
    }
    particles[i].update();
  }
  requestAnimationFrame(animate);
}
animate();
