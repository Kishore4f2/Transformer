const ffmpeg = require('ffmpeg-static');
const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitled design.mp4');
const outputDir = path.join(process.cwd(), 'public/images/transformer-sequence');

async function extractFrames() {
    console.log('--- FRAME EXTRACTION (MP4 to WebP) ---');
    console.log(`Input: ${inputPath}`);
    console.log(`Output Dir: ${outputDir}`);

    // Create output pattern (e.g., 001.png)
    const outputPattern = path.join(outputDir, '%03d.png');

    // Remove existing sequence files
    try {
        if (fs.existsSync(outputDir)) {
            const files = fs.readdirSync(outputDir);
            for (const file of files) {
                if (file.endsWith('.mp4') || file.endsWith('.zip')) continue;
                if (file.match(/^\d+\.(webp|png)$/)) {
                    fs.unlinkSync(path.join(outputDir, file));
                }
            }
            console.log('Cleaned up old frames.');
        } else {
            fs.mkdirSync(outputDir, { recursive: true });
        }
    } catch (e) {
        console.warn('Cleanup warning:', e.message); // Not e??
    }

    // FFmpeg command - Extract to PNG
    const args = [
        '-y',
        '-i', inputPath,
        '-vf', 'fps=24',
        outputPattern
    ];

    console.log(`Running: "${ffmpeg}" ${args.join(' ')}`);

    execFile(ffmpeg, args, async (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${error.message}`);
            return;
        }
        if (stderr) {
            // Log only last part or important info to avoid spam
            console.log('FFmpeg Output (truncated):', stderr.slice(-500));
        }
        console.log('FFmpeg process exited.');

        // Convert PNGs to WebP using Sharp
        try {
            const finalFiles = fs.readdirSync(outputDir);
            const pngFiles = finalFiles.filter(f => f.match(/^\d+\.png$/));
            pngFiles.sort((a, b) => parseInt(a) - parseInt(b));

            console.log(`Extracted ${pngFiles.length} PNG frames. Converting to WebP...`);

            const sharp = require('sharp');
            let convertedCount = 0;

            for (const png of pngFiles) {
                const inputPng = path.join(outputDir, png);
                const outputWebp = path.join(outputDir, png.replace('.png', '.webp'));

                await sharp(inputPng)
                    .resize({ width: 1920, withoutEnlargement: true }) // Ensure sizing
                    .webp({ quality: 75 })
                    .toFile(outputWebp);

                fs.unlinkSync(inputPng); // Delete temp PNG
                convertedCount++;

                if (convertedCount % 20 === 0) console.log(`Converted ${convertedCount}/${pngFiles.length}`);
            }

            console.log(`SUCCESS: Converted ${convertedCount} frames to WebP.`);
            console.log(`TOTAL FRAMES FOR COMPONENT: ${convertedCount}`);

        } catch (e) {
            console.error('Conversion/Verification failed', e);
        }
    });
}

extractFrames();
