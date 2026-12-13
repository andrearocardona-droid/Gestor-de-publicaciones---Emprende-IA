export const CATEGORIES = [
  {
    id: 'emprendimiento',
    label: 'Emprendimiento y creación de negocios',
    coverImage: '/images/covers/inversiones.svg',
    description:
      'Validación de ideas, modelos de negocio, planes de lanzamiento y primeros pasos para emprender.',
  },
  {
    id: 'ia-aplicada',
    label: 'Inteligencia artificial aplicada',
    coverImage: '/images/covers/ia-productividad.svg',
    description:
      'Casos de uso reales de ChatGPT y copilotos inteligentes para operar y hacer crecer un proyecto.',
  },
  {
    id: 'marketing-ventas',
    label: 'Marketing digital y ventas',
    coverImage: '/images/covers/presupuestos.svg',
    description:
      'Estrategias de contenidos, embudos de conversión, captación de clientes y posicionamiento digital.',
  },
  {
    id: 'finanzas-emprendedores',
    label: 'Finanzas para emprendedores',
    coverImage: '/images/covers/finanzas-personales.svg',
    description:
      'Rentabilidad, punto de equilibrio, flujo de caja y control financiero para negocios sostenibles.',
  },
  {
    id: 'productividad-automatizacion',
    label: 'Productividad y automatización',
    coverImage: '/images/covers/herramientas-ia.svg',
    description:
      'Flujos automatizados, gestión del tiempo y herramientas para multiplicar la capacidad de equipos pequeños.',
  },
  {
    id: 'innovacion-tendencias',
    label: 'Innovación y tendencias tecnológicas',
    coverImage: '/images/covers/fintech.svg',
    description:
      'Nuevas tecnologías, agentes autónomos, comercio digital y oportunidades emergentes del mercado.',
  },
]

const CATEGORIES_BY_ID = new Map(CATEGORIES.map((cat) => [cat.id, cat]))

