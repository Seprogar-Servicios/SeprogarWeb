/**
 * Carga especialidades + trabajos de ejemplo + fotos al bucket `catalogo`.
 *
 * Uso (remoto):
 *   $env:VITE_SUPABASE_URL="https://xxxx.supabase.co"
 *   $env:SUPABASE_SERVICE_ROLE_KEY="..."
 *   node scripts/seed-catalogo-promocion.mjs
 *
 * Nunca pongas service_role en VITE_* ni en el front.
 */
import { createClient } from '@supabase/supabase-js';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const imgDir = resolve(root, 'public/img');

const SUPABASE_URL = process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL;
const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE) {
  console.error('Faltan VITE_SUPABASE_URL (o SUPABASE_URL) y SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function mimeFor(file) {
  const ext = extname(file).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  return 'image/jpeg';
}

async function upload(file, path) {
  const local = resolve(imgDir, file);
  if (!existsSync(local)) throw new Error(`No existe ${local}`);
  const body = readFileSync(local);
  const { error } = await supabase.storage.from('catalogo').upload(path, body, {
    contentType: mimeFor(file),
    upsert: true,
  });
  if (error) throw new Error(`${path}: ${error.message}`);
  console.log(`media OK  ${path}`);
}

const uploads = [
  // Fotos reales Seprogar
  { file: 'Seprogar-Trabajos-01.jpeg', path: 'trabajos/Seprogar-Trabajos-01.jpeg' },
  { file: 'Seprogar-Trabajos-02.jpeg', path: 'trabajos/Seprogar-Trabajos-02.jpeg' },
  { file: 'Seprogar-Trabajos-04.jpeg', path: 'trabajos/Seprogar-Trabajos-04.jpeg' },
  { file: 'Seprogar-Trabajos-05.jpeg', path: 'trabajos/Seprogar-Trabajos-05.jpeg' },
  { file: 'Seprogar-Trabajos-06.jpeg', path: 'trabajos/Seprogar-Trabajos-06.jpeg' },
  { file: 'Seprogar-Trabajos-07.jpeg', path: 'trabajos/Seprogar-Trabajos-07.jpeg' },
  { file: 'Seprogar-Trabajos-08.jpeg', path: 'trabajos/Seprogar-Trabajos-08.jpeg' },
  // Placeholders generados (reemplazables desde el admin con fotos reales)
  { file: 'ejemplo-cerrajeria.jpg', path: 'trabajos/ejemplo-cerrajeria.jpg' },
  { file: 'ejemplo-destapacion.jpg', path: 'trabajos/ejemplo-destapacion.jpg' },
  { file: 'ejemplo-aa.jpg', path: 'trabajos/ejemplo-aa.jpg' },
  { file: 'ejemplo-heladeras.jpg', path: 'trabajos/ejemplo-heladeras.jpg' },
  { file: 'ejemplo-vidrios.jpg', path: 'trabajos/ejemplo-vidrios.jpg' },
  // Portadas
  { file: 'ejemplo-cerrajeria.jpg', path: 'especialidades/cerrajeria-portada.jpg' },
  { file: 'ejemplo-destapacion.jpg', path: 'especialidades/destapacion-portada.jpg' },
  { file: 'Seprogar-Trabajos-07.jpeg', path: 'especialidades/electricidad-portada.jpeg' },
  { file: 'Seprogar-Trabajos-04.jpeg', path: 'especialidades/gas-portada.jpeg' },
  { file: 'Seprogar-Trabajos-01.jpeg', path: 'especialidades/plomeria-portada.jpeg' },
  { file: 'ejemplo-aa.jpg', path: 'especialidades/refrigeracion-aa-portada.jpg' },
  { file: 'ejemplo-heladeras.jpg', path: 'especialidades/refrigeracion-heladeras-portada.jpg' },
  { file: 'ejemplo-vidrios.jpg', path: 'especialidades/vidrios-portada.jpg' },
];

const especialidades = [
  {
    id: '11111111-1111-1111-1111-111111111201',
    nombre: 'Cerrajería',
    slug: 'cerrajeria',
    descripcion_breve: 'Aperturas, cambios de cerradura y seguridad del hogar',
    descripcion_completa:
      'Servicio de cerrajería: apertura de puertas, cambio y reparación de cerraduras, instalación de cerraduras de seguridad y asesoramiento para reforzar accesos.',
    imagen_portada: 'especialidades/cerrajeria-portada.jpg',
    orden: 1,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111202',
    nombre: 'Destapación',
    slug: 'destapacion',
    descripcion_breve: 'Destapaciones de cañerías, cloacas y desagües',
    descripcion_completa:
      'Destapación de cañerías, cámaras cloacales y desagües. Diagnóstico rápido y solución de obstrucciones en baños, cocinas y redes domiciliarias.',
    imagen_portada: 'especialidades/destapacion-portada.jpg',
    orden: 2,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111203',
    nombre: 'Electricidad',
    slug: 'electricidad',
    descripcion_breve: 'Instalaciones y reparaciones eléctricas profesionales',
    descripcion_completa:
      'Instalaciones eléctricas, tableros, luminarias, reparación de fallas y mantenimiento. Trabajo ordenado y seguro para hogar y comercio.',
    imagen_portada: 'especialidades/electricidad-portada.jpeg',
    orden: 3,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111204',
    nombre: 'Gas',
    slug: 'gas',
    descripcion_breve: 'Instalaciones de gas seguras y certificadas',
    descripcion_completa:
      'Instalaciones de gas natural y envasado, detección de fugas, revisión de medidores, mantenimiento y trabajos con criterio de seguridad.',
    imagen_portada: 'especialidades/gas-portada.jpeg',
    orden: 4,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111205',
    nombre: 'Plomería',
    slug: 'plomeria',
    descripcion_breve: 'Instalaciones y reparaciones de plomería',
    descripcion_completa:
      'Reparación de fugas, instalaciones sanitarias, termotanques, bombas de agua y mantenimiento general de plomería.',
    imagen_portada: 'especialidades/plomeria-portada.jpeg',
    orden: 5,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111206',
    nombre: 'Refrigeración AA',
    slug: 'refrigeracion-aa',
    descripcion_breve: 'Instalación y service de aires acondicionados',
    descripcion_completa:
      'Instalación, mantenimiento y reparación de equipos de aire acondicionado split. Service preventivo y solución de fallas.',
    imagen_portada: 'especialidades/refrigeracion-aa-portada.jpg',
    orden: 6,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111207',
    nombre: 'Refrigeración Heladeras',
    slug: 'refrigeracion-heladeras',
    descripcion_breve: 'Reparación y service de heladeras',
    descripcion_completa:
      'Diagnóstico y reparación de heladeras y freezers: fallas de frío, ruidos, termostatos y mantenimiento general.',
    imagen_portada: 'especialidades/refrigeracion-heladeras-portada.jpg',
    orden: 7,
    publicado: true,
  },
  {
    id: '11111111-1111-1111-1111-111111111208',
    nombre: 'Vidrios',
    slug: 'vidrios',
    descripcion_breve: 'Colocación y cambio de vidrios',
    descripcion_completa:
      'Cambio y colocación de vidrios en ventanas y aberturas, reparación de cristales y asesoramiento de espesores y seguridad.',
    imagen_portada: 'especialidades/vidrios-portada.jpg',
    orden: 8,
    publicado: true,
  },
];

const trabajos = [
  {
    id: '22222222-2222-2222-2222-222222222301',
    especialidad_id: '11111111-1111-1111-1111-111111111201',
    titulo: 'Cambio de cerradura de seguridad',
    descripcion: 'Reemplazo de cerradura y ajuste de mecanismo en puerta de acceso.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666301',
      storage_path: 'trabajos/ejemplo-cerrajeria.jpg',
      alt_text: 'Cambio de cerradura de seguridad',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222302',
    especialidad_id: '11111111-1111-1111-1111-111111111202',
    titulo: 'Destapación de cañería cloacal',
    descripcion: 'Intervención con máquina destapadora para liberar obstrucción en desagüe.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666302',
      storage_path: 'trabajos/ejemplo-destapacion.jpg',
      alt_text: 'Destapación de cañería',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222303',
    especialidad_id: '11111111-1111-1111-1111-111111111203',
    titulo: 'Instalación eléctrica de bomba de agua',
    descripcion: 'Conexión eléctrica protegida y tablero para sistema de bombeo exterior.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666303',
      storage_path: 'trabajos/Seprogar-Trabajos-07.jpeg',
      alt_text: 'Instalación eléctrica de bomba de agua',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222304',
    especialidad_id: '11111111-1111-1111-1111-111111111204',
    titulo: 'Instalación de gas exterior',
    descripcion: 'Tendido de cañería de gas en exterior con fusión y tendido en zanja.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666304',
      storage_path: 'trabajos/Seprogar-Trabajos-04.jpeg',
      alt_text: 'Instalación de gas exterior',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222305',
    especialidad_id: '11111111-1111-1111-1111-111111111204',
    titulo: 'Instalación de gas interior',
    descripcion: 'Montaje de cañería de gas en interior con herramientas y nivelación.',
    orden: 2,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666305',
      storage_path: 'trabajos/Seprogar-Trabajos-05.jpeg',
      alt_text: 'Instalación de gas interior',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222306',
    especialidad_id: '11111111-1111-1111-1111-111111111204',
    titulo: 'Revisión de presión de gas',
    descripcion: 'Control con manómetro en instalación de medidores.',
    orden: 3,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666306',
      storage_path: 'trabajos/Seprogar-Trabajos-06.jpeg',
      alt_text: 'Revisión de presión de gas',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222307',
    especialidad_id: '11111111-1111-1111-1111-111111111204',
    titulo: 'Instalación de medidores de gas',
    descripcion: 'Batería de medidores con cañería amarilla y conexiones certificables.',
    orden: 4,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666307',
      storage_path: 'trabajos/Seprogar-Trabajos-08.jpeg',
      alt_text: 'Instalación de medidores de gas',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222308',
    especialidad_id: '11111111-1111-1111-1111-111111111205',
    titulo: 'Instalación de termotanque',
    descripcion: 'Colocación de termotanque eléctrico con conexiones sanitarias.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666308',
      storage_path: 'trabajos/Seprogar-Trabajos-01.jpeg',
      alt_text: 'Instalación de termotanque',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222309',
    especialidad_id: '11111111-1111-1111-1111-111111111205',
    titulo: 'Instalación de bombas de agua',
    descripcion: 'Sistema de bombeo con cañerías y tablero de comando.',
    orden: 2,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666309',
      storage_path: 'trabajos/Seprogar-Trabajos-02.jpeg',
      alt_text: 'Instalación de bombas de agua',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222310',
    especialidad_id: '11111111-1111-1111-1111-111111111206',
    titulo: 'Instalación de aire acondicionado split',
    descripcion: 'Montaje de unidad interior y conexiones de refrigeración.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666310',
      storage_path: 'trabajos/ejemplo-aa.jpg',
      alt_text: 'Instalación de aire acondicionado',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222311',
    especialidad_id: '11111111-1111-1111-1111-111111111207',
    titulo: 'Service de heladera',
    descripcion: 'Diagnóstico y reparación de sistema de frío en heladera domiciliaria.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666311',
      storage_path: 'trabajos/ejemplo-heladeras.jpg',
      alt_text: 'Service de heladera',
    },
  },
  {
    id: '22222222-2222-2222-2222-222222222312',
    especialidad_id: '11111111-1111-1111-1111-111111111208',
    titulo: 'Colocación de vidrio en ventana',
    descripcion: 'Cambio e instalación de panel de vidrio en abertura residencial.',
    orden: 1,
    publicado: true,
    foto: {
      id: '66666666-6666-6666-6666-666666666312',
      storage_path: 'trabajos/ejemplo-vidrios.jpg',
      alt_text: 'Colocación de vidrio en ventana',
    },
  },
];

