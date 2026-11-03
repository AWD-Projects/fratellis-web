/**
 * Menú digital de Fratelli's (/menu).
 *
 * Para cambiarlo en cada evento solo se edita este archivo:
 *  - `name`: cómo se lee en pantalla.
 *  - `tint`: color de la muestra junto al nombre (cualquier hex).
 *  - Para quitar o agregar un renglón, se borra o se copia una línea.
 *  - Para ocultar una sección completa, se borra su bloque.
 */
export type MenuItem = { name: string; tint: string };
export type MenuSection = { title: string; items: MenuItem[] };

export const MENU: MenuSection[] = [
  {
    title: "Helados",
    items: [
      { name: "Limón", tint: "#C9D26A" },
      { name: "Menta", tint: "#8FD3B0" },
      { name: "Taro", tint: "#A08AC4" },
      { name: "Galleta", tint: "#D8B98A" },
      { name: "Vainilla", tint: "#EFE2B8" },
      { name: "Chocolate", tint: "#7A5444" },
      { name: "Cereza", tint: "#C0394B" },
    ],
  },
  {
    title: "Bebidas",
    items: [
      { name: "Smoothie de blueberry", tint: "#6F82C4" },
      { name: "Smoothie de pepino con limón", tint: "#A9D18E" },
      { name: "Smoothie de mango maracuyá", tint: "#F2B138" },
      { name: "Refresco Mtn Dew", tint: "#C6E03A" },
    ],
  },
];
