/* INNOVA v2 - SPA. Edita solo los arreglos de datos (VIDEOS, MODELS, CASES, NEWS...). */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

/* ===== CONFIGURACIÓN EDITABLE ===== */
// Clave del modo Editor/Owner de Noticias. Está en el código visible: sirve para evitar publicaciones accidentales, no es seguridad real.
const ADMIN_PIN='INNOVA2026';
// Fotos de los 6 emprendedores: archivos locales en la misma carpeta que index.html.
// Si dejas una vacía, la página busca esa foto en Wikipedia y luego en Wikimedia Commons.
const FOTOS_EMPRENDEDORES={'Ben Francis':'ben.jpg','Fraser Doherty':'fraser.jpg',"Nick D'Aloisio":'nick.jpg','Cory Nieves':'cory.jpg','Mikaila Ulmer':'mikaila.jpg','Moziah Bridges':'moziah.jpg'};
// Video o entrevista de cada emprendedor: pega el ID de YouTube (11 caracteres, lo que va después de v= en la URL).
const VIDEOS_CASOS={'Ben Francis':'','Fraser Doherty':'',"Nick D'Aloisio":'','Cory Nieves':'','Mikaila Ulmer':'','Moziah Bridges':''};
// Banner de "Diseño y Edición" (Herramientas): pega aquí la URL de una foto (https://images.unsplash.com/...). Vacío = ilustración integrada.
const BANNER_DISENO='';

/* ===== VIDEOS: clave -> ID de YouTube (11 caracteres). m0-m8 modelos, c0-c5 cursos, k0-k5 casos.
   Solo hay IDs verificados de freeCodeCamp (JavaScript y Python). Completa el resto pegando el ID
   (lo que va después de "v=" en la URL). Si está vacío, se muestra el resumen escrito y un botón de búsqueda. */
