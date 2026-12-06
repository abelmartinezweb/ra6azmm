let datos = [
  {
    "id": 1,
    "nombre": "Portátil UltraBook Pro 14",
    "descripcion": "Ordenador portátil ligero con pantalla OLED 2.8K de 14 pulgadas, procesador de 12 núcleos, 16 GB de RAM y SSD NVMe de 1 TB.",
    "tipo": "ordenador",
    "precio": 1299.99,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/ultrabook-pro-14.jpg"
  },
  {
    "id": 2,
    "nombre": "PC Sobremesa Workstation X9",
    "descripcion": "Ordenador de sobremesa orientado a desarrollo y edición 4K con 32 GB de RAM DDR5, SSD de 2 TB y refrigeración líquida silenciosa.",
    "tipo": "ordenador",
    "precio": 1849,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/workstation-x9.jpg"
  },
  {
    "id": 3,
    "nombre": "Portátil Gaming Nova 16",
    "descripcion": "Portátil de alto rendimiento con pantalla 165 Hz de 16 pulgadas, tarjeta gráfica dedicada de 8 GB y teclado mecánico retroiluminado.",
    "tipo": "ordenador",
    "precio": 1499.5,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/gaming-nova-16.jpg"
  },
  {
    "id": 4,
    "nombre": "Mini PC Compact Core",
    "descripcion": "Ordenador ultracompacto de bajo consumo ideal para oficina y servidor doméstico, con doble salida HDMI 4K y Wi-Fi 6E.",
    "tipo": "ordenador",
    "precio": 489,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/mini-pc-compact.jpg"
  },
  {
    "id": 5,
    "nombre": "Tablet TabAir 11 OLED",
    "descripcion": "Tablet de 11 pulgadas con panel AMOLED a 120 Hz, 256 GB de almacenamiento, cuatro altavoces estéreo y soporte para lápiz óptico.",
    "tipo": "tablet",
    "precio": 649,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/tabair-11-oled.jpg"
  },
  {
    "id": 6,
    "nombre": "Tablet StudioPad 12.9",
    "descripcion": "Tablet profesional de gran formato con chip de arquitectura ARM de última generación, 12 GB de RAM y conectividad 5G.",
    "tipo": "tablet",
    "precio": 999,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/studiopad-12-9.jpg"
  },
  {
    "id": 7,
    "nombre": "Tablet EduTab 10 Lite",
    "descripcion": "Tablet versátil de 10.4 pulgadas con batería de 14 horas, funda protectora incluida y modo lectura con filtro de luz azul.",
    "tipo": "tablet",
    "precio": 239.95,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/edutab-10-lite.jpg"
  },
  {
    "id": 8,
    "nombre": "Smartphone PixelWave 5G",
    "descripcion": "Teléfono inteligente con pantalla LTPO de 6.7 pulgadas, triple cámara computacional de 50 MP, 256 GB y carga rápida de 65 W.",
    "tipo": "smartphone",
    "precio": 799,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/pixelwave-5g.jpg"
  },
  {
    "id": 9,
    "nombre": "Smartphone Urban One Mini",
    "descripcion": "Móvil compacto de 6.1 pulgadas con cuerpo de aluminio reciclado, resistencia al agua IP68 y actualización garantizada de 5 años.",
    "tipo": "smartphone",
    "precio": 549,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/urban-one-mini.jpg"
  },
  {
    "id": 10,
    "nombre": "Monitor 4K IPS ColorPro 27",
    "descripcion": "Monitor profesional de 27 pulgadas 4K UHD con cobertura 99% sRGB, puerto USB-C con entrega de 90 W y peana ergonómica.",
    "tipo": "monitor",
    "precio": 429,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/monitor-colorpro-27.jpg"
  },
  {
    "id": 11,
    "nombre": "Monitor Ultrawide Curvo 34",
    "descripcion": "Pantalla panorámica curva WQHD de 34 pulgadas a 144 Hz diseñada para multitarea, programación y productividad avanzada.",
    "tipo": "monitor",
    "precio": 579.9,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/monitor-ultrawide-34.jpg"
  },
  {
    "id": 12,
    "nombre": "Teclado Mecánico KeyFlow 75%",
    "descripcion": "Teclado mecánico inalámbrico con switches táctiles silenciosos, chasis de aluminio CNC y conectividad Bluetooth multipunto.",
    "tipo": "periferico",
    "precio": 119.95,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/teclado-keyflow-75.jpg"
  },
  {
    "id": 13,
    "nombre": "Ratón Ergonómico Precision Pro",
    "descripcion": "Ratón inalámbrico ergonómico con sensor óptico de 8000 DPI, rueda magnética ultrarrápida y batería recargable por USB-C.",
    "tipo": "periferico",
    "precio": 89.5,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/raton-precision-pro.jpg"
  },
  {
    "id": 14,
    "nombre": "Auriculares NoiseCancel Studio",
    "descripcion": "Auriculares inalámbricos circumaurales con cancelación activa de ruido adaptativa, micrófono dual y 40 horas de autonomía.",
    "tipo": "periferico",
    "precio": 219,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/auriculares-noisecancel.jpg"
  },
  {
    "id": 15,
    "nombre": "SSD Externo NVMe 2 TB Rugged",
    "descripcion": "Unidad de estado sólido portátil con velocidad de transferencia USB 3.2 Gen 2x2 de hasta 2000 MB/s y carcasa antigolpes.",
    "tipo": "componente",
    "precio": 179,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/ssd-externo-2tb.jpg"
  },
  {
    "id": 16,
    "nombre": "Kit Memoria RAM 32 GB DDR5",
    "descripcion": "Módulos de memoria DDR5 a 6000 MHz (2x16 GB) con disipador térmico de bajo perfil para equipos de sobremesa.",
    "tipo": "componente",
    "precio": 134.9,
    "imagen": "https://api-dwec-articulos-squoir-8de8c6-88-223-94-57.sslip.io/images/ram-32gb-ddr5.jpg"
  }
]