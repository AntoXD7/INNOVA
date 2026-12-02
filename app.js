/* INNOVA v2 - SPA. Edita solo los arreglos de datos (VIDEOS, MODELS, CASES, NEWS...). */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

/* ===== VIDEOS: clave -> ID de YouTube (11 caracteres). m0-m8 modelos, c0-c5 cursos, k0-k5 casos.
   Solo hay IDs verificados de freeCodeCamp (JavaScript y Python). Completa el resto pegando el ID
   (lo que va después de "v=" en la URL). Si está vacío, se muestra el resumen escrito y un botón de búsqueda. */
const VIDEOS={m6:'rfscVS0vtbw',m7:'PkZNo7MFNFg',c1:'PkZNo7MFNFg',
 m0:'',m1:'',m2:'',m3:'',m4:'',m5:'',m8:'',c0:'',c2:'',c3:'',c4:'',c5:'',k0:'',k1:'',k2:'',k3:'',k4:'',k5:''};
const ytSearch=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const ytLink=(k,q)=>VIDEOS[k]?'https://www.youtube.com/watch?v='+VIDEOS[k]:ytSearch(q);
const IFR=(id,t)=>`<iframe src="https://www.youtube.com/embed/${id}" title="${esc(t)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;

/* ===== MENÚ (multinivel). go = "vista#id" ===== */
const MENU=[
 {t:'Inicio',go:'inicio'},
 {t:'Fundamentos',go:'fundamentos',items:[{t:'¿Qué es emprender digitalmente?',go:'fundamentos#que'},{t:'Guía paso a paso (6 etapas)',go:'fundamentos#pasos'},{t:'Validación de ideas (MVP)',go:'fundamentos#mvp'},{t:'Glosario emprendedor (20 términos)',go:'fundamentos#glosario'}]},
 {t:'Modelos de Negocio',go:'modelos',items:[
  {t:'Contenido y Marca',go:'modelos#m-0',items:[{t:'Creación de Contenido',go:'modelos#m-0'},{t:'Marketing de Afiliados',go:'modelos#m-2'},{t:'UGC / Creador para Marcas',go:'modelos#m-3'}]},
  {t:'Servicios y Agencia',go:'modelos#m-1',items:[{t:'Freelancing Especializado',go:'modelos#m-1'},{t:'Agencia de Automatización con IA',go:'modelos#m-6'}]},
  {t:'Comercio Digital',go:'modelos#m-5',items:[{t:'E-commerce / Dropshipping',go:'modelos#m-8'},{t:'Print on Demand',go:'modelos#m-5'}]},
  {t:'Productos Digitales y Tech',go:'modelos#m-4',items:[{t:'Infoproductos y Cursos',go:'modelos#m-4'},{t:'Micro-SaaS y Apps',go:'modelos#m-7'}]}]},
 {t:'Herramientas y Cursos',go:'herramientas',items:[
  {t:'Diseño y Edición',go:'herramientas#tc-0',items:[{t:'Canva',go:'herramientas#t-0'},{t:'Figma',go:'herramientas#t-1'},{t:'CapCut',go:'herramientas#t-2'}]},
  {t:'Código y Web',go:'herramientas#tc-1',items:[{t:'GitHub',go:'herramientas#t-3'},{t:'Vercel',go:'herramientas#t-4'},{t:'VS Code',go:'herramientas#t-5'}]},
  {t:'Productividad e IA',go:'herramientas#tc-2',items:[{t:'Notion',go:'herramientas#t-6'},{t:'ChatGPT / Claude',go:'herramientas#t-7'},{t:'Stripe',go:'herramientas#t-9'}]},
  {t:'Academia Gratuita',go:'herramientas#cursos',items:[{t:'Cursos Certificados',go:'herramientas#cursos'},{t:'Clases en Video',go:'herramientas#c-1'}]}]},
 {t:'Casos de Éxito',go:'casos',items:[
  {t:'Tecnología y Apps',go:'casos#c-2',items:[{t:"Nick D'Aloisio",go:'casos#c-2'}]},
  {t:'Moda y Marcas',go:'casos#c-0',items:[{t:'Ben Francis',go:'casos#c-0'},{t:'Moziah Bridges',go:'casos#c-5'}]},
  {t:'Alimentos y Bebidas',go:'casos#c-1',items:[{t:'Fraser Doherty',go:'casos#c-1'},{t:'Cory Nieves',go:'casos#c-3'},{t:'Mikaila Ulmer',go:'casos#c-4'}]}]},
 {t:'Comunidad y Noticias',go:'noticias',items:[{t:'Noticias de Startups y Tech',go:'noticias'},{t:'Foro de Experiencias y Consejos',go:'comunidad'}]},
 {t:'Test de Perfil (Quiz)',go:'quiz',cta:1}];

/* ===== CONTENIDO INICIO / FUNDAMENTOS ===== */
const STATS=[['01','«Empieza donde estás, con lo que tienes.»','Un teléfono o una laptop bastan para validar tu primera idea.'],
 ['02','«Valida antes de construir.»','Un MVP en días vale más que un plan perfecto en meses.'],
 ['03','«Tu audiencia es tu activo.»','Contenido constante genera confianza y ventas.'],
 ['04','«Aprende gratis, aplica hoy.»','Google, HubSpot y freeCodeCamp ofrecen certificados sin costo.']];
const VENT=[['Costos mínimos','Puedes empezar con $0 USD usando herramientas gratuitas.'],['Horario flexible','Trabajas entre clases, sin pedir permiso a nadie.'],['Portafolio real','Llegas a tu primer empleo con proyectos y clientes reales.'],['Mercado global','Vendes a cualquier país desde tu cuarto.']];
const ROUTE=[['1. Elige un problema','Algo que tú o tus compañeros vivan.'],['2. Valida','Habla con 10 personas.'],['3. Lanza un MVP','Landing o servicio piloto.'],['4. Consigue 1er cliente','Ofrécelo a tu círculo.'],['5. Mejora y repite','Mide, ajusta y escala.']];
const STEPS=[['Validación de idea','Antes de construir, confirma que el problema existe y que alguien pagaría por resolverlo. Entrevista a 10 personas de tu nicho y pregunta cómo lo resuelven hoy.'],
 ['MVP','Crea la versión mínima: una landing con botón de pre-compra, un prototipo en Figma o un servicio piloto manual. Si no te da pena lanzarlo, ya es tarde.'],
 ['Identidad','Define nombre, logo, paleta y tono de voz. La coherencia visual en todos tus canales genera confianza.'],
 ['Canales','Elige uno o dos canales (Instagram, TikTok, YouTube, SEO o email) donde esté tu cliente y publica de forma constante durante 90 días.'],
 ['Monetización','Fija un precio, un método de cobro (Stripe, PayPal) y una oferta clara. Cobrar pronto es la mejor validación.'],
 ['Escalado','Automatiza lo repetitivo, delega y reinvierte en lo que ya funciona. Escalar antes de validar solo multiplica errores.']];
const MENTAL=`<p class="lead"><b>Mentalidad emprendedora.</b> Emprender no es tener una idea genial: es resolver problemas de forma repetida. Quien emprende acepta que se equivocará, trata cada error como un dato y toma decisiones con evidencia, no con miedo. Tres hábitos la definen: <b>curiosidad</b> (aprender lo que necesitas cuando lo necesitas), <b>acción pequeña y diaria</b> (publicar, escribir a un cliente, mejorar un detalle) y <b>resiliencia</b> (los primeros meses casi nunca dan resultados visibles).</p>
<p class="lead"><b>Qué es el emprendimiento digital.</b> Es crear un negocio que opera total o parcialmente en internet: vendes contenido, servicios, productos o software, y tu clientela puede estar en cualquier lugar. Sus costos fijos son bajos, se puede probar rápido y los resultados se miden con datos. Por eso es ideal para estudiantes: el riesgo es bajo y el aprendizaje es enorme, incluso si el primer proyecto no funciona.</p>`;
const MVPTXT=`<p class="lead">Validar es comprobar con personas reales que tu idea resuelve un problema que importa, <b>antes</b> de gastar dinero. Método de 5 pasos:</p>
<ol class="lead" style="padding-left:20px"><li><b>Define la hipótesis:</b> «Los estudiantes de X necesitan Y y pagarían $Z».</li><li><b>Entrevista a 10 personas</b> del nicho. Pregunta por su última experiencia con el problema, no «¿te gustaría mi idea?».</li><li><b>Haz una landing gratuita</b> (Canva, Notion o GitHub Pages) con tu propuesta y un formulario de lista de espera.</li><li><b>Preventa o piloto manual:</b> ofrece el servicio a 3 personas haciendo todo a mano. Si pagan, hay negocio.</li><li><b>Mide:</b> si al menos 3 de cada 10 interesados avanzan al pago o a la lista, mejora y construye; si no, ajusta la idea.</li></ol>`;

const GLOSS=[['MVP','Producto Mínimo Viable: versión básica para probar la idea con usuarios reales.'],['SaaS','Software como servicio: aplicación en la nube que se paga por suscripción.'],['ROI','Retorno de inversión: (ganancia − inversión) ÷ inversión × 100.'],['Nicho','Segmento específico del mercado con necesidades propias.'],
 ['Funnel','Embudo: recorrido del cliente desde que te conoce hasta que compra.'],['Churn','Porcentaje de clientes que cancelan en un periodo.'],['B2B','Business to Business: vendes a otras empresas.'],['B2C','Business to Consumer: vendes a personas.'],
 ['SEO','Optimización para aparecer en buscadores de forma orgánica.'],['SEM','Marketing en buscadores con anuncios pagados (p. ej. Google Ads).'],['Copywriting','Redacción persuasiva para vender o captar.'],['Landing Page','Página enfocada en una sola acción: registrarse o comprar.'],
 ['LTV','Lifetime Value: ingreso total que deja un cliente durante su relación contigo.'],['CAC','Costo de adquisición de cliente: cuánto gastas para conseguir uno.'],['Bootstrap','Crecer con recursos propios, sin inversionistas.'],['Escalabilidad','Capacidad de crecer ingresos sin crecer costos al mismo ritmo.'],
 ['Monetización','Forma en que tu proyecto genera dinero.'],['Afiliados','Ganas comisión por vender productos de terceros con tu enlace.'],['UGC','Contenido generado por usuarios: videos que creas para marcas, sin ser su influencer.'],['API','Interfaz que permite que dos programas se comuniquen entre sí.']];

/* ===== MODELOS (9) =====  b = presupuesto mínimo USD, h = horas semanales mínimas */
const MODELS=[
 {n:'Creación de Contenido y Marca Personal',inv:'Desde $0 USD',b:0,h:5,tm:'2-4 meses',que:'Publicas de forma constante videos, podcasts o posts sobre un tema que dominas para construir una audiencia que confía en ti. La marca personal se convierte en el activo que luego vende cualquier producto.',mon:'Patrocinios, anuncios, membresías, afiliados y productos propios.',tools:'CapCut, Canva, YouTube Studio, Notion',tem:['Elegir nicho y promesa','Formatos y calendario','Edición básica con CapCut','Cómo monetizar la audiencia'],q:'curso crear contenido marca personal'},
 {n:'Freelancing Especializado',inv:'Desde $0 USD',b:0,h:5,tm:'2-6 semanas',que:'Vendes una habilidad concreta (diseño, edición, programación, redacción, community management) a clientes por proyecto. Especializarte en un nicho te permite cobrar más que un generalista.',mon:'Cobro por proyecto, por hora o retainer mensual.',tools:'Figma, GitHub, Notion, Upwork, Fiverr',tem:['Elegir especialidad','Portafolio con 3 proyectos','Propuestas y precios','Gestión de clientes'],q:'curso freelance desde cero'},
 {n:'Marketing de Afiliados',inv:'Desde $0 USD',b:0,h:5,tm:'1-3 meses',que:'Recomiendas productos de otras empresas a tu audiencia y ganas una comisión por cada venta realizada con tu enlace. No creas producto ni haces soporte.',mon:'Comisión por venta, lead o suscripción recurrente.',tools:'Canva, Notion, programas de afiliados (Amazon, Hotmart)',tem:['Elegir nicho y programa','Contenido que convierte','Enlaces y seguimiento','Transparencia y ética'],q:'curso marketing de afiliados'},
 {n:'UGC: Contenido Generado para Marcas',inv:'Desde $0 USD',b:0,h:5,tm:'2-6 semanas',que:'Creas videos y fotos con estilo de usuario real para que las marcas los usen en sus anuncios y redes. No necesitas audiencia: vendes tu capacidad de crear contenido auténtico.',mon:'Pago por video (de $50 a $300 USD por pieza, según experiencia).',tools:'CapCut, Canva, tu teléfono',tem:['Qué es UGC y quién lo compra','Guiones y ganchos','Portafolio sin clientes','Prospección y tarifas'],q:'curso UGC creador de contenido para marcas'},
 {n:'Infoproductos, Plantillas y Cursos',inv:'Desde $20 - $50 USD',b:20,h:10,tm:'1-3 meses',que:'Empaquetas lo que sabes en ebooks, plantillas de Notion/Canva o mini-cursos que se venden de forma repetida sin inventario. Lo importante es resolver un problema muy específico.',mon:'Venta directa, paquetes, suscripción o lanzamientos.',tools:'Notion, Canva, Stripe, Gumroad',tem:['Elegir un problema específico','Estructurar el contenido','Página de venta','Primeras 10 ventas'],q:'curso crear y vender infoproductos'},
 {n:'Print on Demand / Marca de Ropa sin Inventario',inv:'Desde $30 - $80 USD',b:30,h:10,tm:'1-2 meses',que:'Diseñas estampados y los subes a una plataforma que imprime y envía cada pedido solo cuando alguien compra. Tú pones diseño y marketing, el proveedor la producción.',mon:'Margen entre costo de producción y precio de venta.',tools:'Canva, Figma, Printful, Shopify',tem:['Nicho y estilo','Diseños y mockups','Tienda y proveedor','Marketing en redes'],q:'curso print on demand marca de ropa'},
 {n:'Agencia de Automatización con IA',inv:'Desde $20 - $50 USD',b:20,h:10,tm:'1-2 meses',que:'Ayudas a negocios locales a ahorrar tiempo con chatbots, respuestas automáticas y flujos entre aplicaciones usando IA y herramientas no-code. Vendes horas ahorradas, no código.',mon:'Cobro de implementación más mensualidad de mantenimiento.',tools:'ChatGPT / Claude, Zapier, Make, Python',tem:['Detectar tareas repetitivas','Flujos con no-code','Chatbots con IA','Propuesta y precios'],q:'curso automatización con IA para negocios'},
 {n:'Micro-SaaS y Aplicaciones Web',inv:'Desde $50 - $100 USD',b:50,h:10,tm:'3-6 meses',que:'Programas un software pequeño que resuelve un problema puntual de un nicho y lo cobras por suscripción. Es el modelo con mayor escalabilidad si sabes programar.',mon:'Suscripción mensual recurrente.',tools:'GitHub, Vercel, VS Code, Stripe, Figma',tem:['Encontrar un problema de nicho','MVP con JavaScript','Desplegar en Vercel','Cobrar con Stripe'],q:'curso micro saas desarrollo web'},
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

const COURSES=[['Google Actívate','Fundamentos de marketing digital con certificado de Google.','https://learndigital.withgoogle.com/activate',['Estrategia online','Redes sociales','Analítica web','Comercio electrónico']],
 ['freeCodeCamp (JavaScript)','Programación web gratuita con certificaciones.','https://www.freecodecamp.org',['Variables y funciones','Arreglos y objetos','DOM y eventos','Proyecto final']],
 ['Santander Open Academy','Becas y cursos gratuitos de negocio y tecnología.','https://www.santanderopenacademy.com',['Emprendimiento','Finanzas','Competencias digitales','Idiomas']],
 ['HubSpot Academy','Inbound marketing, ventas y SEO con certificado.','https://academy.hubspot.com',['Inbound marketing','SEO','Email marketing','Ventas']],
 ['Platzi (cursos gratis)','Cursos introductorios en español sobre negocios y tecnología.','https://platzi.com/cursos/gratis/',['Marca personal','Programación básica','Marketing','Diseño']],
 ['Coursera','Cursos universitarios; muchos permiten auditar gratis.','https://www.coursera.org',['Fundamentos de negocios','Marketing digital','Ciencia de datos','Gestión de proyectos']]];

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

const SEED=[{id:1,n:'Valeria M.',t:'Empecé con Canva y un perfil de Instagram; en dos meses conseguí mi primer cliente freelance. ¡Valida antes de invertir!',d:'2026-11-02',r:[{n:'Diego R.',t:'Gracias por compartir, ¿qué nicho elegiste?'}]},
 {id:2,n:'Carlos T.',t:'El quiz me recomendó Micro-SaaS y justo estaba aprendiendo JavaScript. Los cursos gratis de freeCodeCamp me ayudaron mucho.',d:'2026-11-08',r:[]},
 {id:3,n:'Ana L.',t:'Reseña de la página: clara y útil. Me gustaría ver más casos de emprendedoras latinoamericanas.',d:'2026-11-15',r:[]}];

/* ===== ICONOS (Lucide por CDN), IMÁGENES Y FALLBACK ===== */
const refreshIcons=()=>{try{window.lucide&&lucide.createIcons()}catch(_){}};
// Fallback SVG si una imagen no carga (sin red o URL caída)
const FB='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#0a0f1c"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><g fill="none" stroke-width="8" stroke-linecap="round"><circle cx="400" cy="225" r="80" stroke="#2563eb"/><path d="M365 250l28-34 22 22 34-50" stroke="#f97316"/></g></svg>');
const P=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
const IMG=(src,cls='',alt='')=>`<img class="${cls}" src="${esc(/^https?:/.test(src)?src:P(src))}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=FB">`;
// Icono + descripción de cada opción de los menús ("icono|descripción")
const MI={'¿Qué es emprender digitalmente?':'lightbulb|Mentalidad y conceptos base','Guía paso a paso (6 etapas)':'list-checks|De la idea al escalado','Validación de ideas (MVP)':'flask-conical|Prueba sin gastar dinero','Glosario emprendedor (20 términos)':'book-open|Vocabulario clave',
 'Contenido y Marca':'megaphone|Audiencia y marca personal','Creación de Contenido':'video|Videos, podcasts y posts','Marketing de Afiliados':'share-2|Comisiones por recomendar','UGC / Creador para Marcas':'camera|Videos auténticos para marcas',
 'Servicios y Agencia':'briefcase|Vende tu habilidad','Freelancing Especializado':'pen-tool|Proyectos por nicho','Agencia de Automatización con IA':'bot|Ahorra horas con IA',
 'Comercio Digital':'store|Vende productos online','E-commerce / Dropshipping':'shopping-cart|Tienda sin inventario','Print on Demand':'shirt|Marca de ropa sin stock',
 'Productos Digitales y Tech':'layers|Software y conocimiento','Infoproductos y Cursos':'book-open|Ebooks y plantillas','Micro-SaaS y Apps':'code|Software por suscripción',
 'Diseño y Edición':'palette|Crea piezas visuales','Canva':'image|Diseño con plantillas','Figma':'pen-tool|Interfaces colaborativas','CapCut':'clapperboard|Edición de video',
 'Código y Web':'code|Programa y publica','GitHub':'git-branch|Código y portafolio','Vercel':'rocket|Publica tu web gratis','VS Code':'monitor|Editor de código',
 'Productividad e IA':'sparkles|Organiza y automatiza','Notion':'notebook-pen|Notas y proyectos','ChatGPT / Claude':'brain|Asistentes de IA','Stripe':'credit-card|Cobra en línea',
 'Academia Gratuita':'graduation-cap|Aprende con certificado','Cursos Certificados':'award|Google, HubSpot y más','Clases en Video':'play|Cursos completos',
 'Tecnología y Apps':'cpu|Código y producto',"Nick D'Aloisio":'smartphone|Summly a los 15 años','Moda y Marcas':'shirt|Ropa y accesorios','Ben Francis':'dumbbell|Gymshark','Moziah Bridges':'shopping-bag|Mo\'s Bows',
 'Alimentos y Bebidas':'cookie|Negocios de comida','Fraser Doherty':'apple|SuperJam a los 14','Cory Nieves':'cookie|Mr. Cory\'s Cookies','Mikaila Ulmer':'cup-soda|Me & the Bees',
 'Noticias de Startups y Tech':'newspaper|Titulares del sector','Foro de Experiencias y Consejos':'message-square|Comparte y pregunta'};
const STATI=['rocket','flask-conical','users','graduation-cap'],STI=['search','hammer','palette','megaphone','wallet','trending-up'];

/* ===== NAVEGACIÓN ===== */
const li=(m,foot)=>{const [ic,d]=(MI[m.t]||'').split('|');
 const inner=(!foot&&ic)?`<span class="ib"><i data-lucide="${ic}"></i></span><span class="tx"><b>${m.t}</b><small>${d}</small></span>`:m.t;
 const a=`<a href="#" data-go="${m.go||''}">${inner}</a>`;
 if(foot||!m.items)return `<li>${a}</li>`;
 return `<li>${a}<ul>${m.items.map(x=>li(x)).join('')}</ul></li>`};
$('#menu').innerHTML=MENU.filter(m=>!m.cta).map(m=>li(m)).join(''); // el Quiz va como botón a la derecha
$('#foot-nav').innerHTML=MENU.map(m=>`<a data-go="${m.go}">${m.t}</a>`).join('');

function go(path){const [v,id]=path.split('#');
 document.querySelectorAll('.view').forEach(s=>s.classList.remove('on'));$('#v-'+v).classList.add('on');
 $('#panel').classList.remove('show');$('#sug').style.display='none';closeModal();refreshIcons();if(v==='noticias')loadNews();
 const el=id&&document.getElementById(id);
 if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1800)}else window.scrollTo(0,0)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');
 if(a&&a.dataset.go){e.preventDefault();go(a.dataset.go);return}
 const l=e.target.closest('.menu li'),link=e.target.closest('.menu a');
 if(l&&link&&innerWidth<=900&&l.querySelector(':scope>ul')&&link.parentElement===l){e.preventDefault();l.classList.toggle('open')}});
$('#burger').onclick=()=>$('#panel').classList.toggle('show');

/* ===== BUSCADOR ===== */
const INDEX=[...MENU.map(m=>({l:m.t,go:m.go,k:m.t})),
 ...MODELS.map((m,i)=>({l:m.n,go:'modelos#m-'+i,k:m.n+' '+m.tools,s:'Modelo'})),
 ...TOOLS.map((t,i)=>({l:t[1],go:'herramientas#t-'+i,k:t[1]+' '+t[3],s:'Herramienta'})),
 ...COURSES.map((c,i)=>({l:c[0],go:'herramientas#c-'+i,k:c[0]+' '+c[1],s:'Curso'})),
 ...GLOSS.map((g,i)=>({l:g[0],go:'fundamentos#g-'+i,k:g[0]+' '+g[1],s:'Glosario'})),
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
$('#stats').innerHTML=STATS.map((s,i)=>`<div class="card"><div class="nrow"><span class="ib"><i data-lucide="${STATI[i]}"></i></span><span class="n">${s[0]}</span></div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
$('#ventajas').innerHTML=VENT.map((v,i)=>`<div class="card"><div class="n">0${i+1}</div><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
$('#route').innerHTML=ROUTE.map(r=>`<div><b>${r[0]}</b>${r[1]}</div>`).join('');
$('#mentalidad').innerHTML=MENTAL;$('#mvpbox').innerHTML=MVPTXT;
$('#steps').innerHTML=STEPS.map((s,i)=>`<div class="card"><div class="nrow"><span class="ib"><i data-lucide="${STI[i]}"></i></span><span class="n">0${i+1}</span></div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');

function sim(){const h=+$('#sim-h').value,b=+$('#sim-b').value;
 const ok=MODELS.map((m,i)=>[m,i]).filter(([m])=>m.h<=h&&m.b<=b);
 $('#sim-out').innerHTML=ok.map(([m,i])=>`<button data-go="modelos#m-${i}">${m.n}</button>`).join('')||'Ninguno con esos datos'}
$('#sim-h').onchange=$('#sim-b').onchange=sim;sim();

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
$('#models').innerHTML=MODELS.map((m,i)=>{const k='m'+i,s=MSC[i];VMETA[k]={t:m.n,q:m.q,tem:m.tem,txt:m.que};
 return `<div class="card" id="m-${i}"><div class="banner">${IMG(MIMG[i],'',m.n)}<span class="ibadge"><i data-lucide="${MICON[i]}"></i></span><span class="num">0${i+1}</span></div>
 <span class="tag ${m.b===0?'zero':''}">Inversión: ${m.inv}</span><h3>${m.n}</h3><p>${m.que}</p>
 <div class="rates">${rate('Inversión',s[0])}${rate('Esfuerzo',s[1],'o')}${rate('Escala',s[2])}</div>
 <p><b>Monetización:</b> ${m.mon}</p><p><b>Primer ingreso:</b> ${m.tm}</p><p><b>Herramientas:</b> ${m.tools}</p>
 ${VBTN(k,m.q)}${VDET(m.tem,'Temario sugerido del curso:')}</div>`}).join('');

/* ===== HERRAMIENTAS ===== */
const TICON=['image','pen-tool','clapperboard','git-branch','rocket','monitor','notebook-pen','message-circle','brain','credit-card','shopping-bag','activity'];
const TBAN=['photo-1561070791-2526d30994b8','photo-1555066931-4365d14bab8c','photo-1454165804606-c3d57bc86b40'];
$('#tools').innerHTML=TOOLCATS.map((c,ci)=>`<div class="cbanner" id="tc-${ci}">${IMG(TBAN[ci])}<span>${c}</span></div><div class="grid">`+
 TOOLS.map((t,i)=>[t,i]).filter(([t])=>t[0]===ci).map(([t,i])=>`<div class="card tcard" id="t-${i}"><span class="ib"><i data-lucide="${TICON[i]}"></i></span><div><h3>${t[1]}</h3><span class="tag">${t[2]}</span><p>${t[3]}</p><p><b>Gratis:</b> ${t[4]}<br><b>De pago:</b> ${t[5]}</p><a class="btn blue" target="_blank" rel="noopener" href="${t[6]}">Sitio oficial</a></div></div>`).join('')+'</div>').join('');

/* ===== CURSOS: miniatura con botón de play ===== */
const CIMG=['photo-1522202176988-66273c2fd55f','photo-1517694712202-14dd9538aa97','photo-1503676260728-1c00da094a0b','photo-1556761175-5973dc0f32e7','photo-1519389950473-47ba0277781c','photo-1434030216411-0b793f4b4173'];
$('#courses').innerHTML=COURSES.map((c,i)=>{const k='c'+i,q='curso '+c[0];VMETA[k]={t:c[0],q,tem:c[3],txt:c[1]};
 return `<div class="card" id="c-${i}"><div class="banner">${IMG(CIMG[i],'',c[0])}<span class="play"><i data-lucide="play"></i></span><span class="num">0${i+1}</span></div><h3>${c[0]}</h3><p>${c[1]}</p><a class="btn blue" target="_blank" rel="noopener" href="${c[2]}">Sitio oficial</a>${VBTN(k,q)}${VDET(c[3],'Temario:')}</div>`}).join('');

/* ===== CASOS: foto real desde Wikipedia/Wikimedia Commons (fallback: iniciales) ===== */
function loadPhotos(){document.querySelectorAll('.pphoto[data-wiki]').forEach(async el=>{
 try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(el.dataset.wiki));
  if(!r.ok)throw new Error('sin página');const d=await r.json();const u=d.thumbnail&&d.thumbnail.source;
  if(!u||!/^https:\/\/upload\.wikimedia\.org\//.test(u))throw new Error('sin foto');
  const img=new Image();img.alt=el.dataset.alt;img.referrerPolicy='no-referrer';
  img.onerror=()=>{if(img.src!==u)img.src=u};
  img.onload=()=>{el.textContent='';el.appendChild(img);el.insertAdjacentHTML('beforeend',`<a class="credit" target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(el.dataset.wiki)}">Foto: Wikimedia Commons</a>`)};
  img.src=u.replace(/\/\d+px-/,'/640px-')}catch(_){/* se queda el avatar con iniciales */}})}
