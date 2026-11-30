import fotoLucia from "@/assets/personas/lucia.jpg";
import fotoMarta from "@/assets/personas/marta.jpg";
import fotoPablo from "@/assets/personas/pablo.jpg";
import fotoAitana from "@/assets/personas/aitana.jpg";
import fotoDaniel from "@/assets/personas/daniel.jpg";

export type Competencias = { creatividad: number; analisis: number; ejecucion: number; aprendizaje: number; comunicacion: number };
export const COMPETENCIAS_LABEL: Record<keyof Competencias, string> = {
  creatividad: "Creatividad", analisis: "Análisis", ejecucion: "Ejecución", aprendizaje: "Aprendizaje", comunicacion: "Comunicación",
};

export const UNIVERSIDADES = [
  "Universitat de València", "Universidad Complutense de Madrid", "Universitat de Barcelona", "Universidad de Sevilla",
  "Universidad de Zaragoza", "Universidad del País Vasco", "Universidad Autónoma de Madrid", "Universidad de Oviedo",
];
export const CURSOS = ["1.º", "2.º", "3.º", "4.º", "Máster"];
export const SECTORES = ["Alimentación", "Movilidad", "Software", "Logística", "Salud", "Comercio", "Otro"];
export const TAMANOS = ["1-10", "11-50", "51-250"];

export const LUCIA = {
  slug: "lucia-m", nombre: "Lucía M.", foto: fotoLucia, curso: "3.º", carrera: "ADE", universidad: "Universitat de València",
  competencias: { creatividad: 4.2, analisis: 3.8, ejecucion: 4.5, aprendizaje: 4.7, comunicacion: 3.9 } satisfies Competencias,
};

export type Candidato = {
  id: string; nombre: string; foto: string; estudios: string; notaIA: number; puntosIA: number[]; resumen: string;
  ideas: { titulo: string; descripcion: string }[]; dato: string;
};

