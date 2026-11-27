import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');
const htmlFile = path.join(projectRoot, 'documentacao', 'documento_entrega.html');
const pdfFile = path.join(projectRoot, 'Documentacao_App_Inatel_FelipeFroes.pdf');

const chromePath = 'C:\\Program Files\\Google\Chrome\\Application\\chrome.exe';
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

let browser = null;
if (fs.existsSync(chromePath)) {
  browser = chromePath;
} else if (fs.existsSync(edgePath)) {
  browser = edgePath;
}

if (!browser) {
  console.error('Nenhum navegador (Chrome ou Edge) encontrado para compilar o PDF.');
  process.exit(1);
}

console.log(`Gerando PDF a partir de ${htmlFile}...`);
try {
  execSync(`"${browser}" --headless=new --disable-gpu --no-pdf-header-footer "--print-to-pdf=${pdfFile}" "${htmlFile}"`, {
    stdio: 'inherit'
  });
  console.log(`PDF gerado com sucesso em: ${pdfFile}`);
} catch (err) {
  console.error('Erro ao compilar PDF:', err.message);
}