const VIDEOS={m6:'rfscVS0vtbw',m7:'PkZNo7MFNFg',m0:'',m1:'',m2:'',m3:'',m4:'',m5:'',m8:''};
const ytSearch=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const ytLink=(k,q)=>VIDEOS[k]?'https://www.youtube.com/watch?v='+VIDEOS[k]:ytSearch(q);
const IFR=(id,t)=>`<iframe src="https://www.youtube.com/embed/${id}" title="${esc(t)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;

/* ===== MENÚ (multinivel). go = "vista#id" ===== */
const MENU=[
 {t:'Inicio',go:'inicio'},
 {t:'Fundamentos',go:'fundamentos',items:[{t:'¿Qué es emprender digitalmente?',go:'fundamentos#que'},{t:'Guía paso a paso (6 etapas)',go:'fundamentos#pasos'}]},
 {t:'Modelos de Negocio',go:'modelos',items:[
  {t:'Contenido y Marca',go:'modelo#0',items:[{t:'Creación de Contenido',go:'modelo#0'},{t:'Marketing de Afiliados',go:'modelo#2'},{t:'UGC / Creador para Marcas',go:'modelo#3'}]},
  {t:'Servicios y Agencia',go:'modelo#1',items:[{t:'Freelancing Especializado',go:'modelo#1'},{t:'Agencia de Automatización con IA',go:'modelo#6'}]},
  {t:'Comercio Digital',go:'modelo#5',items:[{t:'E-commerce / Dropshipping',go:'modelo#8'},{t:'Print on Demand',go:'modelo#5'}]},
  {t:'Productos Digitales y Tech',go:'modelo#4',items:[{t:'Infoproductos y Cursos',go:'modelo#4'},{t:'Micro-SaaS y Apps',go:'modelo#7'}]}]},
 {t:'Herramientas y Cursos',go:'herramientas',items:[
  {t:'Diseño y Edición',go:'herramientas#tc-0',items:[{t:'Canva',go:'herramientas#t-0'},{t:'Figma',go:'herramientas#t-1'},{t:'CapCut',go:'herramientas#t-2'}]},
  {t:'Código y Web',go:'herramientas#tc-1',items:[{t:'GitHub',go:'herramientas#t-3'},{t:'Vercel',go:'herramientas#t-4'},{t:'VS Code',go:'herramientas#t-5'}]},
  {t:'Productividad e IA',go:'herramientas#tc-2',items:[{t:'Notion',go:'herramientas#t-6'},{t:'ChatGPT / Claude',go:'herramientas#t-7'},{t:'Stripe',go:'herramientas#t-9'}]},
  {t:'Academia Gratuita',go:'herramientas#cursos',items:[{t:'Diseño y Marketing',go:'herramientas#cg-0'},{t:'Programación y Web',go:'herramientas#cg-1'},{t:'IA y Productividad',go:'herramientas#cg-2'},{t:'Negocios y Finanzas',go:'herramientas#cg-3'}]}]},
 {t:'Casos de Éxito',go:'casos',items:[
  {t:'Tecnología y Apps',go:'casos#c-2',items:[{t:"Nick D'Aloisio",go:'casos#c-2'}]},
  {t:'Moda y Marcas',go:'casos#c-0',items:[{t:'Ben Francis',go:'casos#c-0'},{t:'Moziah Bridges',go:'casos#c-5'}]},
  {t:'Alimentos y Bebidas',go:'casos#c-1',items:[{t:'Fraser Doherty',go:'casos#c-1'},{t:'Cory Nieves',go:'casos#c-3'},{t:'Mikaila Ulmer',go:'casos#c-4'}]}]},
 {t:'Comunidad y Noticias',go:'noticias',items:[{t:'Noticias de Startups y Tech',go:'noticias'},{t:'Foro de Experiencias y Consejos',go:'comunidad'}]},
 {t:'Glosario',go:'glosario',foot:1},
 {t:'Test de Perfil (Quiz)',go:'quiz',cta:1}];

/* ===== CONTENIDO INICIO / FUNDAMENTOS ===== */
const STATS=[['Empieza donde estás, con lo que tienes','Un teléfono o una laptop bastan para dar tu primer paso.','herramientas'],['Tu audiencia es tu activo','Cada persona que confía en ti vale más que cualquier anuncio.','modelos'],['Aprende gratis, aplica hoy','Hay cursos gratuitos con certificado: aprende un poco y úsalo ese mismo día.','herramientas#cursos'],['Avanza a tu propio ritmo','Tú decides cuántas horas dedicarle; lo importante es no parar.','fundamentos']];
const VENT=[['Costos mínimos','Puedes empezar desde $0 USD o con inversión, usando herramientas gratuitas o escalando según tu presupuesto.'],['Horario flexible','Trabajas entre clases, sin pedir permiso a nadie.'],['Portafolio real','Construyes un portafolio con proyectos y clientes reales antes de graduarte.'],['Mercado global','Vendes a cualquier país y atraes tráfico de todo el mundo desde tu cuarto.']];
const ROUTE=[['1. Elige un problema','Algo que tú o tus compañeros vivan.'],['2. Pruébalo','Habla con 10 personas.'],['3. Crea una primera versión','Una página o un servicio de prueba.'],['4. Consigue tu 1er cliente','Ofrécelo a tu círculo.'],['5. Mejora y repite','Mide, ajusta y crece.']];

const GLOSS=[['Prototipo','Primera versión sencilla de tu idea para probarla con personas reales antes de invertir.'],['SaaS','Software como servicio: aplicación en la nube que se paga por suscripción.'],['ROI','Retorno de inversión: (ganancia − inversión) ÷ inversión × 100.'],['Nicho','Segmento específico del mercado con necesidades propias.'],
 ['Funnel','Embudo: recorrido del cliente desde que te conoce hasta que compra.'],['Churn','Porcentaje de clientes que cancelan en un periodo.'],['B2B','Business to Business: vendes a otras empresas.'],['B2C','Business to Consumer: vendes a personas.'],
 ['SEO','Optimización para aparecer en buscadores de forma orgánica.'],['SEM','Marketing en buscadores con anuncios pagados (p. ej. Google Ads).'],['Copywriting','Redacción persuasiva para vender o captar.'],['Landing Page','Página enfocada en una sola acción: registrarse o comprar.'],
 ['LTV','Lifetime Value: ingreso total que deja un cliente durante su relación contigo.'],['CAC','Costo de adquisición de cliente: cuánto gastas para conseguir uno.'],['Bootstrap','Crecer con recursos propios, sin inversionistas.'],['Escalabilidad','Capacidad de crecer ingresos sin crecer costos al mismo ritmo.'],
 ['Monetización','Forma en que tu proyecto genera dinero.'],['Afiliados','Ganas comisión por vender productos de terceros con tu enlace.'],['UGC','Contenido generado por usuarios: videos que creas para marcas, sin ser su influencer.'],['API','Interfaz que permite que dos programas se comuniquen entre sí.']];

/* ===== MODELOS (9) =====  b = presupuesto mínimo USD, h = horas semanales mínimas */
const MODELS=[
 {n:'Creación de Contenido y Marca Personal',inv:'Desde $0 USD',b:0,h:5,tm:'2-4 meses',que:'Publicas de forma constante videos, podcasts o posts sobre un tema que dominas para construir una audiencia que confía en ti. La marca personal se convierte en el activo que luego vende cualquier producto.',mon:'Patrocinios, anuncios, membresías, afiliados y productos propios.',tools:'CapCut, Canva, YouTube Studio, Notion',tem:['Elegir nicho y promesa','Formatos y calendario','Edición básica con CapCut','Cómo monetizar la audiencia'],q:'curso crear contenido marca personal'},
 {n:'Freelancing Especializado',inv:'Desde $0 USD',b:0,h:5,tm:'2-6 semanas',que:'Vendes una habilidad concreta (diseño, edición, programación, redacción, community management) a clientes por proyecto. Especializarte en un nicho te permite cobrar más que un generalista.',mon:'Cobro por proyecto, por hora o mensualidad fija.',tools:'Figma, GitHub, Notion, Upwork, Fiverr',tem:['Elegir especialidad','Portafolio con 3 proyectos','Propuestas y precios','Gestión de clientes'],q:'curso freelance desde cero'},
 {n:'Marketing de Afiliados',inv:'Desde $0 USD',b:0,h:5,tm:'1-3 meses',que:'Recomiendas productos de otras empresas a tu audiencia y ganas una comisión por cada venta realizada con tu enlace. No creas producto ni haces soporte.',mon:'Comisión por venta, por cliente interesado o por suscripción.',tools:'Canva, Notion, programas de afiliados (Amazon, Hotmart)',tem:['Elegir nicho y programa','Contenido que convierte','Enlaces y seguimiento','Transparencia y ética'],q:'curso marketing de afiliados'},
 {n:'UGC: Contenido Generado para Marcas',inv:'Desde $0 USD',b:0,h:5,tm:'2-6 semanas',que:'Creas videos y fotos con estilo de usuario real para que las marcas los usen en sus anuncios y redes. No necesitas audiencia: vendes tu capacidad de crear contenido auténtico.',mon:'Pago por video (de $50 a $300 USD por pieza, según experiencia).',tools:'CapCut, Canva, tu teléfono',tem:['Qué es UGC y quién lo compra','Guiones y ganchos','Portafolio sin clientes','Prospección y tarifas'],q:'curso UGC creador de contenido para marcas'},
 {n:'Infoproductos, Plantillas y Cursos',inv:'Desde $20 - $50 USD',b:20,h:10,tm:'1-3 meses',que:'Empaquetas lo que sabes en ebooks, plantillas de Notion/Canva o mini-cursos que se venden de forma repetida sin inventario. Lo importante es resolver un problema muy específico.',mon:'Venta directa, paquetes, suscripción o lanzamientos.',tools:'Notion, Canva, Stripe, Gumroad',tem:['Elegir un problema específico','Estructurar el contenido','Página de venta','Primeras 10 ventas'],q:'curso crear y vender infoproductos'},
 {n:'Print on Demand / Marca de Ropa sin Inventario',inv:'Desde $30 - $80 USD',b:30,h:10,tm:'1-2 meses',que:'Diseñas estampados y los subes a una plataforma que imprime y envía cada pedido solo cuando alguien compra. Tú pones diseño y marketing, el proveedor la producción.',mon:'Margen entre costo de producción y precio de venta.',tools:'Canva, Figma, Printful, Shopify',tem:['Nicho y estilo','Diseños y mockups','Tienda y proveedor','Marketing en redes'],q:'curso print on demand marca de ropa'},
 {n:'Agencia de Automatización con IA',inv:'Desde $20 - $50 USD',b:20,h:10,tm:'1-2 meses',que:'Ayudas a negocios locales a ahorrar tiempo con chatbots, respuestas automáticas y flujos entre aplicaciones usando IA y herramientas sin programar. Vendes horas ahorradas, no código.',mon:'Cobro de implementación más mensualidad de mantenimiento.',tools:'ChatGPT / Claude, Zapier, Make, Python',tem:['Detectar tareas repetitivas','Flujos con no-code','Chatbots con IA','Propuesta y precios'],q:'curso automatización con IA para negocios'},
 {n:'Micro-SaaS y Aplicaciones Web',inv:'Desde $50 - $100 USD',b:50,h:10,tm:'3-6 meses',que:'Programas un software pequeño que resuelve un problema puntual de un nicho y lo cobras por suscripción. Es el modelo con mayor escalabilidad si sabes programar.',mon:'Suscripción mensual recurrente.',tools:'GitHub, Vercel, VS Code, Stripe, Figma',tem:['Encontrar un problema de nicho','Primera versión con JavaScript','Desplegar en Vercel','Cobrar con Stripe'],q:'curso micro saas desarrollo web'},
 {n:'E-commerce y Dropshipping',inv:'Desde $150 - $300 USD',b:150,h:10,tm:'1-3 meses',que:'Vendes productos en una tienda en línea y un proveedor los envía al cliente final, sin que tengas inventario. Requiere inversión en publicidad y buen servicio al cliente.',mon:'Margen entre costo del proveedor y precio de venta.',tools:'Shopify, Stripe, Canva, Google Analytics',tem:['Nicho y producto','Tienda en Shopify','Anuncios y contenido','Logística y atención'],q:'curso dropshipping ecommerce desde cero'}];

const TOOLCATS=['Diseño y Edición','Código y Web','Productividad e IA'];
const TOOLS=[[0,'Canva','Contenido, Print on Demand, Infoproductos','Diseño gráfico con plantillas.','Plan gratuito amplio','Pro desde ~$15/mes','https://www.canva.com'],
 [0,'Figma','Freelance, Micro-SaaS','Diseño de interfaces colaborativo.','Plan gratuito','Desde ~$12/mes','https://www.figma.com'],
 [0,'CapCut','Contenido, UGC','Edición de video para redes.','Gratis con funciones básicas','Pro de pago','https://www.capcut.com'],
 [1,'GitHub','Micro-SaaS, Freelance','Control de versiones y portafolio de código.','Gratis','Planes Team/Enterprise','https://github.com'],
 [1,'Vercel','Micro-SaaS','Despliegue de sitios y apps web.','Plan Hobby gratuito','Pro de pago','https://vercel.com'],
 [1,'VS Code','Micro-SaaS, Freelance','Editor de código gratuito de Microsoft.','100% gratis','—','https://code.visualstudio.com'],
 [2,'Notion','Todos','Notas, tareas y bases de datos.','Plan personal gratis','Plus de pago','https://www.notion.so'],
 [2,'ChatGPT','Agencia IA, Contenido','Asistente de IA para textos y código.','Plan gratuito','Plus/Pro de pago','https://chatgpt.com'],
 [2,'Claude','Agencia IA, Micro-SaaS','Asistente de IA para analizar, escribir y programar.','Plan gratuito','Pro de pago','https://claude.ai'],
 [2,'Stripe','E-commerce, Infoproductos, SaaS','Cobros en línea con tarjeta.','Sin cuota fija','Comisión por transacción','https://stripe.com'],
 [2,'Shopify','E-commerce, Print on Demand','Plataforma para crear tu tienda.','Prueba gratuita','Planes mensuales','https://www.shopify.com'],
 [2,'Google Analytics','Contenido, E-commerce','Mide el tráfico y conversiones.','Gratis','Versión 360 de pago','https://analytics.google.com']];


/* ===== CASOS (6 emprendedores reales; datos verificados en Wikipedia, BBC, CBS, NBC, Entrepreneur, Inc., NPR, UPI) =====
   w = título de su página en Wikipedia (de ahí se toma la foto desde Wikimedia Commons);
   cap = capital inicial; src = enlace a su historia; q = búsqueda en YouTube */
const CASES=[
 {n:'Ben Francis',p:'Gymshark',ii:'BF',w:'Ben_Francis',age:'19 años (2012)',cap:'Unas £1,000 de ahorros (≈ $1,300 USD) para una máquina de coser y una impresora de serigrafía; antes vendía suplementos de otros sin comprar inventario',fac:'En 2020 Gymshark fue valorada en más de £1,000 millones; ingresos de £556 millones en 2023',
  s:'Estudiaba en la Universidad de Aston y repartía pizzas por £5 la hora cuando lanzó Gymshark en el garaje de sus padres junto a su amigo Lewis Morgan. Tardó seis semanas en hacer su primera venta. Su crecimiento despegó al aliarse con influencers de fitness, algo muy novedoso en esa época.',
  l:'Empieza con lo que tienes, vende antes de producir y apóyate en una comunidad.',src:'https://www.bbc.co.uk/news/business-53781515',q:'Ben Francis Gymshark historia'},
 {n:'Fraser Doherty',p:'SuperJam',ii:'FD',w:'Fraser_Doherty',age:'14 años',cap:'Sin cifra pública verificada: empezó en la cocina familiar con las recetas de su abuela, vendiendo a vecinos y en mercados',fac:'A los 16 fue el proveedor más joven de un gran supermercado británico (Waitrose); después vendió millones de frascos; MBE en 2014',
  s:'A los 14 aprendió a hacer mermelada con su abuela y empezó a venderla en ferias y mercados de Edimburgo. Creó una mermelada endulzada con jugo de uva en lugar de azúcar, lo que la hizo diferente. Su acuerdo con Waitrose en 2007 abrió la puerta a otros supermercados.',
  l:'Un producto diferenciado y empezar pequeño en mercados locales pueden abrir puertas enormes.',src:'https://en.wikipedia.org/wiki/Fraser_Doherty',q:'Fraser Doherty SuperJam entrevista'},
 {n:"Nick D'Aloisio",p:'Summly',ii:'ND',w:"Nick_D'Aloisio",age:'15 años (2011)',cap:'Programó solo desde su casa; después recibió US$300,000 del fondo Horizons Ventures (Li Ka-shing)',fac:'Yahoo compró Summly en marzo de 2013 por unos US$30 millones (cifra reportada, no oficial) cuando él tenía 17 años',
  s:'Empezó a crear apps de iPhone a los 12 años. A los 15 lanzó Trimit, que resumía artículos largos, y llamó la atención de inversionistas. Rediseñó la app como Summly y, menos de un año después, Yahoo la adquirió.',
  l:'Lanza rápido un prototipo, escucha la respuesta de los usuarios y mejóralo.',src:'https://en.wikipedia.org/wiki/Nick_D%27Aloisio',q:"Nick D'Aloisio Summly entrevista"},
 {n:'Cory Nieves',p:"Mr. Cory's Cookies",ii:'CN',w:'Cory_Nieves',age:'6 años (2010; algunas fuentes dicen 5)',cap:'Casi nada: empezó vendiendo chocolate caliente en su vecindario para comprarle un auto a su mamá; no hay cifra de inversión pública',fac:'A los 10 años reportaba cerca de $1,000 USD semanales; sus galletas llegaron a tiendas como Whole Foods, Macy’s y Bloomingdale’s',
  s:'Vivía en Englewood, Nueva Jersey, con su mamá, y quería ahorrar para un auto que los librara del autobús. Vendió chocolate caliente, luego galletas, y pasó de la cocina de casa a una cocina comercial para producir a escala.',
  l:'Un objetivo claro y una familia que apoya pueden impulsar un negocio desde muy joven.',src:'https://www.cbsnews.com/news/mr-corys-cookies-10-year-old-ceo-builds-bite-sized-empire',q:"Cory Nieves Mr. Cory's Cookies"},
 {n:'Mikaila Ulmer',p:'Me & the Bees Lemonade',ii:'MU',w:'Mikaila_Ulmer',age:'4 años (2009)',cap:'Un puesto de limonada para un concurso infantil de negocios, con receta familiar y apoyo de sus padres; sin inversión externa hasta 2015',fac:'US$60,000 de Daymond John en Shark Tank (2015); más de 1,500 tiendas en 2020; en 2016 se reportó un contrato de US$11 millones con Whole Foods',
  s:'Después de que le picaran dos abejas en una semana, convirtió su miedo en interés por salvarlas y endulzó su limonada con miel. Vendió en eventos y en Whole Foods hasta presentarse en Shark Tank con 10 años. Parte de sus ganancias apoya la protección de las abejas.',
  l:'Une un producto con una causa que te importe: te diferencia y atrae aliados.',src:'https://www.nbcnews.com/news/nbcblk/me-bees-lemonade-founder-started-her-empire-4-years-old-n1143491',q:'Mikaila Ulmer Me and the Bees Lemonade'},
 {n:'Moziah Bridges',p:"Mo's Bows",ii:'MB',w:'Moziah_Bridges',age:'9 años (2011)',cap:'Tela y la guía de su abuela costurera; sin inversión externa (Daymond John prefirió ser su mentor sin invertir)',fac:'Más de $150,000 USD en ventas a los 12 años; acuerdo de licencia con la NBA en 2017',
  s:'En Memphis no encontraba corbatines que le gustaran, así que aprendió a coserlos con su abuela. Con su mamá convirtió la idea en un negocio que vendió en tiendas departamentales. Daymond John le dio mentoría y evitó que aceptara una inversión demasiado pronto.',
  l:'Resuelve un problema que tú mismo tienes: conoces mejor que nadie lo que falta.',src:'https://www.cbsnews.com/news/mos-bows-bow-tie-empire-founder-signs-nba-deal',q:"Moziah Bridges Mo's Bows"}];

const QUIZ=[ // [pregunta,[[opción, índice de modelo 0-8]]]
 ['¿Cómo te sientes frente a una cámara?',[['Me encanta',0],['Grabo mejor productos y reseñas',3],['Prefiero no salir en cámara',7],['Depende del cliente',1]]],
 ['¿Cuánto presupuesto tienes hoy?',[['$0',2],['Hasta $50',6],['$50-$100',7],['$150 o más',8]]],
 ['¿Qué disfrutas más hacer?',[['Programar',7],['Diseñar',5],['Enseñar',4],['Vender',8]]],
 ['¿Tolerancia al riesgo?',[['Baja: ingresos estables',1],['Media: invertir poco',2],['Alta: probar productos',5],['Alta: crear tecnología',6]]],
 ['¿Cuánto tiempo semanal tienes?',[['Menos de 5 h',2],['5-10 h',3],['10-20 h',6],['Más de 20 h',8]]],
 ['¿Qué prefieres construir?',[['Una audiencia',0],['Un software',7],['Una tienda',8],['Un curso',4]]],
 ['¿Cómo prefieres ganar dinero?',[['Por proyecto',1],['Comisiones',2],['Suscripciones',6],['Marca de ropa',5]]],
 ['¿Tu mayor fortaleza?',[['Comunicar',0],['Lógica y técnica',7],['Logística',8],['Explicar con claridad',4]]],
 ['¿Qué tan rápido quieres resultados?',[['Rápido',3],['Puedo esperar meses por audiencia',0],['Mediano plazo',5],['Ingresos recurrentes',6]]],
 ['¿Qué te motiva más?',[['Reconocimiento',0],['Autonomía',1],['Escalar un negocio',8],['Impactar enseñando',4]]]];

const SEED=[{id:1,likes:5,n:'Valeria M.',t:'Empecé con Canva y un perfil de Instagram; en dos meses conseguí mi primer cliente freelance. ¡Valida antes de invertir!',d:'2026-11-02',r:[{n:'Diego R.',t:'Gracias por compartir, ¿qué nicho elegiste?'}]},
 {id:2,likes:3,n:'Carlos T.',t:'El quiz me recomendó Micro-SaaS y justo estaba aprendiendo JavaScript. Los cursos gratis de freeCodeCamp me ayudaron mucho.',d:'2026-11-08',r:[]},
 {id:3,likes:1,n:'Ana L.',t:'Reseña de la página: clara y útil. Me gustaría ver más casos de emprendedoras latinoamericanas.',d:'2026-11-15',r:[]}];

const COURSES=[ // [nombre, descripción, enlace oficial, temario, nivel, duración aprox., categoría]
 ['Google Actívate','Curso gratuito de marketing digital de Google, con certificado.','https://learndigital.withgoogle.com/activate',['Presencia y marca en línea','Marketing en redes y buscadores','Analítica web básica','Comercio electrónico'],'Principiante','Unas 40 h, a tu ritmo',0],
 ['Google Skillshop','Certificaciones gratuitas de Google sobre anuncios y análisis de datos.','https://skillshop.withgoogle.com',['Fundamentos de Google Ads','Medición con Google Analytics','Campañas y presupuesto','Examen de certificación'],'Principiante a intermedio','Varía: algunas horas por certificación',0],
 ['HubSpot Academy: marketing en redes sociales','Cursos gratuitos con certificado sobre contenido y redes sociales.','https://academy.hubspot.com',['Estrategia de redes sociales','Creación de contenido','Calendario de publicaciones','Medir resultados'],'Principiante','2 a 6 h por curso (aprox.)',0],
 ['Canva Design School','Lecciones gratuitas para aprender diseño gráfico y marca.','https://www.canva.com/designschool/',['Principios de diseño','Color y tipografía','Diseño para redes sociales','Presentaciones y logos'],'Principiante','Lecciones cortas, a tu ritmo',0],
 ['freeCodeCamp','Aprende a programar gratis con certificaciones y proyectos reales.','https://www.freecodecamp.org/learn',['Diseño web adaptable (HTML y CSS)','JavaScript','Bases de datos','Proyectos finales'],'Principiante','Unas 300 h por certificación (aprox.)',1],
 ['Microsoft Learn: rutas de programación y web','Rutas gratuitas de aprendizaje de Microsoft con ejercicios prácticos.','https://learn.microsoft.com/es-es/training/',['Fundamentos de programación','Desarrollo web','Python y datos','Insignias de logros'],'Principiante a intermedio','Varía según la ruta',1],
 ['CS50 de Harvard: introducción a la programación','Curso universitario gratuito de ciencias de la computación.','https://cs50.harvard.edu/x/',['Cómo piensa una computadora','Programación en C y Python','Estructuras de datos','Desarrollo web y proyecto final'],'Principiante con ganas de retos','Unas 10 semanas, a tu ritmo',1],
 ['Elements of AI (Elementos de la IA)','Curso gratuito de la Universidad de Helsinki, disponible en español.','https://www.elementsofai.com/',['Qué es la inteligencia artificial','Resolución de problemas con IA','Aprendizaje automático','Redes neuronales y su impacto'],'Principiante, sin programar','6 capítulos, a tu ritmo',2],
 ['DataCamp: Comprender la inteligencia artificial','Curso gratuito y básico sobre conceptos de IA, con videos.','https://www.datacamp.com/es/courses/understanding-artificial-intelligence',['Qué es la IA','Aprendizaje automático y aprendizaje profundo','IA generativa','Usos en el día a día'],'Básico','Unas 2 h',2],
 ['Microsoft Learn: productividad con Copilot','Itinerario gratuito para redactar, analizar y presentar con IA en Office.','https://learn.microsoft.com/es-es/training/',['Redactar con IA','Analizar información','Crear presentaciones','Buenas prácticas de uso'],'Principiante','Unas 4 h 20 (aprox.)',2],
 ['Santander Open Academy','Cursos y becas gratuitas de negocio y finanzas para emprendedores. Requisito: tener 18 años o más.','https://www.santanderopenacademy.com',['Finanzas para emprendedores','Cómo hacer sostenible tu emprendimiento','Marketing digital','Habilidades digitales'],'Principiante a intermedio','Varía según el curso',3],
 ['Khan Academy: finanzas personales','Curso gratuito para aprender a manejar presupuesto, ahorro y deudas.','https://es.khanacademy.org',['Presupuesto y ahorro','Deudas e intereses','Impuestos','Primeras decisiones de dinero'],'Principiante','A tu ritmo, por lecciones',3],
 ['Coursera','Cursos de universidades y empresas. Algunos ofrecen contenido gratis o ayuda económica; revisa las condiciones de cada curso antes de inscribirte.','https://www.coursera.org',['Fundamentos de negocios','Finanzas básicas','Emprendimiento','Marketing digital'],'Principiante a avanzado','Varía: 4 a 20 h por curso (aprox.)',3],
 ['HubSpot Academy: ventas','Cursos gratuitos con certificado sobre cómo vender y atender clientes.','https://academy.hubspot.com',['Cómo conversar con un cliente','Manejar objeciones','Seguimiento de clientes','Cerrar una venta'],'Principiante a intermedio','2 a 6 h por curso (aprox.)',3]];

/* ===== ICONOS (Lucide por CDN), IMÁGENES Y FALLBACK ===== */
/* ===== ICONOS SVG INLINE (sin CDN): el marcador <i data-lucide="nombre"> se reemplaza por un SVG local ===== */
const IC={bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
 list:'<path d="M10 6h11M10 12h11M10 18h11M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>',
 book:'<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5zM4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
 megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1zM19 9a4 4 0 0 1 0 6"/>',
 video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M22 8l-6 4 6 4z"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
 camera:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
 briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 bot:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 4v4M9 14v1M15 14v1M2 14h2M20 14h2"/><circle cx="12" cy="3" r="1"/>',
 cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6"/>',
 shirt:'<path d="M8 3L3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z"/>',
 layers:'<path d="M12 3L2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/>',
 code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.5-1 0-2 1.5-2h2a3.5 3.5 0 0 0 3.5-3.5C20.5 7 16.8 3 12 3z"/><circle cx="7.5" cy="11" r=".8"/><circle cx="10" cy="7" r=".8"/><circle cx="15" cy="7" r=".8"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
 git:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10a6 6 0 0 1-6 6H8"/>',
 rocket:'<path d="M12 2c4 2 6 6 6 10l-3 3H9l-3-3c0-4 2-8 6-10z"/><circle cx="12" cy="9" r="2"/><path d="M9 15l-2 5 5-2M15 15l2 5-5-2"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
 sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
 note:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 message:'<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
 grad:'<path d="M22 9L12 4 2 9l10 5zM6 11v5c0 1 3 3 6 3s6-2 6-3v-5M22 9v6"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
 play:'<path d="M6 4l14 8-14 8z"/>',
 cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
 dumbbell:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
 cookie:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="10" r="1"/><circle cx="10" cy="15" r="1"/><circle cx="15" cy="15" r="1"/>',
 apple:'<path d="M12 7c-3-2-8 0-8 6 0 4 3 8 5 8 1 0 2-.7 3-.7s2 .7 3 .7c2 0 5-4 5-8 0-6-5-8-8-6zM12 7c0-2 1-4 3-4"/>',
 cup:'<path d="M6 8h12l-1.5 13h-9zM5 8h14M12 8l2-5h3"/>',
 news:'<path d="M4 4h13v16H5a1 1 0 0 1-1-1zM17 8h3v11a1 1 0 0 1-2 0M8 8h5M8 12h5M8 16h5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/>',
 trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
 wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.4-.6-.6-2.4z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
 hammer:'<path d="M14 6l4 4M5 19l9-9M10 3l7 7-3 3-7-7z"/>',
 wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1"/>',
 trending:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 0 1 0 7M22 21c0-3-2-5-4-5.8"/>',
 refresh:'<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12A9 9 0 0 1 18.5 5.8L21 8M21 3v5h-5M3 21v-5h5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',thumbs:'<path d="M7 10v11H3V10zM7 10l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.4 7a2 2 0 0 1-2 1.7H7"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',sliders:'<path d="M4 6h9M19 6h1M4 12h1M11 12h9M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'};
const ICA={'thumbs-up':'thumbs',lightbulb:'bulb',brain:'bulb','list-checks':'list','flask-conical':'flask','book-open':'book','share-2':'share','pen-tool':'pen','shopping-cart':'cart','shopping-bag':'cart',store:'cart',
 clapperboard:'video',laptop:'monitor','notebook-pen':'note','message-circle':'message','message-square':'message','credit-card':'card','graduation-cap':'grad','git-branch':'git',smartphone:'phone',
 'cup-soda':'cup',newspaper:'news',calculator:'calc','trending-up':'trending','refresh-cw':'refresh'};
// Reemplaza cada <i data-lucide="x"> por su SVG inline (funciona sin internet)
const refreshIcons=(root=document)=>{root.querySelectorAll('i[data-lucide]').forEach(el=>{const n=el.dataset.lucide,p=IC[ICA[n]||n]||IC.sparkles;
 el.outerHTML=`<svg class="lucide" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`})};

// Fallback SVG si una imagen no carga (sin red o URL caída)
const FB='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12306b"/><stop offset="1" stop-color="#0B0F19"/></linearGradient><pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#06b6d4" opacity=".25"/></pattern></defs><rect width="800" height="450" fill="url(#g)"/><rect width="800" height="450" fill="url(#p)"/></svg>');
const P=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
// IMG acepta varias candidatas separadas por | : si una falla, prueba la siguiente y al final usa el respaldo
const IMG=(src,cls='',alt='')=>{const [f,...r]=String(src).split('|');return `<img class="${cls}" src="${esc(/^(https?:|data:)/.test(f)?f:P(f))}" data-c="${esc(r.join('|'))}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="imgNext(this)">`};
function imgNext(el){const r=(el.dataset.c||'').split('|').filter(Boolean);if(r.length){el.dataset.c=r.slice(1).join('|');el.src=/^(https?:|data:)/.test(r[0])?r[0]:P(r[0])}else{el.onerror=null;el.src=FB}}
// Icono + descripción de cada opción de los menús ("icono|descripción")
const MI={'¿Qué es emprender digitalmente?':'lightbulb|Mentalidad y conceptos base','Guía paso a paso (6 etapas)':'list-checks|De la idea al crecimiento','Glosario emprendedor':'book-open|Vocabulario clave','Diseño y Marketing':'palette|Cursos de diseño y marketing','Programación y Web':'code|Cursos para programar','IA y Productividad':'sparkles|Cursos de IA','Negocios y Finanzas':'briefcase|Cursos de negocios y dinero',
 'Contenido y Marca':'megaphone|Audiencia y marca personal','Creación de Contenido':'video|Videos, podcasts y posts','Marketing de Afiliados':'share-2|Comisiones por recomendar','UGC / Creador para Marcas':'camera|Videos auténticos para marcas',
 'Servicios y Agencia':'briefcase|Vende tu habilidad','Freelancing Especializado':'pen-tool|Proyectos por nicho','Agencia de Automatización con IA':'bot|Ahorra horas con IA',
 'Comercio Digital':'store|Vende productos online','E-commerce / Dropshipping':'shopping-cart|Tienda sin inventario','Print on Demand':'shirt|Marca de ropa sin stock',
 'Productos Digitales y Tech':'layers|Software y conocimiento','Infoproductos y Cursos':'book-open|Ebooks y plantillas','Micro-SaaS y Apps':'code|Software por suscripción',
 'Diseño y Edición':'palette|Crea piezas visuales','Canva':'image|Diseño con plantillas','Figma':'pen-tool|Interfaces colaborativas','CapCut':'clapperboard|Edición de video',
 'Código y Web':'code|Programa y publica','GitHub':'git-branch|Código y portafolio','Vercel':'rocket|Publica tu web gratis','VS Code':'monitor|Editor de código',
 'Productividad e IA':'sparkles|Organiza y automatiza','Notion':'notebook-pen|Notas y proyectos','ChatGPT / Claude':'brain|Asistentes de IA','Stripe':'credit-card|Cobra en línea',
 'Academia Gratuita':'graduation-cap|Aprende con certificado','Clases en Video':'play|Cursos completos',
 'Tecnología y Apps':'cpu|Código y producto',"Nick D'Aloisio":'smartphone|Summly a los 15 años','Moda y Marcas':'shirt|Ropa y accesorios','Ben Francis':'dumbbell|Gymshark','Moziah Bridges':'shopping-bag|Mo\'s Bows',
 'Alimentos y Bebidas':'cookie|Negocios de comida','Fraser Doherty':'apple|SuperJam a los 14','Cory Nieves':'cookie|Mr. Cory\'s Cookies','Mikaila Ulmer':'cup-soda|Me & the Bees',
 'Noticias de Startups y Tech':'newspaper|Titulares del sector','Foro de Experiencias y Consejos':'message-square|Comparte y pregunta'};
