// Makes small, fast WebP copies of the pictures in design/. Run with: npm run images
import sharp from 'sharp'
const I = 'design/images/', OUT = 'src/assets/img/'
const jobs = [
  ['me-cutout', [532, 1064]], ['roadmate', [496, 992]], ['milktrack', [496, 992]],
  ['myclinic', [572, 1143]], ['furniture-store', [572, 1143]], ['healthy-lifestyle', [572, 1143]],
  ['graphic-grasp-logo', [320, 560]],
]
// Design Explorations: [name, folder, slides in order]. Text for each slide is in src/config/explorations.ts
const G = 'Graphic design work /', SLIDES = 'src/assets/explorations/'
const explorations = [
  ['gatekeeper', '1', ['Instagram post - 1.jpg', 'Instagram post - 2.jpg', 'Instagram post - 3.jpg', 'Instagram post - 4.jpg']],
  ['contacts', '2', ['IMG_3449.PNG', 'IMG_3450.PNG', 'IMG_3454.PNG', 'IMG_3452.PNG', 'IMG_3453.PNG']],
  ['button', '3', ['Buttons.png', 'What is a button.png', 'Types.png', 'States.png', 'Hierarchy, colour, size.png', 'Label, size, place.png', 'UX laws.png']],
]
const slide = (from, to, width) => sharp(from).flatten({ background: '#fff' })
  .resize({ width, height: width * 1.25, fit: 'cover', withoutEnlargement: true }).webp({ quality: 84 }).toFile(to)
await Promise.all([
  ...jobs.flatMap(([n, ws]) => ws.map((w, i) =>
    sharp(I + n + '.png').resize({ width: w }).webp({ quality: 82 }).toFile(`${OUT}${n}-${i ? 'lg' : 'sm'}.webp`))),
  ...explorations.flatMap(([n, folder, list]) => list.flatMap((file, i) => {
    const from = `${G}${folder}/${file}`, to = `${SLIDES}${n}-${i + 1}-`
    return [...(i ? [] : [slide(from, to + 'thumb.webp', 320)]), slide(from, to + 'sm.webp', 720), slide(from, to + 'lg.webp', n === 'button' ? 1080 : 1440)]
  })),
  // The caption is covered with the card's own white. The original in design/ is unchanged.
  sharp('design/desk/photo-print.png')
    .composite([{ input: { create: { width: 230, height: 50, channels: 3, background: '#fff' } }, left: 40, top: 325 }]).webp({ quality: 86 }).toFile(OUT + 'photo-print.webp'),
])
