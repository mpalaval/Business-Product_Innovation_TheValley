import logo_mercadona from "@/assets/logos/mercadona.png.asset.json";
import logo_cabify from "@/assets/logos/cabify.png.asset.json";
import logo_nomadcoffee from "@/assets/logos/nomadcoffee.png.asset.json";
import logo_factorialhr from "@/assets/logos/factorialhr.png.asset.json";
import logo_seur from "@/assets/logos/seur.png.asset.json";
export type Tipo = "M1" | "M2" | "M3";
export type Area = "Marketing" | "Datos" | "Producto" | "Finanzas" | "Tecnología" | "Operaciones";
export const AREAS: Area[] = ["Marketing", "Datos", "Producto", "Finanzas", "Tecnología", "Operaciones"];

export const TIPOS: Record<Tipo, { nombre: string; importe: number }> = {
  M1: { nombre: "Reto de ideas", importe: 0 },
  M2: { nombre: "Caso con datos", importe: 150 },
  M3: { nombre: "Entregable", importe: 200 },
};

export type Empresa = { id: string; nombre: string; iniciales: string; sector: string; ciudad: string; evaluador: string; logo?: string };
export type Reto = {
  id: string; empresaId: string; titulo: string; area: Area; tipo: Tipo; horas: number;
  publicado: string; limite: string; plazas: number; plazasTotal: number; problema: string; entregable: string;
};

export const EMPRESAS: Empresa[] = [
  { id: "huerta", nombre: "Mercadona", iniciales: "ME", logo: logo_mercadona.url, sector: "Supermercados", ciudad: "Valencia", evaluador: "Clara Soler, marketing" },
  { id: "rodo", nombre: "Cabify", iniciales: "CA", logo: logo_cabify.url, sector: "Movilidad", ciudad: "Madrid", evaluador: "Iván Prieto, responsable de producto" },
  { id: "cafeina", nombre: "Nomad Coffee", iniciales: "NC", logo: logo_nomadcoffee.url, sector: "Café de especialidad", ciudad: "Barcelona", evaluador: "Ane Etxeberria, e-commerce" },
  { id: "kumo", nombre: "Factorial", iniciales: "FA", logo: logo_factorialhr.url, sector: "Software de RR. HH.", ciudad: "Barcelona", evaluador: "Jordi Vila, customer success" },
  { id: "atlas", nombre: "SEUR", iniciales: "SE", logo: logo_seur.url, sector: "Logística", ciudad: "Madrid", evaluador: "Elena Gracia, jefa de operaciones" },
  { id: "arce", nombre: "Vitaldent", iniciales: "VI", sector: "Salud dental", ciudad: "Madrid", evaluador: "Dra. Sara Ortega, directora clínica" },
];
export const empresaById = (id: string) => EMPRESAS.find((e) => e.id === id);

export const RETOS: Reto[] = [
  { id: "huerta-universitarios", empresaId: "huerta", titulo: "Ideas para captar clientes universitarios", area: "Marketing", tipo: "M1", horas: 3, publicado: "2026-11-26", limite: "2026-12-12", plazas: 7, plazasTotal: 12,
    problema: "Lanzamos cajas de fruta de temporada con entrega a domicilio desde la compra online. Casi todos los clientes de este servicio tienen más de 35 años. Los universitarios que viven en pisos compartidos compran fruta en el súper suelta y no conocen las cajas. Queremos saber cómo llegar a ellos sin bajar precios.",
    entregable: "3 ideas con título y descripción, y un dato propio (encuesta, entrevista u observación) que las respalde." },
  { id: "rodo-cancelaciones", empresaId: "rodo", titulo: "¿Por qué cancelan los usuarios el primer mes?", area: "Datos", tipo: "M2", horas: 8, publicado: "2026-11-22", limite: "2026-12-15", plazas: 3, plazasTotal: 5,
    problema: "El 38 % de quienes se suscriben a nuestro plan mensual de patinetes eléctricos cancela antes de 30 días. Tenemos un CSV anonimizado con 2.400 usuarios, sus viajes y el motivo de baja cuando lo indican. Necesitamos entender qué patrón se repite.",
    entregable: "3 hipótesis priorizadas con el análisis que las sostiene y un dato propio." },
  { id: "cafeina-landing", empresaId: "cafeina", titulo: "Landing para su plan de suscripción", area: "Producto", tipo: "M3", horas: 12, publicado: "2026-11-20", limite: "2026-12-18", plazas: 2, plazasTotal: 3,
    problema: "Lanzamos una suscripción mensual de café recién tostado. La página actual explica el producto, pero solo convierte el 0,8 % de las visitas. Queremos una propuesta de landing que explique mejor el valor.",
    entregable: "3 propuestas de estructura de la landing y un dato propio sobre qué espera un suscriptor." },
  { id: "kumo-onboarding", empresaId: "kumo", titulo: "3 mejoras para el onboarding de clientes", area: "Producto", tipo: "M1", horas: 3, publicado: "2026-11-10", limite: "2026-11-28", plazas: 0, plazasTotal: 10,
    problema: "Las pymes que contratan Factorial tardan una media de 19 días en dar de alta a toda su plantilla. Durante ese tiempo, muchas dudan de si el software merece la pena.",
    entregable: "3 mejoras concretas del proceso de alta y un dato propio que las justifique." },
  { id: "atlas-retrasos", empresaId: "atlas", titulo: "Dashboard de entregas con retraso", area: "Datos", tipo: "M2", horas: 10, publicado: "2026-11-05", limite: "2026-11-25", plazas: 0, plazasTotal: 4,
    problema: "Un 12 % de nuestras entregas llega tarde y no sabemos si se concentra en rutas, horas o clientes concretos. El equipo de tráfico necesita verlo de un vistazo cada mañana.",
    entregable: "3 indicadores clave con su gráfico propuesto y un dato propio." },
  { id: "arce-jovenes", empresaId: "arce", titulo: "Campaña para pacientes de 18 a 25 años", area: "Marketing", tipo: "M1", horas: 2, publicado: "2026-11-01", limite: "2026-11-20", plazas: 0, plazasTotal: 8,
    problema: "Los jóvenes de 18 a 25 años solo vienen a nuestras clínicas cuando ya les duele algo. Queremos que hagan una revisión al año, con una campaña local y de bajo coste.",
    entregable: "3 ideas de campaña con canal y mensaje, y un dato propio." },
];
export const retoById = (id: string) => RETOS.find((r) => r.id === id);
