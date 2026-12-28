import * as THREE from '../vendor/three.module.min.js';

/**
 * Procedural PBR Canvas Texture Factory (zero external assets, crisp Retina quality)
 */

export function createWoodTexture(baseHex = '#c69363', grainHex = '#a87648', plankCount = 10) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const plankW = 512 / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const x = i * plankW;
    // Slight tone variation per plank
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, 0, plankW, 512);

    // Organic wood grain streaks
    ctx.strokeStyle = grainHex;
    ctx.globalAlpha = 0.24;
    for (let g = 0; g < 9; g++) {
      const gx = x + (g + 0.5) * (plankW / 9);
      ctx.lineWidth = 1 + (g % 2);
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      for (let y = 0; y <= 512; y += 64) {
        ctx.lineTo(gx + Math.sin(y * 0.02 + i * 1.7 + g) * 2.2, y);
      }
      ctx.stroke();
    }

    // Plank seam
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();

    // Horizontal board joint
    const jointY = ((i * 173 + 90) % 420) + 45;
    ctx.beginPath();
    ctx.moveTo(x, jointY);
    ctx.lineTo(x + plankW, jointY);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createTatamiTexture(baseHex = '#c7cca6', lineHex = '#8d966c') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Fine woven rush lines
  ctx.strokeStyle = lineHex;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 1;
  for (let y = 0; y < 512; y += 4) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  }
  ctx.globalAlpha = 0.7;
  ctx.strokeStyle = '#5f6948';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 504);
  ctx.strokeRect(260, 4, 248, 248);
  ctx.strokeRect(260, 260, 248, 248);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createPlasterTexture(baseHex = '#dfd0c0') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle architectural matte grain
  for (let i = 0; i < 3600; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)';
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRugTexture(mainHex = '#b85d43', borderHex = '#e6c8a2') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = borderHex;
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = mainHex;
  ctx.fillRect(28, 28, 456, 456);

  // Subtle tufted knit noise
  for (let y = 0; y < 512; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(0, y, 512, 3);
  }

  // Woven geometric diamond accent
  ctx.strokeStyle = borderHex;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, 416, 416);
  ctx.beginPath();
  ctx.moveTo(256, 86); ctx.lineTo(426, 256); ctx.lineTo(256, 426); ctx.lineTo(86, 256);
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createTextSignTexture(text, bgHex, borderHex = '#ffffff', textHex = '#ffffff', width = 512, height = 128) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = bgHex;
  ctx.beginPath();
  ctx.roundRect(8, 8, width - 16, height - 16, 26);
  ctx.fill();

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = textHex;
  ctx.font = `700 ${Math.round(height * 0.44)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2 + 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createShippingLabelTexture(orderLabel = '#101') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 244, 180);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px monospace';
  ctx.fillText(`LUCKY ${orderLabel}`, 18, 44);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(18, 58, 220, 4);

  // Cute barcode stripes
  for (let x = 22; x < 234; x += 9) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x, 80, (x % 3 === 0) ? 5 : 2.5, 62);
  }
  ctx.fillStyle = '#ec4899';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('♥ THANK YOU ♥', 48, 172);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