export const CANDIDATOS: Candidato[] = [
  { id: "lucia", foto: fotoLucia, nombre: "Lucía M.", estudios: "3.º ADE", notaIA: 4.2, puntosIA: [4, 4, 5, 4],
    resumen: "Propone cajas compartidas por piso y un canje en la feria de bienvenida. Respalda todo con una encuesta propia.",
    ideas: [
      { titulo: "Caja de piso compartido", descripcion: "Una caja mediana dividida en cuatro bolsas con nombre, que se paga a medias desde la web. Encaja con cómo compran los pisos de estudiantes y sube el ticket sin bajar el precio por kilo." },
      { titulo: "Primera caja en la feria de bienvenida", descripcion: "Un puesto en la feria de inicio de curso con fruta cortada gratis a cambio de registrarse. Quien se registra recibe la primera caja con un 20 % de descuento en su piso." },
      { titulo: "Embajadores por residencia", descripcion: "Un estudiante por residencia reparte las cajas del edificio y gana una caja gratis cada cinco pedidos. Reduce el coste de reparto y da confianza entre vecinos." },
    ], dato: "Encuesté a 64 estudiantes de mi facultad: el 71 % comparte piso y el 58 % pagaría más por fruta si no tuviera que cargarla desde el súper." },
  { id: "marta", foto: fotoMarta, nombre: "Marta L.", estudios: "4.º Publicidad", notaIA: 4.0, puntosIA: [5, 3, 4, 4],
    resumen: "Campaña de contenido en vídeo corto con recetas de cinco minutos y un reto en redes. Buen tono, menos concreción en costes.",
    ideas: [
      { titulo: "Recetas de cinco minutos", descripcion: "Serie de vídeos cortos con desayunos y meriendas que se preparan con una caja de fruta de Mercadona en menos de cinco minutos, pensados para estudiantes con poco tiempo y cocina pequeña." },
      { titulo: "Reto de una semana sin bollería", descripcion: "Un reto en redes: quien comparte siete desayunos con fruta durante una semana entra en el sorteo de un trimestre de cajas. Genera contenido de los propios estudiantes." },
      { titulo: "Colaboración con clubes deportivos", descripcion: "Cajas para los equipos universitarios en las jornadas de liga, con el logotipo del club. Asocia la marca al deporte y a la vida del campus." },
    ], dato: "Revisé 40 perfiles de estudiantes de mi campus: 29 publican lo que desayunan al menos una vez por semana." },
  { id: "pablo", foto: fotoPablo, nombre: "Pablo R.", estudios: "4.º Marketing", notaIA: 3.8, puntosIA: [3, 4, 4, 4],
    resumen: "Suscripción estudiante con pausa en exámenes y vacaciones. Ideas viables, poco originales.",
    ideas: [
      { titulo: "Plan estudiante con pausa", descripcion: "Una suscripción que se pausa sola en Navidad, Semana Santa y verano, cuando los estudiantes vuelven a casa. Evita bajas y simplifica la decisión de suscribirse." },
      { titulo: "Descuento con carné universitario", descripcion: "Un 10 % de descuento permanente validando el carné universitario. Es fácil de comunicar en tablones y grupos de clase y no exige cambiar la logística." },
      { titulo: "Punto de recogida en la facultad", descripcion: "Una taquilla refrigerada en la cafetería de dos facultades para recoger la caja al salir de clase, sin depender de estar en casa." },
    ], dato: "En una entrevista a 12 compañeros, 9 dijeron que dejarían cualquier suscripción en verano si no se pudiera pausar." },
  { id: "aitana", foto: fotoAitana, nombre: "Aitana G.", estudios: "2.º Ingeniería Informática", notaIA: 3.5, puntosIA: [4, 3, 3, 4],
    resumen: "Bot de pedidos en mensajería y recomendaciones por temporada. Original, pero con poco dato del cliente.",
    ideas: [
      { titulo: "Pedido por chat", descripcion: "Un asistente en la app de mensajería que permite repetir el pedido de la semana con un solo mensaje y avisa cuando llega la fruta de temporada favorita del cliente." },
      { titulo: "Calendario de temporada", descripcion: "Un calendario descargable que muestra qué fruta está en su mejor momento cada mes y enlaza con la caja correspondiente, útil para pegar en la nevera del piso." },
      { titulo: "Ranking de pisos", descripcion: "Una clasificación mensual de los pisos que más fruta piden, con premio para el primero. Fomenta la competencia sana entre residencias." },
    ], dato: "Probé un prototipo de bot con 8 amigos: 6 hicieron un pedido simulado en menos de un minuto." },
  { id: "daniel", foto: fotoDaniel, nombre: "Daniel S.", estudios: "3.º Economía", notaIA: 3.1, puntosIA: [3, 3, 3, 4],
    resumen: "Bajada de precio temporal y publicidad en el campus. Ideas correctas, poco diferenciadas.",
    ideas: [
      { titulo: "Precio de lanzamiento", descripcion: "Reducir un 25 % el precio de la primera caja para estudiantes durante el primer trimestre y medir cuántos repiten al pagar el precio completo en enero." },
      { titulo: "Carteles en el campus", descripcion: "Carteles con código QR en las zonas de paso de tres facultades, con un código de descuento distinto por facultad para medir cuál funciona mejor." },
      { titulo: "Pack de exámenes", descripcion: "Una caja especial de frutos secos y fruta para la época de exámenes, con un mensaje de ánimo, que se puede regalar desde la web a un amigo." },
    ], dato: "Comparé precios en tres supermercados del barrio: la caja de fruta de Mercadona sale un 18 % más cara por kilo." },
];
export const candidatoById = (id: string) => CANDIDATOS.find((c) => c.id === id);

export const DATOS_HOME = [
  { cifra: "7 de cada 10", texto: "universitarios señalan la experiencia como su mayor obstáculo", fuente: "Ruta 44, 2025" },
  { cifra: "42 %", texto: "de los candidatos no recibe respuesta", fuente: "LinkedIn" },
];
