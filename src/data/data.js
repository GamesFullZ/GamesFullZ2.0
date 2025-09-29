// src/data/data.js
// Gestión estática de recursos de juegos (sin base de datos).

/**
 * @typedef {Object} Linkset
 * @property {string} direct
 * @property {string} mediafire
 */

/**
 * @typedef {Object} Recurso
 * @property {number} id
 * @property {string} nombre
 * @property {"juego"|"recurso"} tipo
 * @property {string} descripcion
 * @property {string} requisitos
 * @property {number} downloads
 * @property {string} rating
 * @property {string[]} comments
 * @property {Linkset} links
 * @property {string} imagen
 * @property {string} password
 */

// Plantilla para agregar nuevos elementos:
// {
//   id: 0,
//   nombre: "Nombre del juego o recurso",
//   tipo: "juego", // o "recurso"
//   descripcion: "Breve descripción.",
//   requisitos: "SO: Windows 10/11 64-bit<br>Procesador: Intel/AMD<br>Memoria: 8 GB RAM<br>Gráficos: GTX 960 / RX 470 (2 GB VRAM)<br>Almacenamiento: 30 GB",
//   downloads: 0,
//   rating: "⭐⭐⭐⭐",
//   comments: ["Comentario 1", "Comentario 2"],
//   links: { direct: "https://...", mediafire: "https://..." },
//   imagen: "/images/slug-193x288.jpg",
//   password: "gamesfull"
// }

export const recursos = [
  {
    id: 1,
    nombre: "Resident Evil 4 (2005) PC",
    tipo: "juego",
    descripcion: "Un clásico del survival horror. Leon S. Kennedy debe rescatar a la hija del presidente en un pueblo europeo plagado de los Ganados.",
    requisitos: "SO: Windows XP/7<br>Procesador: Pentium III 1.4 GHz<br>Memoria: 256 MB RAM<br>Gráficos: GeForce 2 / Radeon 9200 (128 MB VRAM)<br>Almacenamiento: 7 GB",
    downloads: 12012,
    rating: "⭐⭐⭐⭐⭐",
    comments: [
      "Excelente juego, nostalgia pura.",
      "La versión clásica sigue siendo muy disfrutable.",
      "Funciona perfecto en PCs antiguas."
    ],
    links: {
      direct: "https://gofile.io/d/x9dhme",
      mediafire: "https://gofile.io/d/x9dhme"
    },
    imagen: "/images/resident-evil-4-2005-193x288.jpg",
    password: "gamesfull"
  },
  {
    id: 2,
    nombre: "Resident Evil 4 HD Project (Mod)",
    tipo: "recurso",
    descripcion: "Paquete HD no oficial que mejora texturas, modelos y efectos del RE4 clásico para una experiencia más nítida.",
    requisitos: "SO: Windows 7/10 64-bit<br>Procesador: Intel Core i3 / AMD FX<br>Memoria: 4 GB RAM<br>Gráficos: GTX 750 Ti / RX 460 (2 GB VRAM)<br>Almacenamiento: 10 GB adicionales",
    downloads: 5820,
    rating: "⭐⭐⭐⭐",
    comments: [
      "Se ve increíble con este mod.",
      "Instalación sencilla siguiendo la guía.",
      "Mejora muchísimo la iluminación y texturas."
    ],
    links: {
      direct: "https://example.com/re4-hd-direct",
      mediafire: "https://www.mediafire.com/folder/re4hd123"
    },
    imagen: "/images/resident-evil-4-hd-project-193x288.jpg",
    password: "gamesfull"
  },
  {
    id: 3,
    nombre: "Grand Theft Auto V",
    tipo: "juego",
    descripcion: "Vive la acción en Los Santos con una campaña épica y un mundo abierto repleto de actividades y caos.",
    requisitos: "SO: Windows 10 64-bit<br>Procesador: Intel Core i5 3470 / AMD FX-8350<br>Memoria: 8 GB RAM<br>Gráficos: GTX 660 / HD 7870 (2 GB VRAM)<br>Almacenamiento: 95 GB",
    downloads: 356100,
    rating: "⭐⭐⭐⭐⭐",
    comments: [
      "Sigue siendo uno de los mejores sandbox.",
      "En PC va fluido con los ajustes correctos.",
      "Online aparte, la campaña vale mucho la pena."
    ],
    links: {
      direct: "https://example.com/gta-v-direct",
      mediafire: "https://www.mediafire.com/folder/gtav1006"
    },
    imagen: "/images/grand-theft-auto-v-193x288.jpg",
    password: "gamesfull"
  },
  {
    id: 4,
    nombre: "God of War (2018) PC",
    tipo: "juego",
    descripcion: "Kratos emprende un viaje emotivo junto a Atreus en tierras nórdicas, con combate visceral y narrativa potente.",
    requisitos: "SO: Windows 10 64-bit<br>Procesador: Intel i5-6600k / Ryzen 5 1600<br>Memoria: 8 GB RAM<br>Gráficos: GTX 1060 / RX 570 (4 GB VRAM)<br>Almacenamiento: 70 GB",
    downloads: 198240,
    rating: "⭐⭐⭐⭐⭐",
    comments: [
      "Port de PC muy sólido con buenos ajustes.",
      "Historia y combate sobresalientes.",
      "Funciona bien con mando."
    ],
    links: {
      direct: "https://example.com/gow-2018-direct",
      mediafire: "https://www.mediafire.com/folder/gow2018"
    },
    imagen: "/images/god-of-war-2018-193x288.jpg",
    password: "gamesfull"
  },
  // NOTA: Intencionalmente NO incluimos Silksong como "juego" para cumplir con la petición
  {
    id: 6,
    nombre: "Cyberpunk 2077 (v2.0+)",
    tipo: "juego",
    descripcion: "RPG de mundo abierto ambientado en Night City. Con la actualización 2.0, el sistema de perks y policía fue rediseñado.",
    requisitos: "SO: Windows 10 64-bit<br>Procesador: Intel Core i7-6700 / Ryzen 5 1600<br>Memoria: 12 GB RAM<br>Gráficos: GTX 1060 6GB / RX 580<br>Almacenamiento: 90 GB SSD",
    downloads: 128500,
    rating: "⭐⭐⭐⭐",
    comments: [
      "Con 2.0 el juego se siente mucho mejor.",
      "Ideal en SSD, mejora los tiempos de carga.",
      "Recomendado jugar con control o teclado."
    ],
    links: {
      direct: "https://example.com/cp2077-2-0",
      mediafire: "https://www.mediafire.com/folder/cp2077-v20"
    },
    imagen: "/images/cyberpunk-2077-193x288.jpg",
    password: "gamesfull"
  }
];

// Utilidades opcionales si se requieren en otras partes
export function getAllRecursos() { return [...recursos]; }
export function getByTipo(tipo) { return recursos.filter((r) => r.tipo === tipo); }
export function getById(id) { return recursos.find((r) => r.id === Number(id)); }