$('#cases').innerHTML=CASES.map((c,i)=>{const k='k'+i;VMETA[k]={t:c.n+' · '+c.p,q:c.q,tem:[c.l],txt:c.s};
 return `<div class="card" id="c-${i}"><div class="pphoto" data-wiki="${esc(c.w)}" data-alt="${esc(c.n)}"><span class="pini">${c.ii}</span></div>
 <div class="n">0${i+1}</div><h3>${c.n} · ${c.p}</h3>
 <div class="facts"><div><b>Edad al empezar</b>${c.age}</div><div><b>Capital inicial</b>${c.cap}</div><div style="grid-column:1/-1"><b>Facturación / logro</b>${c.fac}</div></div>
 <p>${c.s}</p><p class="lesson"><b>Lección clave:</b> ${c.l}</p>
 <a class="btn blue" target="_blank" rel="noopener" href="${c.src}">Leer su historia ↗</a>${VBTN(k,c.q)}</div>`}).join('');
loadPhotos();

/* ===== NOTICIAS: RSS automático (rss2json) + local + publicación manual ===== */
// Respaldo local (editable): t=título, c=categoría, f=fecha, s=fuente, r=resumen, u=enlace, img=imagen
const NEWS_LOCAL=[
 {t:'Cómo validar una idea de negocio digital en una semana',c:'Emprendimiento',f:'2026-11-24',s:'Forbes',r:'Entrevistas, landing y preventa: el método más usado para probar una idea sin gastar dinero.',u:'https://www.forbes.com',img:'photo-1531403009284-440f080d1e12'},
 {t:'La IA se vuelve la herramienta básica del joven emprendedor',c:'IA',f:'2026-11-22',s:'Xataka',r:'Asistentes de IA para redactar, programar y automatizar tareas que antes requerían un equipo.',u:'https://www.xataka.com',img:'photo-1677442136019-21780ecad995'},
 {t:'E-commerce: qué tener en cuenta antes de abrir tu tienda',c:'E-commerce',f:'2026-11-19',s:'El Economista',r:'Logística, márgenes y atención al cliente: los puntos clave para vender sin inventario.',u:'https://www.eleconomista.es',img:'photo-1556742049-0cfed4f6a45d'},
 {t:'Startups jóvenes que crecen con equipos pequeños',c:'Startups',f:'2026-11-16',s:'TechCrunch',r:'Cada vez más empresas nacen con una o dos personas gracias a herramientas no-code y servicios en la nube.',u:'https://techcrunch.com',img:'photo-1556761175-5973dc0f32e7'},
 {t:'Marca personal: por qué publicar con constancia importa más que viralizar',c:'Contenido',f:'2026-11-13',s:'Forbes',r:'La constancia durante meses genera confianza y abre puertas a patrocinios y clientes.',u:'https://www.forbes.com',img:'photo-1611162617213-7d7a39e9b1d7'},
 {t:'Aprender a programar gratis: rutas recomendadas para estudiantes',c:'Educación',f:'2026-11-10',s:'Xataka',r:'Plataformas gratuitas con certificado permiten construir un portafolio sin pagar matrícula.',u:'https://www.xataka.com',img:'photo-1498050108023-c5249f4df085'},
 {t:'Pagos en línea: opciones para cobrar desde cualquier país',c:'Finanzas',f:'2026-11-07',s:'El Economista',r:'Comparativa de pasarelas de pago y comisiones para emprendedores que venden en internet.',u:'https://www.eleconomista.es',img:'photo-1553729459-efe14ef6055d'},
 {t:'El auge del contenido UGC para marcas',c:'Marketing',f:'2026-11-04',s:'Wired',r:'Las marcas contratan creadores independientes para videos auténticos sin necesidad de grandes audiencias.',u:'https://es.wired.com',img:'photo-1516035069371-29a1b244cc32'},
 {t:'Micro-SaaS: software pequeño, ingresos recurrentes',c:'Tecnología',f:'2026-11-01',s:'TechCrunch',r:'Productos de nicho cobrados por suscripción que un solo desarrollador puede mantener.',u:'https://techcrunch.com',img:'photo-1517694712202-14dd9538aa97'}];
