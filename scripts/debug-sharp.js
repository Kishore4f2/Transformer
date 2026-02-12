const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitleddesign-ezgif.com-video-to-webp-converter.webp');

async function debug() {
    try {
        console.log('Checking sharp version...');
        console.log(require('sharp/package.json').version);

        console.log(`Reading metadata from: ${inputPath} with animated: true`);
        const image = sharp(inputPath, { animated: true });
        const metadata = await image.metadata();
        console.log('Metadata pages:', metadata.pages);
        console.log('Metadata:', JSON.stringify(metadata, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
}

debug();