const EDITORIAL_ARTICLES = [
  {
    category: 'emprendimiento',
    title: 'Cómo iniciar un negocio utilizando ChatGPT',
    body: 'Aprende a usar prompts estructurados para investigar nichos de mercado, definir tu propuesta de valor y validar tu primera oferta antes de invertir capital.',
    readTime: '5 min',
  },
  {
    category: 'ia-aplicada',
    title: '10 herramientas de IA para emprendedores',
    body: 'Selección práctica de plataformas para redactar contenidos, diseñar prototipos, analizar datos de ventas y automatizar el seguimiento comercial diario.',
    readTime: '6 min',
  },
  {
    category: 'emprendimiento',
    title: 'Cómo crear un plan de negocios con inteligencia artificial',
    body: 'Guía paso a paso para estructurar análisis de competencia, segmentos de clientes, canales de distribución y proyección inicial asistida por IA.',
    readTime: '6 min',
  },
  {
    category: 'productividad-automatizacion',
    title: 'Cómo automatizar las tareas de un pequeño negocio',
    body: 'Conecta formularios web, correo electrónico y hojas de cálculo para eliminar trabajo manual en cotizaciones, agendas y recordatorios de seguimiento.',
    readTime: '5 min',
  },
  {
    category: 'marketing-ventas',
    title: 'Cómo conseguir clientes utilizando IA',
    body: 'Descubre cómo personalizar mensajes de prospección, detectar objeciones frecuentes y crear secuencias de contenido que atraigan clientes calificados.',
    readTime: '5 min',
  },
  {
    category: 'finanzas-emprendedores',
    title: 'Cómo calcular la rentabilidad de un emprendimiento',
    body: 'Fórmulas claras para determinar margen bruto, costos fijos, punto de equilibrio y ganancia neta real antes de escalar tus ventas.',
    readTime: '5 min',
  },
  {
    category: 'marketing-ventas',
    title: 'Cómo crear una estrategia de marketing digital con IA',
    body: 'Planifica tu calendario editorial, define pilares de contenido y optimiza anuncios y páginas de aterrizaje con apoyo de asistentes inteligentes.',
    readTime: '6 min',
  },
  {
    category: 'ia-aplicada',
    title: 'Cómo utilizar IA para mejorar la atención al cliente',
    body: 'Implementa respuestas rápidas, bases de conocimiento claras y clasificación automática de consultas para responder en segundos sin perder calidez.',
    readTime: '4 min',
  },
  {
    category: 'innovacion-tendencias',
    title: 'Agentes de IA y el nuevo estándar de operación para pymes',
    body: 'Cómo evolucionan los flujos autónomos que ejecutan tareas administrativas y permiten a equipos pequeños competir con grandes organizaciones.',
    readTime: '5 min',
  },
  {
    category: 'finanzas-emprendedores',
    title: 'Control del flujo de caja en los primeros doce meses de tu negocio',
    body: 'Evita tensiones de liquidez separando cuentas personales y empresariales, proyectando cobros semanales y creando un fondo operativo.',
    readTime: '5 min',
  },
  {
    category: 'emprendimiento',
    title: 'Producto mínimo viable: valida tu idea en dos semanas',
    body: 'Metodología práctica para lanzar una versión funcional sin gastar de más, recopilar retroalimentación real y ajustar tu oferta rápidamente.',
    readTime: '4 min',
  },
  {
    category: 'ia-aplicada',
    title: 'Prompts avanzados para tomar mejores decisiones empresariales',
    body: 'Aprende a convertir modelos de lenguaje en consultores críticos para evaluar riesgos, simular escenarios y detectar puntos ciegos en tus planes.',
    readTime: '5 min',
  },
  {
    category: 'marketing-ventas',
    title: 'Redacción persuasiva con IA para páginas de venta que convierten',
    body: 'Estructura titulares orientados a beneficios, prueba social y llamados a la acción claros manteniendo la voz auténtica de tu marca.',
    readTime: '4 min',
  },
  {
    category: 'productividad-automatizacion',
    title: 'Flujos sin código para ahorrar diez horas semanales en administración',
    body: 'Automatiza la emisión de recibos, el registro de prospectos y los reportes semanales de actividad sin escribir una sola línea de código.',
    readTime: '5 min',
  },
  {
    category: 'innovacion-tendencias',
    title: 'Tendencias en comercio digital y personalización inteligente',
    body: 'Recomendadores dinámicos, catálogos conversacionales y experiencias de compra adaptadas al comportamiento en tiempo real del usuario.',
    readTime: '5 min',
  },
  {
    category: 'finanzas-emprendedores',
    title: 'Cómo fijar precios estratégicos sin competir solo por descuento',
    body: 'Calcula tus costos reales, mide el valor percibido por el cliente y diseña paquetes escalonados que protejan tus márgenes.',
    readTime: '5 min',
  },
  {
    category: 'emprendimiento',
    title: 'Errores comunes al emprender y cómo prevenirlos desde el día uno',
    body: 'Desde subestimar el costo de adquisición hasta construir sin escuchar al mercado: guía práctica para evitar tropiezos frecuentes.',
    readTime: '5 min',
  },
  {
    category: 'ia-aplicada',
    title: 'Cómo analizar encuestas y reseñas de clientes usando IA',
    body: 'Transforma cientos de comentarios abiertos en hallazgos accionables para mejorar tu producto, servicio y experiencia postventa.',
    readTime: '4 min',
  },
  {
    category: 'marketing-ventas',
    title: 'Embudo de ventas B2B y B2C paso a paso para negocios digitales',
    body: 'Define cada etapa desde el descubrimiento hasta la recompra y mide tasas de conversión clave para detectar dónde se pierden oportunidades.',
    readTime: '6 min',
  },
  {
    category: 'productividad-automatizacion',
    title: 'Sistemas de organización personal para fundadores ocupados',
    body: 'Combina bloques de enfoque profundo, tableros semanales y resúmenes automáticos de reuniones para avanzar en lo verdaderamente importante.',
    readTime: '4 min',
  },
  {
    category: 'innovacion-tendencias',
    title: 'Micro-SaaS y negocios digitales rentables impulsados por IA',
    body: 'Por qué cada vez más emprendedores resuelven problemas específicos de nicho mediante aplicaciones ligeras asistidas por inteligencia artificial.',
    readTime: '5 min',
  },
  {
    category: 'finanzas-emprendedores',
    title: 'Indicadores financieros mensuales que todo fundador debe dominar',
    body: 'Margen operativo, costo de adquisición de cliente y retención explicados con ejemplos claros para dirigir tu negocio con datos.',
    readTime: '6 min',
  },
  {
    category: 'emprendimiento',
    title: 'De freelancer a agencia o estudio digital: guía de transición',
    body: 'Cómo estandarizar entregables, delegar procesos operativos y construir ingresos recurrentes sin sacrificar la calidad de tu servicio.',
    readTime: '5 min',
  },
  {
    category: 'ia-aplicada',
    title: 'Creación de manuales internos y capacitación rápida con IA',
    body: 'Documenta procesos operativos estándar en minutos para incorporar nuevos colaboradores y mantener consistencia en todo el negocio.',
    readTime: '4 min',
  },
  {
    category: 'marketing-ventas',
    title: 'Cómo usar video corto y contenido educativo para atraer prospectos',
    body: 'Guiones ágiles, ganchos de tres segundos y distribución multicanal para posicionar tu marca como referente de confianza.',
    readTime: '4 min',
  },
  {
    category: 'productividad-automatizacion',
    title: 'Asistentes de IA para gestionar correo, agenda y seguimiento comercial',
    body: 'Reduce la fricción diaria priorizando mensajes críticos, redactando borradores efectivos y evitando que se enfríen oportunidades de venta.',
    readTime: '4 min',
  },
  {
    category: 'innovacion-tendencias',
    title: 'Seguridad, ética y privacidad al adoptar IA en tu empresa',
    body: 'Lineamientos prácticos para proteger datos sensibles de clientes, verificar resultados generados y establecer políticas claras de uso.',
    readTime: '5 min',
  },
  {
    category: 'finanzas-emprendedores',
    title: 'Cómo financiar el crecimiento de tu proyecto sin comprometer su futuro',
    body: 'Compara reinversión de utilidades, preventas, crédito productivo e inversión externa según la etapa y necesidades de tu negocio.',
    readTime: '6 min',
  },
  {
    category: 'productividad-automatizacion',
    title: 'Tableros ejecutivos automáticos para seguir metas semanales',
    body: 'Centraliza métricas de ventas, marketing y entregas en una vista semanal sencilla que te permita corregir el rumbo a tiempo.',
    readTime: '5 min',
  },
  {
    category: 'innovacion-tendencias',
    title: 'El futuro del trabajo emprendedor: equipos pequeños de alto impacto',
    body: 'Cómo la combinación de talento humano, automatización e inteligencia artificial redefine la productividad y el alcance de los negocios modernos.',
    readTime: '5 min',
  },
]