const RSS='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://es.wired.com/feed/rss');
const NKEY='innova_news_user';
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
 $('#news').innerHTML=userNews.map((n,i)=>nCard(n,i)).join('')+base.map(n=>nCard(n)).join('');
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
$('#nadd').onclick=()=>{$('#n-err').textContent='';$('#nm').classList.add('on')};
$('#nx').onclick=()=>$('#nm').classList.remove('on');
$('#nm').onclick=e=>{if(e.target.id==='nm')$('#nm').classList.remove('on')};
$('#n-save').onclick=()=>{const t=$('#n-t').value.trim(),r=$('#n-r').value.trim(),u=$('#n-u').value.trim(),im=$('#n-i').value.trim();
 if(!t||!r)return $('#n-err').textContent='El título y el resumen son obligatorios.';
 if(u&&!/^https?:\/\//i.test(u))return $('#n-err').textContent='El enlace debe empezar con http:// o https://';
 if(im&&!/^https?:\/\//i.test(im))return $('#n-err').textContent='La imagen debe ser una URL http(s).';
 userNews.unshift({t,c:$('#n-c').value.trim()||'General',f:new Date().toISOString().slice(0,10),s:'Comunidad INNOVA',r,u:u||'#',img:im||NEWS_LOCAL[4].img});
 saveNews();['n-t','n-c','n-i','n-r','n-u'].forEach(id=>$('#'+id).value='');$('#nm').classList.remove('on');renderNews()};
$('#news').onclick=e=>{const i=e.target.dataset.ndel;if(i===undefined)return;userNews.splice(+i,1);saveNews();renderNews()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#nm').classList.remove('on')});
renderNews();

/* ===== QUIZ (10 preguntas, 9 modelos) ===== */
let qi=0,score=Array(9).fill(0);
function quiz(){const box=$('#quiz');
 if(qi<QUIZ.length){const [q,o]=QUIZ[qi];
  box.innerHTML=`<div class="bar"><i style="width:${qi/QUIZ.length*100}%"></i></div><small>Pregunta ${qi+1} de ${QUIZ.length}</small><h3>${q}</h3>`+o.map((x,j)=>`<button class="opt" data-o="${j}">${x[0]}</button>`).join('');return}
 const ord=score.map((s,i)=>i).sort((a,b)=>score[b]-score[a]),t=ord[0],pct=Math.round(score[t]/QUIZ.length*100);
 box.innerHTML=`<h3>Tu perfil dominante: ${MODELS[t].n}</h3><div class="bar"><i style="width:${pct}%"></i></div><p>Afinidad: <b>${pct}%</b> · Segunda opción: ${MODELS[ord[1]].n} (${Math.round(score[ord[1]]/QUIZ.length*100)}%)</p>
 <button class="btn red" data-go="modelos#m-${t}">Ver ficha de este modelo</button><button class="btn ghost" id="qr">Repetir test</button>`}
$('#quiz').addEventListener('click',e=>{const o=e.target.closest('[data-o]');
 if(o){score[QUIZ[qi][1][+o.dataset.o][1]]++;qi++;quiz()}
 if(e.target.id==='qr'){qi=0;score=Array(9).fill(0);quiz()}});quiz();

/* ===== FORO (localStorage) ===== */
const KEY='innova_posts';let posts;try{posts=JSON.parse(localStorage.getItem(KEY))||SEED}catch(_){posts=SEED}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(posts))}catch(_){}};
function renderPosts(){$('#posts').innerHTML=posts.slice().reverse().map(p=>`<div class="card post"><b>${esc(p.n)}</b> <small>${p.d}</small><p>${esc(p.t)}</p>
 ${p.r.map(r=>`<div class="reply"><b>${esc(r.n)}</b><p>${esc(r.t)}</p></div>`).join('')}
 <div class="rf"><input class="input" placeholder="Tu nombre" maxlength="40" id="rn-${p.id}" style="max-width:150px"><input class="input" placeholder="Responder…" maxlength="300" id="rt-${p.id}"><button class="btn blue" data-r="${p.id}">Responder</button></div></div>`).join('')}
$('#p-send').onclick=()=>{const n=$('#p-name').value.trim()||'Anónimo',t=$('#p-text').value.trim();if(!t)return;
 posts.push({id:Date.now(),n,t,d:new Date().toISOString().slice(0,10),r:[]});save();$('#p-text').value='';renderPosts()};
$('#posts').onclick=e=>{const id=e.target.dataset.r;if(!id)return;const t=$('#rt-'+id).value.trim();if(!t)return;
 posts.find(p=>p.id==id).r.push({n:$('#rn-'+id).value.trim()||'Anónimo',t});save();renderPosts()};
renderPosts();go('inicio');
