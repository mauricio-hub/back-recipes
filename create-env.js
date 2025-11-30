import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cambia este valor por tu API key real de Spoonacular
const SPOON_KEY = 'PONDRAS_TU_API_KEY_AQUI';

const envContent = `SPOON_KEY=${SPOON_KEY}
PORT=3000
`;

const envPath = join(__dirname, '.env');

try {
  writeFileSync(envPath, envContent, { encoding: 'utf8' });
  console.log('✅ Archivo .env creado exitosamente en:', envPath);
  console.log('\n📝 Contenido:');
  console.log(envContent);
  console.log('\n⚠️  IMPORTANTE: Edita create-env.js y cambia SPOON_KEY por tu API key real');
} catch (error) {
  console.error('❌ Error creando .env:', error.message);
}

