const fs = require('fs');
const path = require('path');

const root = __dirname;
const supportedExtensions = new Set(['.avif', '.gif', '.jpeg', '.jpg', '.png', '.webp']);

function listImages(relativeDirectory) {
  const directory = path.join(root, relativeDirectory);
  if (!fs.statSync(directory).isDirectory()) {
    throw new Error('Image folder not found: ' + directory);
  }

  return fs.readdirSync(directory, { withFileTypes: true })
    .filter(function (entry) {
      return entry.isFile() && supportedExtensions.has(path.extname(entry.name).toLowerCase());
    })
    .map(function (entry) {
      return entry.name;
    })
    .sort(function (first, second) {
      return first.localeCompare(second);
    });
}

const gallery = listImages(path.join('assets', 'images', 'gallery'));
const hero = listImages(path.join('assets', 'images', 'hero'));
const preferredGallery = 'comfort-suites-pecos-gallery-interior.webp';
const preferredHero = 'comfort-suites-pecos-hero-wide.jpg';

if (gallery.includes(preferredGallery)) {
  gallery.splice(gallery.indexOf(preferredGallery), 1);
  gallery.unshift(preferredGallery);
}

if (hero.includes(preferredHero)) {
  hero.splice(hero.indexOf(preferredHero), 1);
  hero.unshift(preferredHero);
}

const manifestPath = path.join(root, 'assets', 'images', 'image-manifest.json');
const manifest = { gallery: gallery, hero: hero };
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log('Updated ' + manifestPath + ' with ' + gallery.length + ' gallery images and ' + hero.length + ' hero images.');
