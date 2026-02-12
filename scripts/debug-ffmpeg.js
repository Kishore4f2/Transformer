const ffmpeg = require('ffmpeg-static');
const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitleddesign-ezgif.com-video-to-webp-converter.webp');
const outputDir = path.join(process.cwd(), 'public/images/transformer-sequence');
const logFile = path.join(process.cwd(), 'ffmpeg-error.log');

const args = ['-y', '-i', inputPath, '-vframes', '1', path.join(outputDir, 'debug.jpg')];

console.log(`Running ffmpeg... logging to ${logFile}`);

const child = execFile(ffmpeg, args);

const logStream = fs.createWriteStream(logFile);

child.stdout.pipe(logStream);
child.stderr.pipe(logStream);

child.on('close', (code) => {
    console.log(`FFmpeg exited with code ${code}`);
    console.log('--- LOG CONTENT ---');
    console.log(fs.readFileSync(logFile, 'utf8'));
});
