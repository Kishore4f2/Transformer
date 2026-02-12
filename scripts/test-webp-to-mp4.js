const ffmpeg = require('ffmpeg-static');
const { execFile } = require('child_process');
const path = require('path');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitleddesign-ezgif.com-video-to-webp-converter.webp');
const outputPath = path.join(process.cwd(), 'public/images/transformer-sequence/transformer.mp4');

const args = ['-y', '-i', inputPath, outputPath];

console.log(`Running ffmpeg: ${args.join(' ')}`);

execFile(ffmpeg, args, (error, stdout, stderr) => {
    if (error) {
        console.error('Error:', error.message);
    }
    if (stderr) {
        console.log('Stderr:', stderr);
    }
    console.log('Done.');
});
