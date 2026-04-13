const fs = require('fs');
const os = require('os');
const path = require('path');

// 1. 原始 JSON 对象
const data = {"SLicense":"RHJlYW1OeWE=#0#4/12/2026"};

// 2. 紧凑 JSON 字符串（无空格、无换行）
const jsonString = JSON.stringify(data);

// 3. 转为 UTF-8 Buffer
const buffer = Buffer.from(jsonString, 'utf8');

// 4. 转为十六进制字符串（等效于 `xxd -p`）
const hexString = buffer.toString('hex');

// 5. 目标文件路径
const homeDir = os.homedir();
// const outputPath = path.join(homeDir, '.config', 'Typora', 'profile.data');
const outputPath = path.join('./profile.data');

// 确保目录存在
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

// 6. 写入文件（无换行）
fs.writeFileSync(outputPath, hexString);

console.log(`Hex data written to: ${outputPath}`);

console.log(`RHJlYW1OeWE=解码结果: ${Buffer.from("RHJlYW1OeWE=", 'base64').toString('utf8')}`)
console.log(`RHJlYW1OeWEyMDI2解码结果: ${Buffer.from("RHJlYW1OeWEyMDI2", 'base64').toString('utf8')}`)
console.log(`btoa: ${btoa('DreamNya')}`)
console.log(`btoa: ${Buffer.from('DreamNya').toString('base64')}`)