const STATI=['rocket','users','graduation-cap','clock'];

/* ===== NAVEGACIÓN ===== */
const li=(m,foot)=>{const [ic,d]=(MI[m.t]||'').split('|');
 const inner=(!foot&&ic)?`<span class="ib"><i data-lucide="${ic}"></i></span><span class="tx"><b>${m.t}</b><small>${d}</small></span>`:m.t;
 const a=`<a href="#" data-go="${m.go||''}">${inner}</a>`;
 if(foot||!m.items)return `<li>${a}</li>`;
 return `<li>${a}<ul>${m.items.map(x=>li(x)).join('')}</ul></li>`};
$('#menu').innerHTML=MENU.filter(m=>!m.cta&&!m.foot).map(m=>li(m)).join(''); // el Quiz va como botón a la derecha
$('#foot-nav').innerHTML=MENU.map(m=>`<a data-go="${m.go}">${m.t}</a>`).join('');

function go(path){const [v,id]=path.split('#');if(v==='modelo')renderModelo(+id);
 document.querySelectorAll('.view').forEach(s=>s.classList.remove('on'));$('#v-'+v).classList.add('on');
 $('#panel').classList.remove('show');$('#sug').style.display='none';closeModal();closePop();refreshIcons();if(v==='noticias')loadNews();
 const el=id&&document.getElementById(id);
 if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1800)}else window.scrollTo(0,0)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');
 if(a&&a.dataset.go){e.preventDefault();go(a.dataset.go);return}
 const l=e.target.closest('.menu li'),link=e.target.closest('.menu a');
 if(l&&link&&innerWidth<=900&&l.querySelector(':scope>ul')&&link.parentElement===l){e.preventDefault();l.classList.toggle('open')}});
$('#burger').onclick=()=>$('#panel').classList.toggle('show');

/* ===== BUSCADOR ===== */
const INDEX=[...MENU.map(m=>({l:m.t,go:m.go,k:m.t})),
 ...MODELS.map((m,i)=>({l:m.n,go:'modelo#'+i,k:m.n+' '+m.tools,s:'Modelo'})),
 ...TOOLS.map((t,i)=>({l:t[1],go:'herramientas#t-'+i,k:t[1]+' '+t[3],s:'Herramienta'})),
 ...COURSES.map((c,i)=>({l:c[0],go:'herramientas#cu-'+i,k:c[0]+' '+c[1],s:'Curso'})),
 ...GLOSS.map((g,i)=>({l:g[0],go:'glosario#g-'+i,k:g[0]+' '+g[1],s:'Glosario'})),
 ...CASES.map((c,i)=>({l:c.n+' · '+c.p,go:'casos#c-'+i,k:c.n+' '+c.p,s:'Caso'}))];
$('#q').oninput=e=>{const v=norm(e.target.value.trim()),ul=$('#sug');if(!v){ul.style.display='none';return}
 const r=INDEX.filter(x=>norm(x.l).includes(v)||norm(x.k).split(/\s+/).some(w=>w.startsWith(v))).slice(0,8);
 ul.innerHTML=r.length?r.map(x=>`<li data-go="${x.go}">${esc(x.l)} <small>${x.s||'Sección'}</small></li>`).join(''):'<li>Sin resultados</li>';ul.style.display='block'};

