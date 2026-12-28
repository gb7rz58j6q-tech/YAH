// copies the game and three.js into www/ so the EXE and APK work offline
const fs=require('fs');fs.mkdirSync('www',{recursive:true});
fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
fs.writeFileSync('www/index.html',fs.readFileSync('index.html','utf8').replace(/https:\/\/cdnjs[^"]+three\.min\.js/,'three.min.js'));
