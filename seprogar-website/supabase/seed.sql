-- Datos iniciales del catálogo promocional
-- Las imágenes se suben a Storage con: node scripts/seed-catalogo-promocion.mjs

insert into public.especialidades (
  id, nombre, slug, descripcion_breve, descripcion_completa, imagen_portada, orden, publicado
) values
  (
    '11111111-1111-1111-1111-111111111201',
    'Cerrajería',
    'cerrajeria',
    'Aperturas, cambios de cerradura y seguridad del hogar',
    'Servicio de cerrajería: apertura de puertas, cambio y reparación de cerraduras, instalación de cerraduras de seguridad y asesoramiento para reforzar accesos.',
    'especialidades/cerrajeria-portada.jpg',
    1,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111202',
    'Destapación',
    'destapacion',
    'Destapaciones de cañerías, cloacas y desagües',
    'Destapación de cañerías, cámaras cloacales y desagües. Diagnóstico rápido y solución de obstrucciones en baños, cocinas y redes domiciliarias.',
    'especialidades/destapacion-portada.jpg',
    2,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111203',
    'Electricidad',
    'electricidad',
    'Instalaciones y reparaciones eléctricas profesionales',
    'Instalaciones eléctricas, tableros, luminarias, reparación de fallas y mantenimiento. Trabajo ordenado y seguro para hogar y comercio.',
    'especialidades/electricidad-portada.jpeg',
    3,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111204',
    'Gas',
    'gas',
    'Instalaciones de gas seguras y certificadas',
    'Instalaciones de gas natural y envasado, detección de fugas, revisión de medidores, mantenimiento y trabajos con criterio de seguridad.',
    'especialidades/gas-portada.jpeg',
    4,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111205',
    'Plomería',
    'plomeria',
    'Instalaciones y reparaciones de plomería',
    'Reparación de fugas, instalaciones sanitarias, termotanques, bombas de agua y mantenimiento general de plomería.',
    'especialidades/plomeria-portada.jpeg',
    5,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111206',
    'Refrigeración AA',
    'refrigeracion-aa',
    'Instalación y service de aires acondicionados',
    'Instalación, mantenimiento y reparación de equipos de aire acondicionado split. Service preventivo y solución de fallas.',
    'especialidades/refrigeracion-aa-portada.jpg',
    6,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111207',
    'Refrigeración Heladeras',
    'refrigeracion-heladeras',
    'Reparación y service de heladeras',
    'Diagnóstico y reparación de heladeras y freezers: fallas de frío, ruidos, termostatos y mantenimiento general.',
    'especialidades/refrigeracion-heladeras-portada.jpg',
    7,
    true
  ),
  (
    '11111111-1111-1111-1111-111111111208',
    'Vidrios',
    'vidrios',
    'Colocación y cambio de vidrios',
    'Cambio y colocación de vidrios en ventanas y aberturas, reparación de cristales y asesoramiento de espesores y seguridad.',
    'especialidades/vidrios-portada.jpg',
    8,
    true
  )
on conflict (id) do update set
  nombre = excluded.nombre,
  slug = excluded.slug,
  descripcion_breve = excluded.descripcion_breve,
  descripcion_completa = excluded.descripcion_completa,
  imagen_portada = excluded.imagen_portada,
  orden = excluded.orden,
  publicado = excluded.publicado;