/* ===== VIDEO: modal con reproductor + barra + resumen ===== */
const RES=(tem,txt)=>`<p>${txt||''}</p><ul>${tem.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const VBTN=(k,q)=>`<button class="btn red" data-vid="${k}">▶ Ver curso aquí</button><a class="ylink" target="_blank" rel="noopener" href="${ytLink(k,q)}">Ver en YouTube ↗</a>`;
const VDET=(tem,txt)=>`<details><summary>Ver resumen y temario escrito</summary>${RES(tem,txt)}</details>`;
const VMETA={}; // clave -> {t,q,tem,txt}
function openVid(k){const m=VMETA[k];if(!m)return;const id=VIDEOS[k];
 $('#mbody').innerHTML=`<h3>${esc(m.t)}</h3>`+(id?IFR(id,m.t):`<div class="novid"><b>Video por configurar</b><span>Este curso aún no tiene un ID de YouTube verificado. Lee el temario abajo o búscalo en YouTube.</span></div>`)+
  `<div class="vbar"><a class="ylink" target="_blank" rel="noopener" href="${ytLink(k,m.q)}">Ver en YouTube ↗</a></div><details open><summary>Ver resumen y temario escrito</summary>${RES(m.tem,m.txt)}</details>`;
 $('#modal').classList.add('on')}
function closeModal(){$('#modal').classList.remove('on');$('#mbody').innerHTML=''}
$('#mx').onclick=closeModal;$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-vid]');if(b)openVid(b.dataset.vid)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ===== RENDER ===== */
$('#stats').innerHTML=STATS.map((s,i)=>`<button class="pbtn" data-go="${s[2]}"><span class="ib"><i data-lucide="${STATI[i]}"></i></span><h3>${s[0]}</h3><p>${s[1]}</p><span class="go">Ir ahora →</span></button>`).join('');
const VI=['wallet','clock','briefcase','globe'];
$('#ventajas').innerHTML=VENT.map((v,i)=>`<div class="card pillar"><span class="ib"><i data-lucide="${VI[i]}"></i></span><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
$('#route').innerHTML=ROUTE.map(r=>`<div><b>${r[0]}</b>${r[1]}</div>`).join('');

/* ===== FUNDAMENTOS: ¿Qué es? + Guía paso a paso (6 etapas) para jóvenes de 13 a 21 años ===== */
const MENTAL=`<p class="lead"><b>Mentalidad emprendedora.</b> Emprender no es tener una idea genial: es resolver problemas de forma repetida. Quien emprende acepta que se equivocará, trata cada error como un dato y toma decisiones con evidencia, no con miedo. Tres hábitos la definen: <b>curiosidad</b> (aprender lo que necesitas cuando lo necesitas), <b>acción pequeña y diaria</b> (publicar, escribir a un cliente, mejorar un detalle) y <b>resiliencia</b> (los primeros meses casi nunca dan resultados visibles).</p>
<p class="lead"><b>Qué es el emprendimiento digital.</b> Es crear un negocio que opera total o parcialmente en internet: vendes contenido, servicios, productos o software, y tu clientela puede estar en cualquier lugar. Sus costos fijos son bajos, se puede probar rápido y los resultados se miden con datos. Por eso es ideal para estudiantes: el riesgo es bajo y el aprendizaje es enorme, incluso si el primer proyecto no funciona.</p>`;

const STEPS6=[
 {ic:'search',t:'Detectar un problema real',q:'Todo negocio empieza con algo que a alguien le falta o le molesta. Para detectarlo no necesitas inventar nada: solo observar con atención lo que pasa a tu alrededor, en tu escuela, tu casa o tu barrio.',
  ex:'Tus compañeros siempre piden apuntes la noche antes del examen y nadie los tiene ordenados. Ahí hay un problema (apuntes desordenados) y una posible idea (resúmenes claros y bonitos).',
  tips:['Anota cada queja que escuches durante una semana: “no entiendo”, “no encuentro”, “es muy caro”.','Fíjate en las que se repiten: si muchas personas lo viven, hay oportunidad.','Pregunta a 5 personas cercanas cómo lo resuelven hoy y cuánto les molesta.'],
  hoy:'Escribe una lista de 10 problemas que viste esta semana y marca el que más te interese resolver.'},
 {ic:'flask',t:'Crear tu primera versión de prueba',q:'Antes de hacer algo grande, prueba tu idea en pequeño. La primera versión de prueba es lo más sencillo que alguien puede usar o comprar: la haces en pocos días y casi sin gastar. Si a la gente le interesa, entonces sí invierte más tiempo.',
  ex:'En lugar de abrir una tienda en línea completa, publicas una foto de tu producto en Instagram con un formulario gratis de pedidos. Si 3 personas piden, tu idea tiene futuro. Con tus resúmenes de estudio, ofrece una prueba gratis a 5 compañeros.',
  tips:['Hazla con herramientas gratuitas: Canva para diseñar y Google Forms para recibir pedidos.','Ponle una fecha límite de 3 a 7 días para no quedarte en “la voy a mejorar”.','Mide una sola cosa: cuántas personas responden, se apuntan o piden.'],
  hoy:'Crea una publicación o página sencilla y mide cuántas personas responden en 3 días.'},
 {ic:'palette',t:'Identidad de tu proyecto',q:'La identidad es cómo se ve y cómo suena tu proyecto: su nombre, sus colores y su estilo. Cuando todo se ve cuidado y parecido, las personas confían más y te recuerdan mejor, aunque apenas estés empezando.',
  ex:'Un canal de recetas baratas para estudiantes: nombre corto y fácil de escribir (“Cocina de Mochila”), dos colores siempre iguales y portadas con el mismo estilo. Quien lo vea en TikTok lo reconoce en YouTube.',
  tips:['Elige un nombre corto, fácil de decir y de escribir, y comprueba que no lo use otra persona.','Usa 2 o 3 colores y una sola tipografía en todo.','Usa la misma foto de perfil y el mismo estilo de portada en todas tus redes.'],
  hoy:'Escribe 3 posibles nombres, pregunta a 5 personas cuál recuerdan mejor y crea tu logo sencillo en Canva.'},
 {ic:'megaphone',t:'Canales de difusión',q:'No necesitas estar en todas las redes. Elige 1 o 2 donde está tu público y publica con constancia. Es mejor una presencia pequeña pero regular que mucho una semana y nada el resto del mes.',
  ex:'Si ayudas a estudiantes con consejos rápidos, TikTok o Instagram Reels funcionan bien. Si explicas tutoriales largos, YouTube es mejor. Un mismo video corto lo puedes subir a las dos redes.',
  tips:['Observa dónde pasa tiempo tu público y empieza por ahí.','Crea un calendario sencillo: 3 publicaciones por semana durante 90 días.','Reutiliza tu contenido: un video largo se corta en 3 videos pequeños.'],
  hoy:'Elige tus 2 redes y programa tus próximas 6 publicaciones.'},
 {ic:'wallet',t:'Primeros cobros',q:'Cobrar es la mejor prueba de que tu idea vale. Para fijar un precio justo suma lo que te cuesta producirlo (materiales, herramientas y tu tiempo) más lo que quieres ganar, y compáralo con lo que cobran otros. Después, facilita que te paguen.',
  ex:'Cada paquete de resúmenes te cuesta $2 de impresión y una hora de trabajo. Si lo vendes en $6, te quedan $4 de ganancia. Cobras por transferencia o con una plataforma de pagos y guardas el comprobante.',
  tips:['Empieza con un precio de lanzamiento y súbelo cuando tengas reseñas.','Ofrece una forma de pago sencilla (transferencia, PayPal o similar) y guarda tus comprobantes.','Si eres menor de edad, pide ayuda a una persona adulta para abrir cuentas y revisa las reglas de tu país.'],
  hoy:'Escribe tu precio y cómo vas a cobrar, y ofrécelo a 3 personas conocidas.'},
 {ic:'trending',t:'Crecer paso a paso',q:'Tus primeros clientes son tu mejor guía. Pregúntales qué les gustó y qué cambiarían, y usa sus respuestas para mejorar. Cuando algo funciona, repítelo y reinvierte una parte de lo que ganas.',
  ex:'Si varios dicen que tus resúmenes son muy largos, haces versiones de una sola página. Si te recomiendan, pides que te presenten con otros compañeros y así consigues más clientes sin gastar en anuncios.',
  tips:['Envía una encuesta de 3 preguntas: qué les gustó, qué mejorarían y si te recomendarían.','Mide cuántos compran otra vez y cuántos te recomiendan.','Cambia una sola cosa a la vez para saber qué mejoró los resultados.'],
  hoy:'Manda esa encuesta a tus primeros clientes y cambia una cosa esta semana.'}];
$('#mentalidad').innerHTML=MENTAL;
$('#steps').innerHTML=STEPS6.map((s,i)=>`<div class="card step" id="e${i+1}"><div class="nrow"><span class="ib"><i data-lucide="${s.ic}"></i></span><span class="n">0${i+1}</span></div><span class="tag">Etapa ${i+1} de 6</span><h3>${s.t}</h3><p>${s.q}</p>
 <div class="ejbox"><b>Ejemplo cotidiano</b><p>${s.ex}</p></div><ul class="chk">${s.tips.map(x=>`<li>${x}</li>`).join('')}</ul><p class="ej"><b>Hazlo hoy:</b> ${s.hoy}</p></div>`).join('');

/* ===== SIMULADOR: 4 variables -> abre la ficha de 1 modelo ===== */
// Por modelo: [horas mínimas, presupuesto mínimo, nivel, afinidad por área (contenido, diseño, programación, ventas)]
const MS=[[0,0,0,[3,1,0,0]],[0,0,1,[0,2,2,1]],[0,0,0,[2,0,0,3]],[0,0,0,[3,2,0,1]],[1,1,1,[1,2,1,2]],[1,1,0,[0,3,0,2]],[1,1,1,[0,0,3,2]],[1,2,2,[0,1,3,0]],[1,2,1,[0,0,0,3]]];
const AREAS=['crear contenido y redes','diseño y creatividad','programación y tecnología','ventas y comercio'],HT=['menos de 5 h','5 a 10 h','más de 10 h'],BT=['$0 USD','$10 a $50 USD','más de $50 USD'];
$('#s-go').onclick=()=>{const h=+$('#s-h').value,b=+$('#s-b').value,l=+$('#s-l').value,a=+$('#s-a').value;let best=0,bs=-99;
 MS.forEach((m,i)=>{let sc=m[3][a]*3-Math.max(0,m[0]-h)*4-Math.max(0,m[1]-b)*5-Math.max(0,m[2]-l)*3+(m[2]===l?1:0);if(sc>bs){bs=sc;best=i}});
 pendingWhy=`<b>Tu modelo ideal.</b> Encaja con tu interés en ${AREAS[a]}, tus ${HT[h]} semanales y tu presupuesto de ${BT[b]}.`;
 go('modelo#'+best)};

/* ===== GLOSARIO FLOTANTE: términos subrayados con definición y ejemplo ===== */
const TERMS={nicho:{re:'nichos?',t:'Nicho',d:'Grupo pequeño de personas con una necesidad o gusto muy específico.',e:'Ejemplo: en vez de “ropa deportiva”, vender ropa para corredores de montaña.'},
 monetizar:{re:'monetiz(?:ar|ación|a|as|ando)',t:'Monetizar',d:'Convertir tu proyecto o tu audiencia en ingresos.',e:'Ejemplo: un canal de recetas que gana con patrocinios y con su propio libro de cocina.'},
 audiencia:{re:'audiencias?',t:'Audiencia',d:'Personas que te siguen y se interesan por lo que compartes.',e:'Ejemplo: 2,000 seguidores en Instagram que ven tus videos de estudio.'},
 afiliados:{re:'afiliad[oa]s?|afiliación',t:'Afiliados',d:'Sistema en el que ganas una comisión por recomendar productos de otra empresa con tu enlace.',e:'Ejemplo: recomiendas una cámara en tu blog y ganas 5% por cada compra.'},
 escalable:{re:'escalables?|escalabilidad',t:'Escalable',d:'Que puede crecer sin que el trabajo y los costos crezcan al mismo ritmo.',e:'Ejemplo: un curso grabado se vende a 10 o a 1,000 personas con el mismo esfuerzo.'},
 margen:{re:'m[aá]rgenes?',t:'Margen',d:'Lo que te queda de cada venta después de pagar lo que cuesta el producto.',e:'Ejemplo: vendes a $20 algo que cuesta $8; ganas $12, un margen del 60%.'},
 portafolio:{re:'portafolios?',t:'Portafolio',d:'Colección de tus mejores trabajos que muestras a posibles clientes.',e:'Ejemplo: una página con 3 logotipos que diseñaste para negocios de tu barrio.'},
 trafico:{re:'tr[aá]fico',t:'Tráfico',d:'Cantidad de personas que visitan tu página, perfil o tienda.',e:'Ejemplo: 500 visitas al mes a tu tienda en línea.'},
 prototipo:{re:'prototipos?',t:'Prototipo',d:'Primera versión sencilla de tu idea para probarla con personas reales.',e:'Ejemplo: una página en Canva con un botón “Quiero comprar” para medir interés.'},
 comision:{re:'comisi[oó]n|comisiones',t:'Comisión',d:'Parte de una venta que te pagan por haberla conseguido.',e:'Ejemplo: te pagan $3 por cada suscripción que lograste con tu enlace.'},
 dropshipping:{re:'dropshipping',t:'Dropshipping',d:'Vender productos en línea sin guardar inventario: el proveedor los envía directo al cliente.',e:'Ejemplo: vendes una funda de celular y el proveedor la manda a tu cliente.'}};
