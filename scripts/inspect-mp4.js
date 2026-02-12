const ffmpeg = require('ffmpeg-static');
const { execFile } = require('child_process');
const path = require('path');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitled design.mp4');

const args = ['-i', inputPath];

console.log(`Inspecting: ${inputPath}`);

execFile(ffmpeg, args, (error, stdout, stderr) => {
    // FFmpeg writes file info to stderr
    console.log(stderr);
});
