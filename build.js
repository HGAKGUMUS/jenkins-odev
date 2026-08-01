const fs = require("fs");
const sum = require("./sum");

fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.txt", `2 + 3 = ${sum(2, 3)}\nBuild zamani: ${new Date().toISOString()}\n`);

console.log("Build tamam -> dist/index.txt olusturuldu");