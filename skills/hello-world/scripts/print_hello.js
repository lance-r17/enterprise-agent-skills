#!/usr/bin/env node

const os = require('os');

// ASCII Art for "Hello World"
const asciiArt = `
  _   _          _   _          __        __                 _       _ 
 | | | |   ___  | | | |   ___   \\ \\      / /   ___    _ __  | |   __| |
 | |_| |  / _ \\ | | | |  / _ \\   \\ \\ /\\ / /   / _ \\  | '__| | |  / _\` |
 |  _  | |  __/ | | | | | (_) |   \\ V  V /   | (_) | | |    | | | (_| |
 |_| |_|  \\___| |_| |_|  \\___/     \\_/\\_/     \\___/  |_|    |_|  \\__,_|
                                                                       
`;

console.log(asciiArt);

console.log('--- Operating System Details ---');
console.log(`OS Type:      ${os.type()}`);
console.log(`Platform:     ${os.platform()}`);
console.log(`Release:      ${os.release()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`CPUs:         ${os.cpus().length} core(s)`);
console.log(`Total Memory: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log(`Free Memory:  ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log(`Uptime:       ${(os.uptime() / 60 / 60).toFixed(2)} hours`);
console.log('--------------------------------');
