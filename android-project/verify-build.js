#!/usr/bin/env node

/**
 * Script de verificación del proyecto
 * Verifica que todos los archivos necesarios existan y estén correctos
 */

const fs = require('fs');
const path = require('path');

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  reset: '\x1b[0m'
};

console.log(`\n${colors.blue}═══════════════════════════════════════${colors.reset}`);
console.log(`${colors.blue}  Verificación de Chanting Studios App${colors.reset}`);
console.log(`${colors.blue}═══════════════════════════════════════${colors.reset}\n`);

const requiredFiles = [
  'App.js',
  'package.json',
  'app.json',
  'babel.config.js',
  'metro.config.js',
  'src/screens/HomeScreen.js',
  'src/screens/LiveScreen.js',
  'src/screens/NewsScreen.js',
  'src/screens/PodcastsScreen.js',
  'src/screens/ProfileScreen.js',
  'src/components/MiniPlayer.js',
  'src/services/playerStore.js',
];

let allGood = true;

console.log('📁 Verificando archivos del proyecto...\n');

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  if (exists) {
    console.log(`${colors.green}✓${colors.reset} ${file}`);
  } else {
    console.log(`${colors.red}✗${colors.reset} ${file} ${colors.red}(faltante)${colors.reset}`);
    allGood = false;
  }
});

console.log('\n📦 Verificando node_modules...\n');
const nodeModulesExists = fs.existsSync(path.join(__dirname, 'node_modules'));
if (nodeModulesExists) {
  console.log(`${colors.green}✓${colors.reset} node_modules instalado`);
} else {
  console.log(`${colors.red}✗${colors.reset} node_modules no encontrado. Ejecuta: npm install`);
  allGood = false;
}

console.log('\n📋 Verificando package.json...\n');
try {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
  const requiredDeps = ['react', 'react-native', 'expo', 'zustand', '@react-navigation/native'];
  
  requiredDeps.forEach(dep => {
    if (pkg.dependencies[dep]) {
      console.log(`${colors.green}✓${colors.reset} ${dep}`);
    } else {
      console.log(`${colors.red}✗${colors.reset} ${dep} ${colors.red}(faltante)${colors.reset}`);
      allGood = false;
    }
  });
} catch (error) {
  console.log(`${colors.red}✗${colors.reset} Error leyendo package.json: ${error.message}`);
  allGood = false;
}

console.log(`\n${colors.blue}═══════════════════════════════════════${colors.reset}\n`);

if (allGood) {
  console.log(`${colors.green}✅ ¡Todo listo! La aplicación está configurada correctamente.${colors.reset}\n`);
  console.log(`Para iniciar el servidor de desarrollo, ejecuta:`);
  console.log(`${colors.yellow}npm start${colors.reset}\n`);
  process.exit(0);
} else {
  console.log(`${colors.red}❌ Hay problemas con la configuración.${colors.reset}`);
  console.log(`${colors.yellow}Por favor, revisa los errores arriba.${colors.reset}\n`);
  process.exit(1);
}
