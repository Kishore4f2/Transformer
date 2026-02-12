const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(process.cwd(), 'public/images/transformer-sequence');
const totalFrames = 240;
const width = 1920;
const height = 1080;

async function generatePlaceholders() {
    console.log('--- GENERATING PLACEHOLDERS ---');
    console.log(`Output Dir: ${outputDir}`);

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Clean up
    const files = fs.readdirSync(outputDir);
    for (const file of files) {
        if (file.endsWith('.webp') || file.endsWith('.png')) {
            if (file.startsWith('Untitled')) continue; // keep source
            fs.unlinkSync(path.join(outputDir, file));
        }
    }

    // Create a base SVG template
    const createSvg = (i) => `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#111" />
        <rect x="0" y="${(i / totalFrames) * height}" width="100%" height="20" fill="#00ffcc" />
        <text x="50%" y="50%" font-family="monospace" font-size="100" fill="#333" text-anchor="middle" dominant-baseline="middle">FRAME ${i}</text>
        <text x="50%" y="60%" font-family="monospace" font-size="50" fill="#555" text-anchor="middle">Sequence Placeholder</text>
    </svg>
    `;

    for (let i = 1; i <= totalFrames; i++) {
        const svgBuffer = Buffer.from(createSvg(i));
        const outputPath = path.join(outputDir, `${i}.webp`);

        try {
            await sharp(svgBuffer)
                .webp()
                .toFile(outputPath);

            if (i % 20 === 0) console.log(`Generated ${i}/${totalFrames}`);
        } catch (e) {
            console.error(`Failed to generate ${i}:`, e);
        }
    }
    console.log('--- GENERATION COMPLETE ---');
}

generatePlaceholders();