async function upsertEspecialidades() {
  const { error } = await supabase.from('especialidades').upsert(especialidades, { onConflict: 'id' });
  if (error) throw error;
  console.log(`especialidades OK  ${especialidades.length}`);
}

async function upsertTrabajosYFotos() {
  const rows = trabajos.map(({ foto: _f, ...rest }) => rest);
  const { error } = await supabase.from('trabajos').upsert(rows, { onConflict: 'id' });
  if (error) throw error;
  console.log(`trabajos OK  ${rows.length}`);

  const fotos = trabajos.map((t) => ({
    id: t.foto.id,
    trabajo_id: t.id,
    storage_path: t.foto.storage_path,
    alt_text: t.foto.alt_text,
    orden: 1,
  }));
  const { error: ferr } = await supabase.from('fotografias').upsert(fotos, { onConflict: 'id' });
  if (ferr) throw ferr;
  console.log(`fotografias OK  ${fotos.length}`);
}

async function unpublishLegacyIfPresent() {
  // Oculta especialidades viejas del seed anterior (Pintura / Aires genérico) si siguen en la DB
  const { error } = await supabase
    .from('especialidades')
    .update({ publicado: false })
    .in('slug', ['pintura-general', 'aires-acondicionados']);
  if (error) console.warn('No se pudieron ocultar legacy:', error.message);
  else console.log('legacy oculto (si existía): pintura-general, aires-acondicionados');
}

for (const item of uploads) {
  await upload(item.file, item.path);
}
await upsertEspecialidades();
await upsertTrabajosYFotos();
await unpublishLegacyIfPresent();
console.log('Catálogo promocional listo.');
