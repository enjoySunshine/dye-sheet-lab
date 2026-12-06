const esbuild = require('esbuild');
const path = require('path');
const os = require('os');

const outfile = path.join(os.tmpdir(), 'dye-sheet-bundle.cjs');
esbuild.buildSync({
  entryPoints: [path.join(__dirname, '..', 'packages', 'image-q', 'src', 'index.ts')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile,
  logLevel: 'silent',
});

const iq = require(outfile);

function sheet(r, g, b, a) {
  const page = new iq.utils.PointContainer();
  page.setWidth(2);
  page.setHeight(1);
  const cells = page.getPointArray();
  cells.push(iq.utils.Point.createByRGBA(r, g, b, a));
  cells.push(iq.utils.Point.createByRGBA(r, g, b, a));
  return page;
}

function luma(r, g, b, a) {
  return iq.utils.Point.createByRGBA(r, g, b, a).getLuminosity(true);
}

function line(tag, value) {
  console.log(tag + ' ' + value.toFixed(4));
}

line('red', luma(255, 0, 0, 255));
line('blue', luma(0, 0, 255, 255));
line('gray', luma(128, 128, 128, 255));
line('warm', luma(200, 40, 20, 255));
line('cool', luma(20, 40, 200, 255));
line('veil', luma(200, 40, 20, 128));
line('pair', iq.quality.ssim(sheet(200, 40, 20, 255), sheet(20, 40, 200, 255)));
line('ink', iq.quality.ssim(sheet(255, 0, 0, 255), sheet(0, 0, 255, 255)));
line('same', iq.quality.ssim(sheet(255, 0, 0, 255), sheet(255, 0, 0, 255)));