insert into public.trabajos (id, especialidad_id, titulo, descripcion, orden, publicado) values
  ('22222222-2222-2222-2222-222222222301', '11111111-1111-1111-1111-111111111201', 'Cambio de cerradura de seguridad', 'Reemplazo de cerradura y ajuste de mecanismo en puerta de acceso.', 1, true),
  ('22222222-2222-2222-2222-222222222302', '11111111-1111-1111-1111-111111111202', 'Destapación de cañería cloacal', 'Intervención con máquina destapadora para liberar obstrucción en desagüe.', 1, true),
  ('22222222-2222-2222-2222-222222222303', '11111111-1111-1111-1111-111111111203', 'Instalación eléctrica de bomba de agua', 'Conexión eléctrica protegida y tablero para sistema de bombeo exterior.', 1, true),
  ('22222222-2222-2222-2222-222222222304', '11111111-1111-1111-1111-111111111204', 'Instalación de gas exterior', 'Tendido de cañería de gas en exterior con fusión y tendido en zanja.', 1, true),
  ('22222222-2222-2222-2222-222222222305', '11111111-1111-1111-1111-111111111204', 'Instalación de gas interior', 'Montaje de cañería de gas en interior con herramientas y nivelación.', 2, true),
  ('22222222-2222-2222-2222-222222222306', '11111111-1111-1111-1111-111111111204', 'Revisión de presión de gas', 'Control con manómetro en instalación de medidores.', 3, true),
  ('22222222-2222-2222-2222-222222222307', '11111111-1111-1111-1111-111111111204', 'Instalación de medidores de gas', 'Batería de medidores con cañería amarilla y conexiones certificables.', 4, true),
  ('22222222-2222-2222-2222-222222222308', '11111111-1111-1111-1111-111111111205', 'Instalación de termotanque', 'Colocación de termotanque eléctrico con conexiones sanitarias.', 1, true),
  ('22222222-2222-2222-2222-222222222309', '11111111-1111-1111-1111-111111111205', 'Instalación de bombas de agua', 'Sistema de bombeo con cañerías y tablero de comando.', 2, true),
  ('22222222-2222-2222-2222-222222222310', '11111111-1111-1111-1111-111111111206', 'Instalación de aire acondicionado split', 'Montaje de unidad interior y conexiones de refrigeración.', 1, true),
  ('22222222-2222-2222-2222-222222222311', '11111111-1111-1111-1111-111111111207', 'Service de heladera', 'Diagnóstico y reparación de sistema de frío en heladera domiciliaria.', 1, true),
  ('22222222-2222-2222-2222-222222222312', '11111111-1111-1111-1111-111111111208', 'Colocación de vidrio en ventana', 'Cambio e instalación de panel de vidrio en abertura residencial.', 1, true)
on conflict (id) do update set
  especialidad_id = excluded.especialidad_id,
  titulo = excluded.titulo,
  descripcion = excluded.descripcion,
  orden = excluded.orden,
  publicado = excluded.publicado;

insert into public.fotografias (id, trabajo_id, storage_path, alt_text, orden) values
  ('66666666-6666-6666-6666-666666666301', '22222222-2222-2222-2222-222222222301', 'trabajos/ejemplo-cerrajeria.jpg', 'Cambio de cerradura de seguridad', 1),
  ('66666666-6666-6666-6666-666666666302', '22222222-2222-2222-2222-222222222302', 'trabajos/ejemplo-destapacion.jpg', 'Destapación de cañería', 1),
  ('66666666-6666-6666-6666-666666666303', '22222222-2222-2222-2222-222222222303', 'trabajos/Seprogar-Trabajos-07.jpeg', 'Instalación eléctrica de bomba de agua', 1),
  ('66666666-6666-6666-6666-666666666304', '22222222-2222-2222-2222-222222222304', 'trabajos/Seprogar-Trabajos-04.jpeg', 'Instalación de gas exterior', 1),
  ('66666666-6666-6666-6666-666666666305', '22222222-2222-2222-2222-222222222305', 'trabajos/Seprogar-Trabajos-05.jpeg', 'Instalación de gas interior', 1),
  ('66666666-6666-6666-6666-666666666306', '22222222-2222-2222-2222-222222222306', 'trabajos/Seprogar-Trabajos-06.jpeg', 'Revisión de presión de gas', 1),
  ('66666666-6666-6666-6666-666666666307', '22222222-2222-2222-2222-222222222307', 'trabajos/Seprogar-Trabajos-08.jpeg', 'Instalación de medidores de gas', 1),
  ('66666666-6666-6666-6666-666666666308', '22222222-2222-2222-2222-222222222308', 'trabajos/Seprogar-Trabajos-01.jpeg', 'Instalación de termotanque', 1),
  ('66666666-6666-6666-6666-666666666309', '22222222-2222-2222-2222-222222222309', 'trabajos/Seprogar-Trabajos-02.jpeg', 'Instalación de bombas de agua', 1),
  ('66666666-6666-6666-6666-666666666310', '22222222-2222-2222-2222-222222222310', 'trabajos/ejemplo-aa.jpg', 'Instalación de aire acondicionado', 1),
  ('66666666-6666-6666-6666-666666666311', '22222222-2222-2222-2222-222222222311', 'trabajos/ejemplo-heladeras.jpg', 'Service de heladera', 1),
  ('66666666-6666-6666-6666-666666666312', '22222222-2222-2222-2222-222222222312', 'trabajos/ejemplo-vidrios.jpg', 'Colocación de vidrio en ventana', 1)
on conflict (id) do update set
  trabajo_id = excluded.trabajo_id,
  storage_path = excluded.storage_path,
  alt_text = excluded.alt_text,
  orden = excluded.orden;