const TRE=new RegExp('\\b(?:'+Object.values(TERMS).map(t=>t.re).join('|')+')\\b','gi');
const termKey=m=>Object.keys(TERMS).find(k=>new RegExp('^(?:'+TERMS[k].re+')$','i').test(m));
function decorate(root){const skip='a,button,h1,h2,h3,h4,summary,input,textarea,select,.termino-glosario,.tag,.ib,#gloss,#pop,script,style';
 const used=new WeakMap(),w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{const p=n.parentElement;if(!p||p.closest(skip))return;const blk=p.closest('p,li,div')||p;let set=used.get(blk);if(!set)used.set(blk,set=new Set());
  const txt=n.nodeValue;TRE.lastIndex=0;if(!TRE.test(txt))return;TRE.lastIndex=0;
  const frag=document.createDocumentFragment();let last=0,m;
  while((m=TRE.exec(txt))){const k=termKey(m[0]);if(!k||set.has(k))continue;set.add(k);frag.append(txt.slice(last,m.index));
   const s=document.createElement('span');s.className='termino-glosario';s.dataset.term=k;s.tabIndex=0;s.textContent=m[0];frag.append(s);last=m.index+m[0].length}
  if(last){frag.append(txt.slice(last));n.replaceWith(frag)}})}
const pop=document.createElement('div');pop.id='pop';pop.className='pop';document.body.appendChild(pop);
function closePop(){pop.style.display='none'}
function openPop(t){const k=TERMS[t.dataset.term];pop.innerHTML=`<button class="x" aria-label="Cerrar">×</button><b>${k.t}</b><p>${k.d}</p><p class="ej">${k.e}</p><a href="#" class="plink" data-go="glosario">Abrir el glosario completo →</a>`;pop.style.display='block';
 const r=t.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;let top=r.bottom+8;if(top+h>innerHeight&&r.top>h+8)top=r.top-h-8;
 pop.style.top=(top+scrollY)+'px';pop.style.left=(Math.min(Math.max(8,r.left),innerWidth-w-8)+scrollX)+'px'}
document.addEventListener('click',e=>{const t=e.target.closest('.termino-glosario');if(t){e.preventDefault();openPop(t);return}
 if(e.target.closest('#pop .x')||!e.target.closest('#pop'))closePop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop();if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('termino-glosario'))openPop(e.target)});


let letra='';const letras=[...new Set(GLOSS.map(g=>g[0][0].toUpperCase()))].sort();
$('#abc').innerHTML=['Todas',...letras].map(l=>`<button data-l="${l}">${l}</button>`).join('');
function gloss(){const q=norm($('#gq').value);
 $('#gloss').innerHTML=GLOSS.map((g,i)=>[g,i]).filter(([g])=>(!letra||g[0][0].toUpperCase()===letra)&&norm(g[0]+g[1]).includes(q))
  .map(([g,i])=>`<div class="card" id="g-${i}"><span class="ib"><i data-lucide="book-open"></i></span><h3>${g[0]}</h3><p>${g[1]}</p></div>`).join('')||'<p>Sin resultados</p>'}
$('#abc').onclick=e=>{if(e.target.dataset.l){letra=e.target.dataset.l==='Todas'?'':e.target.dataset.l;
 document.querySelectorAll('#abc button').forEach(b=>b.classList.toggle('on',b===e.target));gloss();refreshIcons()}};
$('#gq').oninput=()=>{gloss();refreshIcons()};gloss();

/* ===== MODELOS: banner con imagen, icono y barras de valoración ===== */
const MIMG=['photo-1611162617213-7d7a39e9b1d7','photo-1531297484001-80022131f5a1','photo-1460925895917-afdab827c52f','photo-1516035069371-29a1b244cc32','photo-1488190211105-8b0e65b80b4e','photo-1523381210434-271e8be1f52b','photo-1677442136019-21780ecad995','photo-1517694712202-14dd9538aa97','photo-1556742049-0cfed4f6a45d'];
const MICON=['video','briefcase','share-2','camera','book-open','shirt','bot','code','shopping-cart'];
const MSC=[[1,3,4],[1,3,3],[1,2,3],[1,2,2],[2,3,4],[2,3,3],[2,3,4],[3,5,5],[4,4,4]]; // [inversión, esfuerzo, escalabilidad] de 1 a 5
const pips=(n,c='')=>`<div class="pips ${c}">${[1,2,3,4,5].map(x=>`<i class="${x<=n?'on':''}"></i>`).join('')}</div>`;
const rate=(l,n,c)=>`<div><div class="rate"><span>${l}</span><span>${n}/5</span></div>${pips(n,c)}</div>`;
/* ===== MODELOS: lista resumida + FICHA INDIVIDUAL con estructura homogénea (6 bloques) ===== */
const SHORT=['Contenido','Freelancing','Afiliados','UGC','Infoproductos','Print on Demand','Agencia IA','Micro-SaaS','E-commerce'];
// Herramientas gratuitas reutilizables: clave -> [nombre, enlace oficial, para qué sirve]
const TL={canva:['Canva','https://www.canva.com','Diseña portadas, logos y publicaciones'],capcut:['CapCut','https://www.capcut.com','Edita videos desde el celular o la computadora'],yts:['YouTube Studio','https://studio.youtube.com','Mide qué videos funcionan mejor'],trends:['Google Trends','https://trends.google.com','Descubre qué temas busca la gente'],
 figma:['Figma','https://www.figma.com','Diseña pantallas y gráficos (plan gratuito)'],behance:['Behance','https://www.behance.net','Publica tu portafolio gratis'],upwork:['Upwork','https://www.upwork.com','Encuentra clientes (cobra comisión por trabajo)'],notion:['Notion','https://www.notion.so','Organiza ideas, calendario y plantillas'],
 linktree:['Linktree','https://linktr.ee','Reúne tus enlaces en un solo lugar'],hotmart:['Hotmart','https://hotmart.com','Programas de afiliados en español'],drive:['Google Drive','https://drive.google.com','Guarda y comparte tu portafolio'],pexels:['Pexels','https://www.pexels.com','Fotos y clips gratuitos para tus videos'],
 gumroad:['Gumroad','https://gumroad.com','Vende archivos digitales (comisión por venta)'],forms:['Google Forms','https://www.google.com/forms/about/','Recibe pedidos y opiniones gratis'],printful:['Printful','https://www.printful.com','Imprime y envía tus diseños (pagas solo al vender)'],printify:['Printify','https://printify.com','Alternativa para comparar costos de impresión'],
 chatgpt:['ChatGPT','https://chatgpt.com','Asistente de IA para textos e ideas (plan gratuito)'],claude:['Claude','https://claude.ai','Asistente de IA para escribir y analizar (plan gratuito)'],zapier:['Zapier','https://zapier.com','Automatiza tareas entre apps (plan gratuito limitado)'],make:['Make','https://www.make.com','Conecta apps sin programar (plan gratuito)'],
 vscode:['VS Code','https://code.visualstudio.com','Editor de código gratuito'],github:['GitHub','https://github.com','Guarda tu código y muéstralo como portafolio'],vercel:['Vercel','https://vercel.com','Publica tu web (plan gratuito)'],fcc:['freeCodeCamp','https://www.freecodecamp.org','Aprende a programar gratis'],
 ga:['Google Analytics','https://analytics.google.com','Mide las visitas a tu tienda o página'],shopify:['Shopify','https://www.shopify.com','Crea tu tienda (prueba gratuita limitada)'],stripe:['Stripe','https://stripe.com','Cobros en línea (comisión por venta)']};
// Contenido por modelo: q=¿qué es?, h=habilidades, p=4 pasos, t=tipos [nombre, ejemplo], v=ventajas, c=desventajas, f=herramientas
const MD=[
 {q:'Es compartir de forma constante videos, fotos o textos sobre un tema que te gusta para que otras personas te sigan y confíen en ti. Esa confianza, tu audiencia, se convierte después en ingresos: patrocinios, productos propios o recomendaciones.',
  h:['Constancia al publicar','Contar historias de forma simple','Edición básica de video o imagen'],
  p:['Elige un tema que domines o quieras aprender en público, por ejemplo tips de estudio, videojuegos o cocina barata.','Define tu estilo: nombre, colores y formato (videos cortos, fotos o podcast).','Publica 3 veces por semana durante 90 días y revisa qué contenido funciona mejor.','Cuando tengas seguidores fieles, ofrece algo: un producto, una asesoría o un patrocinio.'],
  t:[['Creador de videos cortos','TikTok, Reels o YouTube Shorts con consejos rápidos.'],['Canal o blog de nicho','Videos largos o artículos sobre un tema específico.'],['Podcast o comunidad','Audios o grupos de WhatsApp o Discord alrededor de una afición.']],
  v:['Puedes empezar hoy con tu celular','Construyes una marca personal que te abre puertas','Los ingresos pueden crecer mucho con el tiempo'],c:['Los resultados tardan meses en llegar','Exige constancia aunque no veas números','Hay mucha competencia y presión por las vistas'],f:['capcut','canva','yts','trends']},
 {q:'Es ofrecer una habilidad que ya tienes, como diseño, edición de video, redacción, traducción o programación, a personas o negocios que pagan por proyecto. Trabajas por tu cuenta: tú decides tu horario y tus clientes.',
  h:['Una habilidad concreta y práctica','Comunicación clara con clientes','Organización de entregas y tiempos'],
  p:['Elige una especialidad concreta, por ejemplo editar videos para creadores.','Prepara 3 trabajos de muestra para tu portafolio; puedes inventarlos.','Ofrece tus servicios en plataformas y a negocios cercanos con un mensaje corto y claro.','Entrega a tiempo, pide una reseña y sube tus precios poco a poco.'],
  t:[['Diseño y edición','Logotipos, portadas y videos para negocios locales.'],['Escritura y traducción','Textos para páginas, publicaciones o subtítulos.'],['Programación y páginas web','Sitios sencillos o ajustes para pequeños negocios.']],
  v:['Puedes ganar tus primeros pesos en semanas','Aprendes con clientes reales','Empiezas con $0 de inversión'],c:['Solo ganas mientras trabajas','Los primeros clientes cuestan','Hay que aprender a poner límites y precios'],f:['canva','figma','behance','upwork']},
 {q:'Recomiendas productos o cursos de otras empresas y ganas una comisión cada vez que alguien compra con tu enlace. No necesitas crear el producto ni encargarte de envíos o soporte.',
  h:['Recomendar con honestidad','Escribir o grabar reseñas útiles','Saber qué busca tu audiencia'],
  p:['Elige un tema, por ejemplo tecnología barata para estudiantes.','Únete a un programa de afiliados de productos que sí usarías.','Crea contenido útil (reseñas, comparativas o listas) con tu enlace.','Avisa siempre que es un enlace de afiliado y revisa qué productos se venden más.'],
  t:[['Reseñas y comparativas','Videos o artículos que comparan dos productos.'],['Listas y guías','“5 apps gratis para estudiar” con enlaces.'],['Cupones y ofertas','Compartes descuentos en una comunidad o canal de mensajes.']],
  v:['No necesitas inventario ni producto propio','Costo inicial de $0','Puede generar ingresos mientras duermes'],c:['Necesitas visitas para ganar','Las comisiones suelen ser pequeñas','Dependes de las reglas de cada programa'],f:['hotmart','notion','canva','linktree']},
 {q:'UGC significa contenido generado por usuarios. Creas videos y fotos con estilo de persona real que las marcas usan en sus anuncios y redes. No necesitas muchos seguidores: vendes tu capacidad de hacer videos naturales y convincentes.',
  h:['Grabar y editar videos cortos','Hablar con naturalidad a la cámara','Seguir las indicaciones de una marca'],
  p:['Graba 3 videos de muestra con productos que tengas en casa.','Arma tu portafolio en una carpeta compartida o una página gratis.','Escribe a marcas pequeñas y busca ofertas para creadores en redes y plataformas.','Entrega el video con un buen gancho inicial, cobra por pieza y pide una reseña.'],
  t:[['Reseña de producto','Muestras y opinas sobre un producto.'],['Tutorial o antes y después','Enseñas cómo se usa en la vida diaria.'],['Video testimonial','Hablas a cámara contando tu experiencia.']],
  v:['No necesitas audiencia propia','Empiezas con tu celular','Cada video se paga por separado'],c:['Dependes de que las marcas te contacten','Hay que mejorar la edición con práctica','Los pagos al inicio suelen ser bajos'],f:['capcut','canva','pexels','drive']},
 {q:'Un infoproducto es conocimiento empaquetado: una guía, unas plantillas o un mini-curso que resuelve un problema concreto. Lo creas una vez y lo puedes vender muchas veces, sin inventario.',
  h:['Explicar de forma simple','Organizar ideas en pasos','Diseño básico para presentarlo bien'],
  p:['Elige un problema muy concreto, por ejemplo “organizar mis horarios de la prepa”.','Crea una primera versión corta: una guía de 10 páginas o una plantilla en Notion.','Pruébala con 5 personas, pide opiniones y mejórala.','Ponle precio, súbela a una plataforma y compártela en tus redes.'],
  t:[['Plantillas','Presupuestos, horarios o planes listos para usar.'],['Guías y ebooks','Manuales cortos paso a paso.'],['Mini-cursos o talleres','Clases grabadas o en vivo sobre un tema.']],
  v:['Lo creas una vez y lo vendes muchas veces','Costo de inicio bajo','Escalable: más ventas sin más trabajo'],c:['Necesitas una forma de promocionarlo','Debe resolver algo real, no solo informar','Requiere actualizarlo con el tiempo'],f:['notion','canva','gumroad','forms']},
 {q:'Print on demand significa “impreso bajo pedido”: vendes ropa o accesorios con tus diseños sin comprar inventario. Una empresa imprime cada pedido solo cuando alguien compra y lo envía por ti.',
  h:['Diseño gráfico básico','Elegir un nicho con identidad','Promoción en redes'],
  p:['Elige un tema para un grupo específico, por ejemplo ciclistas o gamers.','Diseña 5 estampados y crea imágenes de muestra en camisetas o tazas.','Conecta tu tienda con un proveedor de impresión y fija un precio con margen.','Promociona tus diseños en redes y revisa cuáles se venden.'],
  t:[['Camisetas y sudaderas','Diseños para comunidades o aficiones.'],['Tazas y accesorios','Regalos personalizados.'],['Stickers y pósters','Productos pequeños y baratos de enviar.']],
  v:['No guardas inventario','Combinas creatividad y negocio','Puedes probar muchos diseños sin riesgo'],c:['El margen por prenda es pequeño','Los envíos pueden tardar','No controlas la calidad al 100%'],f:['canva','figma','printful','printify']},
 {q:'Ayudas a negocios pequeños (tiendas, cafés, escuelas de baile) a ahorrar tiempo con asistentes de IA y automatizaciones: respuestas a clientes, publicaciones programadas, recordatorios. Vendes horas ahorradas, no código.',
  h:['Curiosidad por la IA','Explicar de forma sencilla a no técnicos','Organización de procesos'],
  p:['Aprende a usar asistentes de IA y una herramienta de automatización.','Detecta una tarea repetitiva en un negocio cercano, como responder las mismas preguntas.','Crea una solución de prueba gratis y mide cuánto tiempo ahorra.','Cobra la configuración y una mensualidad pequeña de mantenimiento.'],
  t:[['Atención al cliente','Respuestas automáticas a preguntas frecuentes.'],['Contenido automatizado','Ideas y publicaciones programadas.'],['Pedidos y citas','Recordatorios y hojas de cálculo conectadas.']],
  v:['Alta demanda y poca competencia local','Empiezas con herramientas gratuitas','Ingresos mensuales recurrentes'],c:['Hay que seguir aprendiendo cada mes','Debes cuidar los datos de los clientes','Algunos negocios desconfían de la IA'],f:['chatgpt','claude','zapier','make']},
 {q:'Un Micro-SaaS es un programa pequeño en internet que resuelve un problema concreto y se cobra por suscripción mensual (SaaS significa “software como servicio”). Por ejemplo, una app que organiza las tareas de un grupo de estudio.',
  h:['Programación básica (JavaScript o Python)','Resolver problemas con lógica','Diseñar pantallas sencillas'],
  p:['Encuentra un problema pequeño de un grupo específico.','Programa una primera versión con una sola función.','Pruébala con 5 usuarios gratis y mejórala.','Publícala, activa cobros mensuales y sigue mejorando.'],
  t:[['Herramientas para un nicho','Una calculadora o planificador especializado.'],['Extensiones y bots','Mejoran apps que ya usan, como el navegador o Discord.'],['Apps de automatización','Ahorran un trabajo repetitivo a un negocio.']],
  v:['Ingresos recurrentes y escalables','Costos bajos de publicación','Aprendes habilidades muy valoradas'],c:['La curva de aprendizaje es alta','Tarda en dar frutos','Debes dar soporte y mantenimiento'],f:['vscode','github','vercel','fcc']},
 {q:'Montas una tienda en línea para vender productos. Con dropshipping un proveedor envía el pedido directo al cliente, así que no guardas inventario. Tú eliges productos, los promocionas y atiendes a los clientes.',
  h:['Elegir productos y proveedores','Publicidad y redes sociales','Atención al cliente'],
  p:['Elige un nicho y de 5 a 10 productos con buenas reseñas.','Crea tu tienda y revisa tiempos de envío y calidad del proveedor.','Promociona con contenido orgánico y, si puedes, pequeños anuncios.','Atiende pedidos y dudas, y revisa tu margen en cada venta.'],
  t:[['Dropshipping','El proveedor envía por ti.'],['Productos propios o hechos a mano','Tú fabricas y envías: velas, pulseras, etc.'],['Reventa local','Compras barato a mayoristas y revendes.']],
  v:['Puedes vender a todo el país o al mundo','No necesitas inventario con dropshipping','Escala con publicidad'],c:['Requiere dinero para anuncios','Los márgenes son ajustados','Los problemas de envío dañan tu reputación'],f:['canva','ga','shopify','stripe']}];
