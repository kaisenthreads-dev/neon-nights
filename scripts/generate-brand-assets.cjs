// NOT run automatically (not wired into any npm script) — this overwrites
// resources/icon.png AND resources/splash.png / splash-dark.png from the
// plain logo.png. Since splash.png is now the custom photo splash and
// icon.png is a hand-tuned upscale, only run this manually if you actually
// want to blow both away and start over from the raw logo.
const sharp = require("sharp");
const path = require("path");

const VOID = { r: 10, g: 10, b: 13, alpha: 1 };
const LOGO = path.join(__dirname, "..", "public", "logo.png");
const OUT = path.join(__dirname, "..", "resources");

async function composite(size, logoFraction, outFile) {
  const logoSize = Math.round(size * logoFraction);
  const logo = await sharp(LOGO)
    .resize(logoSize, logoSize, { kernel: sharp.kernel.lanczos3 })
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: VOID,
    },
  })
    .composite([{ input: logo, gravity: "center" }])
    .png()
    .toFile(path.join(OUT, outFile));

  console.log(`Wrote ${outFile} (${size}x${size}, logo ${logoSize}px)`);
}

async function main() {
  await composite(1024, 0.6, "icon.png");
  await composite(2732, 0.32, "splash.png");
  await composite(2732, 0.32, "splash-dark.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
