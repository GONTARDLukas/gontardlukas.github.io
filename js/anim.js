
// Sphère tournoyante
const c = document.getElementById('bg'), x = c.getContext('2d');
const dots = Array.from({length: 1000}, () => ({
  rayon: 100 + Math.random() * 1000,
  angle: Math.random() * 8,
  longueur: .05 + Math.random() * .05,
}));

function resize() { c.width = innerWidth; c.height = innerHeight; }
addEventListener('resize', resize);
resize();

(function draw() {
  x.clearRect(0, 0, c.width, c.height);
  x.strokeStyle = '#cfa2cc';
  x.lineWidth = 2;
  x.lineCap = 'round';
  for (const d of dots) {
    d.angle += .0003 * (500 / d.rayon) ** 1.5;
    x.beginPath();
    x.arc(c.width / 2, c.height / 2, d.rayon, d.angle, d.angle + d.longueur);
    x.stroke();
  }
  requestAnimationFrame(draw);
})();