const MX=['Puedes empezar hoy con tu celular y un tema que ya disfrutas. Si eres menor de edad, pide ayuda a una persona adulta para abrir cuentas y cobrar, porque muchas plataformas exigen ser mayor de edad para recibir pagos.',
 'Un buen primer paso es ayudar a alguien conocido, como la tienda de un familiar o un club de tu escuela, y pedirle una reseña. Antes de cobrar, escribe qué incluye cada proyecto, cuánto cuesta y cuántas correcciones puedes hacer.',
 'Empieza recomendando solo productos que ya usas y en los que confías: tu credibilidad vale más que cualquier comisión. Avisa siempre cuando un enlace es de afiliado y revisa que el programa acepte participantes de tu edad y país.',
 'No necesitas equipo profesional: luz de ventana, un celular estable y buen sonido bastan. Practica con 3 videos de productos que tengas en casa antes de contactar marcas y quédate con los que se vean más naturales.',
 'Piensa en algo que tus compañeros te piden seguido, como apuntes, plantillas o tips de estudio, y conviértelo en un archivo claro. Empieza con una versión gratuita pequeña para ganar confianza y después ofrece la versión completa.',
 'Tu mayor reto no es dibujar, sino elegir un tema que a un grupo concreto le guste usar. Crea primero 3 diseños, pregunta a 10 personas cuál prefieren y manda a imprimir solo lo que más guste.',
 'Piensa en negocios que conozcas: la cafetería de tu barrio, una tienda de ropa o el gimnasio. Regálales una pequeña automatización de prueba, mide el tiempo que ahorran y así consigues tu primer caso de éxito.',
 'No necesitas una gran idea: muchas apps útiles resuelven una sola tarea pequeña. Si estás aprendiendo a programar, empieza con una herramienta para ti y tus amigos, y solo cuando funcione piensa en cobrarla.',
 'Antes de gastar en anuncios, vende primero a tu círculo cercano para comprobar que el producto gusta. Revisa con calma cuánto cuesta el envío y cuánto tarda, porque eso decide si tus clientes volverán a comprar.'];
