const fs = require('node:fs');

if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
}

fs.copyFileSync('src/index.html', 'dist/index.html');

console.log('Build completado en la ruta dist/');