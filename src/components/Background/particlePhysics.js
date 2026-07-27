// High-contrast, rich-colored Google Antigravity sprinkle field engine

const COLORS = [
  '#2563EB', // Deep Cobalt Blue
  '#3B82F6', // Bright Royal Blue
  '#7C3AED', // Deep Violet / Purple
  '#C026D3', // Deep Magenta
  '#DC2626', // Rich Crimson Red
  '#E11D48', // Deep Rose Red
  '#D97706', // Rich Warm Amber
  '#059669', // Emerald Green
];

export class Particle {
  constructor(index, total, width, height) {
    this.index = index;
    this.reset(total, width, height);
  }

  reset(total, width, height) {
    // Grid/spiral distribution around screen space
    const cols = Math.ceil(Math.sqrt(total * (width / height)));
    const rows = Math.ceil(total / cols);
    const col = this.index % cols;
    const row = Math.floor(this.index / cols);

    const cellW = width / cols;
    const cellH = height / rows;

    // Anchor position in grid with subtle offset
    this.anchorX = (col + 0.5) * cellW + (Math.random() - 0.5) * cellW * 0.7;
    this.anchorY = (row + 0.5) * cellH + (Math.random() - 0.5) * cellH * 0.7;

    this.x = this.anchorX;
    this.y = this.anchorY;

    this.vx = 0;
    this.vy = 0;

    // Crisp sprinkle dimensions
    this.length = 3 + Math.random() * 6;     // 3px - 9px dash length
    this.thickness = 2.4 + Math.random() * 1.2; // 2.4px - 3.6px line width
    
    // Color assignment based on position / angle for gradient feel
    const colorIdx = Math.floor((this.anchorX / width) * COLORS.length) % COLORS.length;
    this.color = COLORS[colorIdx];
    this.alpha = 0.85 + Math.random() * 0.15; // Rich, high contrast opacity

    this.angle = Math.random() * Math.PI;
    this.vAngle = 0;
    
    // Physics constants
    this.spring = 0.04 + Math.random() * 0.03;
    this.friction = 0.82 + Math.random() * 0.04;
  }

  update(targetX, targetY, mouseActive, width, height) {
    // Distance to target (cursor or default focus center)
    const dx = targetX - this.anchorX;
    const dy = targetY - this.anchorY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    // Magnetic surround attraction towards cursor position
    const maxRadius = 380;
    let desiredX = this.anchorX;
    let desiredY = this.anchorY;

    if (dist < maxRadius) {
      const pullFactor = Math.pow(1 - dist / maxRadius, 1.5) * 60;
      const angleToCursor = Math.atan2(dy, dx);

      // Sprinkles shift towards cursor to surround it
      desiredX += Math.cos(angleToCursor) * pullFactor;
      desiredY += Math.sin(angleToCursor) * pullFactor;

      // Align angle tangentially around cursor
      const targetAngle = angleToCursor + Math.PI / 2;
      let angleDiff = targetAngle - this.angle;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      
      this.vAngle += angleDiff * 0.08;
    }

    // Damped rotational physics
    this.vAngle *= 0.85;
    this.angle += this.vAngle;

    // Spring position towards desired position
    const ax = (desiredX - this.x) * this.spring;
    const ay = (desiredY - this.y) * this.spring;

    this.vx = (this.vx + ax) * this.friction;
    this.vy = (this.vy + ay) * this.friction;

    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = this.alpha;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.thickness;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(-this.length / 2, 0);
    ctx.lineTo(this.length / 2, 0);
    ctx.stroke();

    ctx.restore();
  }
}