const DED=['3 a 5 h','5 a 10 h','más de 10 h'];let pendingWhy='';
const sect=(n,ic,t,body)=>`<section class="mblock"><h2><span class="ib"><i data-lucide="${ic}"></i></span>${n}. ${t}</h2>${body}</section>`;
function renderModelo(i){i=Math.max(0,Math.min(8,i||0));const m=MODELS[i],d=MD[i],s=MSC[i];
 const why=pendingWhy?`<div class="why"><i data-lucide="sparkles"></i><span>${pendingWhy}</span></div>`:'';pendingWhy='';
 $('#v-modelo').innerHTML=`<div class="mtop"><button class="btn ghost" data-go="modelos">← Volver a todos los modelos</button>
  <div class="mchips">${SHORT.map((x,j)=>`<button class="chip ${j===i?'on':''}" data-go="modelo#${j}">${j+1}. ${x}</button>`).join('')}</div></div>
  <div class="mhero">${IMG(MIMG[i],'',m.n)}<div class="mhero-in"><span class="ibadge"><i data-lucide="${MICON[i]}"></i></span><span class="tag ${m.b===0?'zero':''}">Inversión: ${m.inv}</span><h1>0${i+1} · ${m.n}</h1><p>${m.mon}</p></div></div>${why}
  ${sect(1,'lightbulb','¿Qué es?',`<div class="card que"><p class="lead">${d.q}</p><p class="lead"><b>En la práctica:</b> ${MX[i]}</p></div>`)}
  ${sect(2,'list-checks','Características generales',`<div class="grid"><div class="card"><h3>Inversión inicial</h3><p><b>${m.inv}</b></p><div class="rates" style="grid-template-columns:1fr">${rate('Nivel de inversión',s[0])}</div></div>
   <div class="card"><h3>Tiempo estimado</h3><p>Primer ingreso: <b>${m.tm}</b>.<br>Dedicación sugerida: <b>${DED[MS[i][0]]} por semana</b>.</p><div class="rates" style="grid-template-columns:1fr">${rate('Esfuerzo',s[1],'o')}</div></div>
   <div class="card"><h3>Habilidades clave</h3><ul>${d.h.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`)}
  ${sect(3,'rocket','¿Cómo funciona? En 4 pasos',`<div class="grid">${d.p.map((x,k)=>`<div class="card"><div class="n">0${k+1}</div><p>${x}</p></div>`).join('')}</div>`)}
  ${sect(4,'layers','Tipos o subtipos',`<div class="grid">${d.t.map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`)}
  ${sect(5,'award','Ventajas y desventajas',`<div class="proscons"><div class="card pro"><h3>Ventajas</h3><ul>${d.v.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="card con"><h3>Desventajas</h3><ul>${d.c.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`)}
  ${sect(6,'wrench','Herramientas gratuitas para arrancar hoy',`<div class="grid">${d.f.map(k=>{const t=TL[k];return `<div class="card tcard"><span class="ib"><i data-lucide="wrench"></i></span><div><h3>${t[0]}</h3><p>${t[2]}</p><a class="btn blue" target="_blank" rel="noopener" href="${t[1]}">Abrir sitio oficial ↗</a></div></div>`}).join('')}</div>
   <a class="ylink" target="_blank" rel="noopener" href="${ytSearch(m.q)}">Aprender más en YouTube ↗</a>`)}
  <div class="mnav">${i>0?`<button class="btn ghost" data-go="modelo#${i-1}">← ${SHORT[i-1]}</button>`:'<span></span>'}<button class="btn ghost" data-go="modelos">Todos los modelos</button>${i<8?`<button class="btn blue" data-go="modelo#${i+1}">${SHORT[i+1]} →</button>`:'<span></span>'}</div>`;
 decorate($('#v-modelo'));refreshIcons()}
$('#models').innerHTML=MODELS.map((m,i)=>{const s=MSC[i];
 return `<div class="card" id="m-${i}"><div class="banner">${IMG(MIMG[i],'',m.n)}<span class="ibadge"><i data-lucide="${MICON[i]}"></i></span><span class="num">0${i+1}</span></div>
 <span class="tag ${m.b===0?'zero':''}">Inversión: ${m.inv}</span><h3>${m.n}</h3><p>${m.que}</p>
 <div class="rates">${rate('Inversión',s[0])}${rate('Esfuerzo',s[1],'o')}${rate('Escala',s[2])}</div>
 <button class="btn blue" data-go="modelo#${i}">Ver ficha completa →</button></div>`}).join('');

/* ===== HERRAMIENTAS ===== */
const TICON=['image','pen-tool','clapperboard','git-branch','rocket','monitor','notebook-pen','message-circle','brain','credit-card','shopping-bag','activity'];
const DISENO_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12306b"/><stop offset="1" stop-color="#0B0F19"/></linearGradient></defs><rect width="800" height="450" fill="url(#bg)"/><rect y="372" width="800" height="78" fill="#0f172a"/><rect y="368" width="800" height="6" fill="#1e293b"/><rect x="150" y="48" width="500" height="304" rx="16" fill="#1f2937"/><rect x="164" y="62" width="472" height="276" rx="8" fill="#0B0F19"/><rect x="340" y="352" width="120" height="20" fill="#374151"/><rect x="290" y="366" width="220" height="8" rx="4" fill="#4b5563"/><rect x="164" y="62" width="44" height="276" fill="#111827"/><circle cx="186" cy="90" r="9" fill="#06b6d4"/><rect x="177" y="112" width="18" height="18" rx="3" fill="#2563eb"/><path d="M177 168l9-18 9 18z" fill="#f59e0b"/><circle cx="186" cy="190" r="8" fill="none" stroke="#9ca3af" stroke-width="3"/><rect x="178" y="212" width="16" height="3" fill="#9ca3af"/><rect x="178" y="224" width="16" height="3" fill="#9ca3af"/><rect x="164" y="62" width="472" height="28" fill="#111827" opacity=".0"/><rect x="224" y="78" width="300" height="244" rx="4" fill="#f8fafc"/><circle cx="318" cy="170" r="54" fill="#2563eb"/><rect x="354" y="140" width="130" height="86" rx="12" fill="#f59e0b"/><path d="M250 300l62-76 62 76z" fill="#06b6d4"/><rect x="392" y="248" width="104" height="12" rx="6" fill="#0B0F19" opacity=".75"/><rect x="392" y="270" width="70" height="9" rx="4" fill="#0B0F19" opacity=".4"/><rect x="262" y="116" width="112" height="112" fill="none" stroke="#06b6d4" stroke-width="3" stroke-dasharray="7 5"/><rect x="256" y="110" width="12" height="12" fill="#fff" stroke="#06b6d4" stroke-width="2"/><rect x="368" y="110" width="12" height="12" fill="#fff" stroke="#06b6d4" stroke-width="2"/><rect x="256" y="222" width="12" height="12" fill="#fff" stroke="#06b6d4" stroke-width="2"/><rect x="368" y="222" width="12" height="12" fill="#fff" stroke="#06b6d4" stroke-width="2"/><rect x="536" y="62" width="100" height="276" fill="#111827"/><rect x="546" y="76" width="80" height="20" rx="4" fill="#2563eb"/><rect x="546" y="104" width="80" height="20" rx="4" fill="#1f2937"/><rect x="546" y="132" width="80" height="20" rx="4" fill="#1f2937"/><rect x="546" y="160" width="80" height="20" rx="4" fill="#1f2937"/><circle cx="560" cy="226" r="11" fill="#2563eb"/><circle cx="586" cy="226" r="11" fill="#06b6d4"/><circle cx="612" cy="226" r="11" fill="#f59e0b"/><circle cx="560" cy="256" r="11" fill="#f8fafc"/><circle cx="586" cy="256" r="11" fill="#9ca3af"/><circle cx="612" cy="256" r="11" fill="#0B0F19" stroke="#4b5563" stroke-width="2"/><g transform="rotate(-10 110 330)"><rect x="40" y="296" width="140" height="84" rx="10" fill="#1f2937"/><rect x="52" y="306" width="116" height="64" rx="5" fill="#0f172a"/><path d="M70 350q18-28 36-6t34-24" stroke="#06b6d4" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M150 360l70-30" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><rect x="690" y="322" width="46" height="48" rx="8" fill="#2563eb"/><path d="M736 334q18 0 18 16t-18 16" stroke="#2563eb" stroke-width="6" fill="none"/></svg>');
const TBAN=[(BANNER_DISENO?BANNER_DISENO+'|':'')+DISENO_SVG,'photo-1498050108023-c5249f4df085|photo-1461749280684-dccba630e2f6','photo-1677442136019-21780ecad995|photo-1518770660439-4636190af475']; // diseño | código | IA
$('#tools').innerHTML=TOOLCATS.map((c,ci)=>`<div class="cbanner" id="tc-${ci}">${IMG(TBAN[ci])}<span>${c}</span></div><div class="grid">`+
 TOOLS.map((t,i)=>[t,i]).filter(([t])=>t[0]===ci).map(([t,i])=>`<div class="card tcard" id="t-${i}"><span class="ib"><i data-lucide="${TICON[i]}"></i></span><div><h3>${t[1]}</h3><span class="tag">${t[2]}</span><p>${t[3]}</p><p><b>Gratis:</b> ${t[4]}<br><b>De pago:</b> ${t[5]}</p><a class="btn blue" target="_blank" rel="noopener" href="${t[6]}">Sitio oficial</a></div></div>`).join('')+'</div>').join('');

const CCAT=[['Diseño y Marketing','palette','photo-1561070791-2526d30994b5|photo-1522202176988-66273c2fd55f'],['Programación y Web','code','photo-1498050108023-c5249f4df085|photo-1461749280684-dccba630e2f6'],['IA y Productividad','sparkles','photo-1677442136019-21780ecad995|photo-1518770660439-4636190af475'],['Negocios y Finanzas','briefcase','photo-1554224155-6726b3ff858f|photo-1522202176988-66273c2fd55f']];
/* ===== CURSOS: 3 o más por categoría. Cada tarjeta tiene su imagen, su insignia de plataforma y un color de acento propio ===== */
// Mismo orden que COURSES. Cada curso tiene su imagen; si una no carga, prueba la siguiente (separadas por |)
const CIMGS=['photo-1522202176988-66273c2fd55f','photo-1460925895917-afdab827c52f|photo-1561070791-2526d30994b5|photo-1522202176988-66273c2fd55f','photo-1519389950473-47ba0277781c|photo-1522202176988-66273c2fd55f',DISENO_SVG,
 'photo-1498050108023-c5249f4df085','photo-1461749280684-dccba630e2f6','photo-1517694712202-14dd9538aa97|photo-1498050108023-c5249f4df085',
 'photo-1677442136019-21780ecad995','photo-1485827404703-89b55fcc595e|photo-1518770660439-4636190af475','photo-1518770660439-4636190af475',
 'photo-1554224155-6726b3ff858f','photo-1503676260728-1c00da094a0b|photo-1554224155-6726b3ff858f','photo-1434030216411-0b793f4b4173|photo-1554224155-6726b3ff858f','photo-1556761175-5973dc0f32e7|photo-1554224155-6726b3ff858f'];
const PLAT=['Google','Google','HubSpot','Canva','freeCodeCamp','Microsoft','Harvard','Helsinki','DataCamp','Microsoft','Santander','Khan Academy','Coursera','HubSpot'];
$('#courses').innerHTML=CCAT.map((cat,ci)=>`<h3 class="catitle" id="cg-${ci}"><span class="ib"><i data-lucide="${cat[1]}"></i></span>${cat[0]}</h3><div class="grid wide">`+
 COURSES.map((c,i)=>[c,i]).filter(([c])=>c[6]===ci).map(([c,i],j)=>`<div class="card cc acc${j%3}" id="cu-${i}"><div class="banner">${IMG(CIMGS[i],'',c[0])}<span class="plat">${PLAT[i]}</span><span class="ibadge"><i data-lucide="graduation-cap"></i></span></div>
 <h3>${c[0]}</h3><div class="facts"><div><b>Nivel</b>${c[4]}</div><div><b>Duración aprox.</b>${c[5]}</div></div><p>${c[1]}</p>
 <p><b>Temario:</b></p><ul>${c[3].map(x=>`<li>${x}</li>`).join('')}</ul>
 <a class="btn blue" target="_blank" rel="noopener" href="${c[2]}">Ir al curso oficial ↗</a></div>`).join('')+'</div>').join('');

/* ===== CASOS: portada temática + foto de Wikipedia (o avatar SVG) ===== */
const CIC=['dumbbell','apple','code','cookie','cup','shirt'];
const CCOVER=['photo-1534438327276-14e5300c3a48','photo-1563805042-7684c019e1cb','photo-1555066931-4365d14bab8c','photo-1499636136210-6f4ee915583e','photo-1621263764928-df1444c5e859','photo-1507679799987-c73779587ccf'];
// Avatar ilustrado (se usa solo si no hay foto real): [fondo1, fondo2, piel, cabello, camiseta]
const AVP=[['#0e7490','#1e3a8a','#f1c9a5','#3b2a1e','#f59e0b'],['#1e3a8a','#0e7490','#f3d2b3','#b45309','#2563eb'],['#2563eb','#06b6d4','#f1c9a5','#1f2937','#06b6d4'],['#b45309','#1e3a8a','#c68642','#111827','#f59e0b'],['#06b6d4','#2563eb','#8d5524','#111827','#f59e0b'],['#1e3a8a','#b45309','#8d5524','#111827','#06b6d4']];
const AVSVG=k=>{const p=AVP[k];return `<svg viewBox="0 0 80 80" aria-label="Avatar ilustrado"><defs><linearGradient id="ag${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><circle cx="40" cy="40" r="40" fill="url(#ag${k})"/><path d="M12 80c2-16 14-22 28-22s26 6 28 22z" fill="${p[4]}"/><circle cx="40" cy="36" r="14" fill="${p[2]}"/><path d="M26 35c0-12 8-18 15-18s13 6 13 18c-3-6-8-9-14-9s-11 3-14 9z" fill="${p[3]}"/><circle cx="35" cy="38" r="1.6" fill="#1f2937"/><circle cx="45" cy="38" r="1.6" fill="#1f2937"/><path d="M35 44q5 4 10 0" stroke="#1f2937" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`};
$('#cases').innerHTML=CASES.map((c,i)=>`<div class="card" id="c-${i}"><div class="cover"><span class="cico"><i data-lucide="${CIC[i]}"></i></span><img src="${P(CCOVER[i])}" alt="${esc(c.p)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></div>
 <div class="avwrap" id="av-${i}">${FOTOS_EMPRENDEDORES[c.n]?`<img src="${esc(FOTOS_EMPRENDEDORES[c.n])}" alt="${esc(c.n)}" loading="lazy" onerror="avFallback(${i})">`:AVSVG(i)}</div>
 <h3>${c.n} · ${c.p}</h3>
 <div class="facts"><div><b>Edad al empezar</b>${c.age}</div><div><b>Capital inicial</b>${c.cap}</div><div style="grid-column:1/-1"><b>Facturación / logro</b>${c.fac}</div></div>
 <p class="lesson"><b>Lección clave:</b> ${c.l}</p>
 <button class="btn blue" data-case="${i}">Ver historia y estrategia</button><button class="btn red" data-cvid="${i}"><i data-lucide="play"></i>Ver video / entrevista</button><a class="btn ghost" target="_blank" rel="noopener" href="${c.src}">Fuente ↗</a></div>`).join('');
// Foto real: 1) Wikipedia (imagen principal del artículo) y 2) respaldo en Wikimedia Commons.
// En Commons solo se acepta un archivo cuyo nombre contenga el apellido, para no mostrar a otra persona.
const okHost=u=>/^https:\/\/upload\.wikimedia\.org\//.test(u||'');
async function wikiPhoto(c){
 try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&titles='+encodeURIComponent(c.w)+'&prop=pageimages&format=json&pithumbsize=300&redirects=1&origin=*');
  const pg=Object.values((await r.json()).query.pages)[0],u=pg&&pg.thumbnail&&pg.thumbnail.source;if(okHost(u))return u}catch(_){}
 try{const r=await fetch('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent('filetype:bitmap '+c.n)+'&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url&iiurlwidth=300&format=json&origin=*');
  const last=norm(c.n.split(' ').pop()).replace(/[^a-z]/g,''),pgs=Object.values(((await r.json()).query||{}).pages||{});
  const hit=pgs.find(p=>norm(p.title||'').replace(/[^a-z]/g,'').includes(last)&&p.imageinfo&&okHost(p.imageinfo[0].thumburl));if(hit)return hit.imageinfo[0].thumburl}catch(_){}
 return null}
// Si el archivo local no se encuentra, se muestra el avatar ilustrado en lugar de una imagen rota
function avFallback(i){$('#av-'+i).innerHTML=AVSVG(i)}
function loadPhotos(){CASES.forEach(async(c,i)=>{if(FOTOS_EMPRENDEDORES[c.n])return;const u=await wikiPhoto(c);if(!u)return;const img=new Image();img.alt=c.n;img.title='Foto: Wikimedia Commons';img.referrerPolicy='no-referrer';
 img.onload=()=>{const el=$('#av-'+i);el.textContent='';el.appendChild(img)};img.src=u})}
loadPhotos();
function openCaseVideo(i){const c=CASES[i],id=VIDEOS_CASOS[c.n],yt=id?'https://www.youtube.com/watch?v='+id:ytSearch(c.q+' entrevista');
 $('#mbody').innerHTML=`<h3>${c.n} · ${c.p}</h3>`+(id?`<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(c.n)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`:`<div class="novid"><b>Video por configurar</b><span>Aún no hay un ID de video asignado a ${esc(c.n)} (objeto VIDEOS_CASOS en app.js). Mientras tanto, puedes buscar su entrevista en YouTube.</span></div>`)+
  `<div class="vbar"><a class="btn blue" target="_blank" rel="noopener" href="${yt}">Abrir directamente en YouTube ↗</a></div><p>${c.s}</p>`;$('#modal').classList.add('on');refreshIcons()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cvid]');if(b)openCaseVideo(+b.dataset.cvid)});
function openCase(i){const c=CASES[i];$('#mbody').innerHTML=`<h3>${c.n} · ${c.p}</h3><h4>Historia</h4><p>${c.s}</p><h4>Estrategia clave</h4><p>${c.l}</p><h4>Con cuánto empezó</h4><p>${c.cap}</p><h4>Resultado</h4><p>${c.fac}</p><a class="btn blue" target="_blank" rel="noopener" href="${c.src}">Leer la fuente ↗</a>`;$('#modal').classList.add('on')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b)openCase(+b.dataset.case)});

/* ===== NOTICIAS: RSS automático (rss2json) + local + publicación manual ===== */
// Respaldo local (editable): t=título, c=categoría, f=fecha, s=fuente, r=resumen, u=enlace, img=imagen
const NEWS_LOCAL=[
 {t:'Cómo validar una idea de negocio digital en una semana',c:'Emprendimiento',f:'2026-11-24',s:'Forbes',r:'Entrevistas, landing y preventa: el método más usado para probar una idea sin gastar dinero.',u:'https://www.forbes.com',img:'photo-1531403009284-440f080d1e12'},
 {t:'La IA se vuelve la herramienta básica del joven emprendedor',c:'IA',f:'2026-11-22',s:'Xataka',r:'Asistentes de IA para redactar, programar y automatizar tareas que antes requerían un equipo.',u:'https://www.xataka.com',img:'photo-1677442136019-21780ecad995'},
 {t:'E-commerce: qué tener en cuenta antes de abrir tu tienda',c:'E-commerce',f:'2026-11-19',s:'El Economista',r:'Logística, márgenes y atención al cliente: los puntos clave para vender sin inventario.',u:'https://www.eleconomista.es',img:'photo-1556742049-0cfed4f6a45d'},
 {t:'Startups jóvenes que crecen con equipos pequeños',c:'Startups',f:'2026-11-16',s:'TechCrunch',r:'Cada vez más empresas nacen con una o dos personas gracias a herramientas sin programar y servicios en la nube.',u:'https://techcrunch.com',img:'photo-1556761175-5973dc0f32e7'},
 {t:'Marca personal: por qué publicar con constancia importa más que viralizar',c:'Contenido',f:'2026-11-13',s:'Forbes',r:'La constancia durante meses genera confianza y abre puertas a patrocinios y clientes.',u:'https://www.forbes.com',img:'photo-1611162617213-7d7a39e9b1d7'},
 {t:'Aprender a programar gratis: rutas recomendadas para estudiantes',c:'Educación',f:'2026-11-10',s:'Xataka',r:'Plataformas gratuitas con certificado permiten construir un portafolio sin pagar matrícula.',u:'https://www.xataka.com',img:'photo-1498050108023-c5249f4df085'},
 {t:'Pagos en línea: opciones para cobrar desde cualquier país',c:'Finanzas',f:'2026-11-07',s:'El Economista',r:'Comparativa de pasarelas de pago y comisiones para emprendedores que venden en internet.',u:'https://www.eleconomista.es',img:'photo-1553729459-efe14ef6055d'},
 {t:'El auge del contenido UGC para marcas',c:'Marketing',f:'2026-11-04',s:'Wired',r:'Las marcas contratan creadores independientes para videos auténticos sin necesidad de grandes audiencias.',u:'https://es.wired.com',img:'photo-1516035069371-29a1b244cc32'},
 {t:'Micro-SaaS: software pequeño, ingresos recurrentes',c:'Tecnología',f:'2026-11-01',s:'TechCrunch',r:'Productos de nicho cobrados por suscripción que un solo desarrollador puede mantener.',u:'https://techcrunch.com',img:'photo-1517694712202-14dd9538aa97'}];
const RSS='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://es.wired.com/feed/rss');
const NKEY='innova_news_user';
let adminOn=false;try{adminOn=sessionStorage.getItem('innova_admin')==='1'}catch(_){}
let userNews;try{userNews=JSON.parse(localStorage.getItem(NKEY))||[]}catch(_){userNews=[]}
const saveNews=()=>{try{localStorage.setItem(NKEY,JSON.stringify(userNews))}catch(_){}};
let liveNews=null,newsTried=false,nStatus='Mostrando noticias locales.';
const plain=h=>new DOMParser().parseFromString(h||'','text/html').body.textContent.trim();
const safeUrl=u=>/^https?:\/\//i.test(u)?u:'#';
function nCard(n,ui){return `<div class="card"><div>${IMG(n.img||NEWS_LOCAL[0].img,'ncover',n.t)}</div>
 <div class="nmeta"><span class="tag">${esc(n.c)}</span><span>${esc(n.f)}</span><span>· ${esc(n.s)}</span></div>
 <h3 style="margin-top:8px">${esc(n.t)}</h3><p>${esc(n.r)}</p>
 <a class="btn blue" target="_blank" rel="noopener" href="${esc(safeUrl(n.u))}">Leer más</a>${ui!==undefined?`<button class="btn ghost" data-ndel="${ui}">Eliminar</button>`:''}</div>`}
function renderNews(){const base=liveNews||NEWS_LOCAL;
 $('#news').innerHTML=userNews.map((n,i)=>nCard(n,adminOn?i:undefined)).join('')+base.map(n=>nCard(n)).join('');
 $('#nstatus').textContent=nStatus;refreshIcons()}
async function loadNews(force){if(newsTried&&!force)return;newsTried=true;
 $('#nstatus').textContent='Actualizando titulares…';
 try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),8000);
  const r=await fetch(RSS,{signal:ctl.signal});clearTimeout(to);const d=await r.json();
  if(d.status!=='ok'||!d.items||!d.items.length)throw new Error('sin datos');
  liveNews=d.items.slice(0,9).map((it,i)=>({t:plain(it.title),c:(it.categories&&it.categories[0])||'Tecnología',f:(it.pubDate||'').slice(0,10),s:'Wired',
   r:plain(it.description||it.content).slice(0,180)+'…',u:it.link,
   img:it.thumbnail||(it.enclosure&&it.enclosure.link)||((String(it.content||it.description).match(/<img[^>]+src=["']([^"']+)/)||[])[1])||NEWS_LOCAL[i%NEWS_LOCAL.length].img}));
  nStatus='Titulares en vivo desde Wired (RSS).'}
 catch(_){liveNews=null;nStatus='Sin conexión o feed no disponible: mostrando noticias locales.'}
 renderNews()}
$('#nrefresh').onclick=()=>loadNews(true);
// Modo Editor/Owner: solo con la clave se desbloquea publicar, eliminar y copiar el código de las noticias propias
function applyAdmin(){['nadd','nexport','nlogout'].forEach(id=>$('#'+id).hidden=!adminOn);$('#nlogin').hidden=adminOn;renderNews()}
$('#nlogin').onclick=()=>{$('#pin-err').textContent='';$('#pin').value='';$('#pm').classList.add('on');setTimeout(()=>$('#pin').focus(),50)};
$('#pin-ok').onclick=()=>{if($('#pin').value===ADMIN_PIN){adminOn=true;try{sessionStorage.setItem('innova_admin','1')}catch(_){}$('#pm').classList.remove('on');applyAdmin()}else $('#pin-err').textContent='Clave incorrecta.'};
$('#pin').onkeydown=e=>{if(e.key==='Enter')$('#pin-ok').click()};
$('#px').onclick=()=>$('#pm').classList.remove('on');$('#pm').onclick=e=>{if(e.target.id==='pm')$('#pm').classList.remove('on')};
$('#nlogout').onclick=()=>{adminOn=false;try{sessionStorage.removeItem('innova_admin')}catch(_){}applyAdmin()};
$('#nadd').onclick=()=>{if(!adminOn)return;$('#n-err').textContent='';$('#nm').classList.add('on')};
$('#nexport').onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(userNews,null,1));$('#nstatus').textContent='Código copiado: pégalo dentro de NEWS_LOCAL en app.js para que todos los visitantes vean esas noticias.'}catch(_){$('#nstatus').textContent='No se pudo copiar automáticamente en este navegador.'}};
$('#nx').onclick=()=>$('#nm').classList.remove('on');
$('#nm').onclick=e=>{if(e.target.id==='nm')$('#nm').classList.remove('on')};
$('#n-save').onclick=()=>{if(!adminOn)return;const t=$('#n-t').value.trim(),r=$('#n-r').value.trim(),u=$('#n-u').value.trim(),im=$('#n-i').value.trim();
 if(!t||!r)return $('#n-err').textContent='El título y el resumen son obligatorios.';
 if(u&&!/^https?:\/\//i.test(u))return $('#n-err').textContent='El enlace debe empezar con http:// o https://';
 if(im&&!/^https?:\/\//i.test(im))return $('#n-err').textContent='La imagen debe ser una URL http(s).';
 userNews.unshift({t,c:$('#n-c').value.trim()||'General',f:new Date().toISOString().slice(0,10),s:'Comunidad INNOVA',r,u:u||'#',img:im||NEWS_LOCAL[4].img});
 saveNews();['n-t','n-c','n-i','n-r','n-u'].forEach(id=>$('#'+id).value='');$('#nm').classList.remove('on');renderNews()};
$('#news').onclick=e=>{const i=e.target.dataset.ndel;if(i===undefined||!adminOn)return;userNews.splice(+i,1);saveNews();renderNews()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#nm').classList.remove('on');$('#pm').classList.remove('on')}});
applyAdmin();

/* ===== QUIZ (10 preguntas, 9 modelos) ===== */
let qi=0,score=Array(9).fill(0);
function quiz(){const box=$('#quiz');
 if(qi<QUIZ.length){const [q,o]=QUIZ[qi];
  box.innerHTML=`<div class="bar"><i style="width:${qi/QUIZ.length*100}%"></i></div><small>Pregunta ${qi+1} de ${QUIZ.length}</small><h3>${q}</h3>`+o.map((x,j)=>`<button class="opt" data-o="${j}">${x[0]}</button>`).join('');return}
 const ord=score.map((s,i)=>i).sort((a,b)=>score[b]-score[a]),t=ord[0],pct=Math.round(score[t]/QUIZ.length*100);
 box.innerHTML=`<h3>Tu perfil dominante: ${MODELS[t].n}</h3><div class="bar"><i style="width:${pct}%"></i></div><p>Afinidad: <b>${pct}%</b> · Segunda opción: ${MODELS[ord[1]].n} (${Math.round(score[ord[1]]/QUIZ.length*100)}%)</p>
 <button class="btn red" data-go="modelo#${t}">Ver ficha de este modelo</button><button class="btn ghost" id="qr">Repetir test</button>`}
$('#quiz').addEventListener('click',e=>{const o=e.target.closest('[data-o]');
 if(o){score[QUIZ[qi][1][+o.dataset.o][1]]++;qi++;quiz()}
 if(e.target.id==='qr'){qi=0;score=Array(9).fill(0);quiz()}});quiz();

/* ===== FORO: likes, orden por likes y máximo 50 comentarios destacados ===== */
const KEY='innova_posts',LKEY='innova_likes',MAX_POSTS=50;
let posts;try{posts=JSON.parse(localStorage.getItem(KEY))||SEED}catch(_){posts=SEED}
let liked;try{liked=new Set(JSON.parse(localStorage.getItem(LKEY))||[])}catch(_){liked=new Set()}
posts.forEach(p=>{p.likes=p.likes||0;p.r=p.r||[];p.r.forEach(r=>r.likes=r.likes||0)});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(posts));localStorage.setItem(LKEY,JSON.stringify([...liked]))}catch(_){}};
// Si hay más de 50, elimina el menos relevante: el de menos likes y, si empatan, el más antiguo.
// El comentario recién publicado (keepId) nunca se elimina en el mismo momento.
function trimPosts(keepId){while(posts.length>MAX_POSTS){let k=-1;posts.forEach((p,i)=>{if(p.id===keepId)return;if(k<0||p.likes<posts[k].likes||(p.likes===posts[k].likes&&p.id<posts[k].id))k=i});if(k<0)break;posts.splice(k,1)}}
trimPosts();
const sortedPosts=()=>posts.slice().sort((a,b)=>b.likes-a.likes||b.id-a.id); // más likes arriba; a igualdad, el más reciente
const likeBtn=(key,n)=>`<button class="like ${liked.has(key)?'on':''}" data-like="${key}" aria-pressed="${liked.has(key)}" title="Me gusta"><i data-lucide="thumbs-up"></i><span>${n}</span></button>`;
function renderPosts(){const top=sortedPosts();
 $('#posts').innerHTML=`<p class="pcount">${top.length} de ${MAX_POSTS} comentarios destacados · ordenados por likes</p>`+top.map(p=>`<div class="card post"><div class="post-head"><div><b>${esc(p.n)}</b> <small>${p.d}</small></div>${likeBtn('p:'+p.id,p.likes)}</div><p>${esc(p.t)}</p>
 ${p.r.map((r,k)=>`<div class="reply"><b>${esc(r.n)}</b><p>${esc(r.t)}</p>${likeBtn('r:'+p.id+':'+k,r.likes)}</div>`).join('')}
 <div class="rf"><input class="input" placeholder="Tu nombre" maxlength="40" id="rn-${p.id}" style="max-width:150px"><input class="input" placeholder="Responder…" maxlength="300" id="rt-${p.id}"><button class="btn blue" data-r="${p.id}">Responder</button></div></div>`).join('');refreshIcons()}
$('#p-send').onclick=()=>{const n=$('#p-name').value.trim()||'Anónimo',t=$('#p-text').value.trim();if(!t)return;
 const id=Date.now();posts.push({id,n,t,d:new Date().toISOString().slice(0,10),likes:0,r:[]});trimPosts(id);save();$('#p-text').value='';renderPosts()};
$('#posts').onclick=e=>{const lk=e.target.closest('[data-like]');
 if(lk){const key=lk.dataset.like,[kind,pid,idx]=key.split(':'),p=posts.find(x=>x.id==pid),tgt=p&&(kind==='p'?p:p.r[+idx]);if(!tgt)return;
  if(liked.has(key)){liked.delete(key);tgt.likes=Math.max(0,tgt.likes-1)}else{liked.add(key);tgt.likes++}save();renderPosts();return}
 const id=e.target.dataset.r;if(!id)return;const t=$('#rt-'+id).value.trim();if(!t)return;
 posts.find(p=>p.id==id).r.push({n:$('#rn-'+id).value.trim()||'Anónimo',t,likes:0});save();renderPosts()};
renderPosts();
['#v-inicio','#v-fundamentos','#v-modelos','#v-herramientas','#v-casos'].forEach(q=>decorate($(q)));
go('inicio');
