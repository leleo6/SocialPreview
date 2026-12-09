/**
 * Draws procedural placeholder artwork onto an offscreen canvas and returns a JPEG data URL.
 * @param {number} n
 * @param {number} [w=600]
 * @param {number} [h=750]
 * @returns {string}
 */
export function ph(n, w = 600, h = 750) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  const palettes = [
    ['#1f2a37', '#8fa3b8', '#e8ddd0'],
    ['#3d2b28', '#a56a5a', '#f1d9c9'],
    ['#111', '#666', '#e5e5e5'],
    ['#22372b', '#7d9b76', '#eae6cf'],
  ];
  const P = palettes[n % 4];
  const g = x.createLinearGradient(0, 0, w * 0.3, h);
  g.addColorStop(0, P[0]);
  g.addColorStop(1, P[1]);
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  x.fillStyle = P[2];

  if (n % 3 === 0) {
    x.beginPath();
    x.arc(w * 0.65, h * 0.3, w * 0.13, 0, 7);
    x.fill();
    [0.62, 0.74, 0.86].forEach((y, i) => {
      x.fillStyle = P[2 - i] || P[0];
      x.globalAlpha = 0.7;
      x.beginPath();
      x.moveTo(0, h);
      x.lineTo(0, h * y);
      x.bezierCurveTo(w * 0.3, h * (y - 0.18 + i * 0.05), w * 0.6, h * (y + 0.1), w, h * (y - 0.06));
      x.lineTo(w, h);
      x.fill();
    });
  } else if (n % 3 === 1) {
    x.translate(w / 2, h / 2);
    x.globalAlpha = 0.55;
    for (let i = 0; i < 14; i++) {
      x.rotate(0.9);
      x.beginPath();
      x.ellipse(w * 0.18, 0, w * 0.2, w * 0.08, 0, 0, 7);
      x.fill();
    }
    x.globalAlpha = 1;
    x.beginPath();
    x.arc(0, 0, w * 0.05, 0, 7);
    x.fill();
  } else {
    x.strokeStyle = P[2];
    for (let i = 0; i < 22; i++) {
      x.globalAlpha = 0.15 + (i % 4) * 0.15;
      x.lineWidth = 2 + (i % 5) * 3;
      x.beginPath();
      for (let a = 0; a <= w; a += 20) {
        x.lineTo(a, (i * h) / 20 + Math.sin(a / 70 + i) * 22);
      }
      x.stroke();
    }
  }

  return c.toDataURL('image/jpeg', 0.82);
}

/**
 * Crops or contains an image File to a target aspect ratio and compresses it as JPEG.
 * @param {File} file
 * @param {number} [ratio]
 * @param {boolean} [contain=false]
 * @returns {Promise<string>}
 */
export async function crop(file, ratio, contain = false) {
  const img = await createImageBitmap(file);
  let w = img.width;
  let h = img.height;

  if (contain) {
    const c = document.createElement('canvas');
    c.width = Math.min(1080, Math.max(w, h * ratio));
    c.height = c.width / ratio;
    const x = c.getContext('2d');
    const s = Math.min(c.width / w, c.height / h);
    x.fillStyle = '#000';
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(img, (c.width - w * s) / 2, (c.height - h * s) / 2, w * s, h * s);
    return c.toDataURL('image/jpeg', 0.85);
  }

  if (ratio) {
    if (w / h > ratio) w = h * ratio;
    else h = w / ratio;
  }

  const k = Math.min(1, 1080 / w);
  const c = document.createElement('canvas');
  c.width = w * k;
  c.height = h * k;
  c.getContext('2d').drawImage(img, (img.width - w) / 2, (img.height - h) / 2, w, h, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.85);
}

/**
 * Processes a list of image files in parallel.
 * @param {FileList|File[]} files
 * @param {number} [ratio]
 * @param {boolean} [contain=false]
 * @returns {Promise<string[]>}
 */
export function cropAll(files, ratio, contain = false) {
  return Promise.all([...files].map((f) => crop(f, ratio, contain)));
}