export function getCategoryMeta(categoryId) {
  return CATEGORIES_BY_ID.get(categoryId) || CATEGORIES[0]
}

export function adaptPost(rawPost) {
  if (!rawPost) return rawPost

  const numericId = Number(rawPost.id) || 1
  const index = (Math.abs(numericId) - 1) % EDITORIAL_ARTICLES.length
  const cycle = Math.floor((Math.abs(numericId) - 1) / EDITORIAL_ARTICLES.length)
  const template = EDITORIAL_ARTICLES[index]
  const categoryId = rawPost.category || template.category
  const categoryMeta = getCategoryMeta(categoryId)

  const editionLabels = [
    '',
    ' · Guía práctica',
    ' · Edición actualizada',
    ' · Caso aplicado',
  ]
  const suffix = cycle > 0 ? editionLabels[cycle] || ` · Serie ${cycle + 1}` : ''

  return {
    ...rawPost,
    id: rawPost.id,
    userId: rawPost.userId,
    category: categoryMeta.id,
    categoryLabel: categoryMeta.label,
    coverImage: categoryMeta.coverImage,
    readTime: rawPost.readTime || template.readTime,
    title: rawPost.isCustomTitle
      ? rawPost.title
      : `${template.title}${suffix}`,
    body: rawPost.isCustomBody ? rawPost.body : template.body,
  }
}

export function adaptPosts(rawPosts) {
  if (!Array.isArray(rawPosts)) return []
  return rawPosts.map(adaptPost)
}
