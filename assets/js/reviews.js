/* =========================================================
   RESEÑAS DE GOOGLE
   ---------------------------------------------------------
   Lista CURADA de reseñas reales, copiadas textualmente del
   perfil de Google del estudio (actualizada el 29/12/2026).
   La API de Google Places devuelve como máximo 5 reseñas y las
   elige Google; por eso el carrusel combina esas con esta lista.

   ⚠️ Reglas:
   - Todas las reseñas de aquí abajo son REALES y están copiadas
     tal cual del perfil. No agregues testimonios inventados.
   - Solo se incluyen reseñas de 5 estrellas. main.js además
     descarta cualquier reseña de menos de 5 que traiga la API.
   - main.js muestra primero las que hablan de recuperación de
     cuentas y rota el resto al azar.

   Sobre las fechas: se omiten a propósito. Google las muestra
   en relativo ("hace 2 días") y, congeladas en un archivo,
   envejecen mal. Las tarjetas quedan como "Reseña de Google".
   ========================================================= */

/* Reseñas a NO mostrar en el carrusel (se filtran por nombre,
   vengan de esta lista o de la API). La reseña sigue en el perfil. */
window.GMJ_REVIEWS_EXCLUIR = [
  'Lucas Gomez Mele', // comparte apellido con un socio: mejor no destacarla
];

/* Enlace al perfil real de Google (cada tarjeta lleva aquí) */
window.GMJ_REVIEWS_URL =
  'https://www.google.com/maps/place/GMJ+Abogados+-+REGISTRO+DE+MARCAS/@-38.45155,-63.5989957,4z/data=!3m1!4b1!4m6!3m5!1s0x8ae2a82eff339bd7:0xd806241bc212b4cb!8m2!3d-38.45155!4d-63.5989957!16s%2Fg%2F11xvdwn103?entry=ttu';

/* Resumen real del perfil (promedio y total en Google al 29/12/2026).
   Se usa si la API no responde. Actualizar cuando cambie. */
window.GMJ_REVIEWS_META = { rating: 4.9, total: 99 };

/* 90 reseñas de 5 estrellas con texto */
window.GMJ_REVIEWS = [
  {
    name: "Bungee Uy",
    rating: 5,
    text: "Excelente equipo de profesionales, tanto por su capacidad profesional como por su calidad humana, compromiso y dedicación.\n\nGracias a GMJ Abogados logramos recuperar la cuenta de Instagram de Bungee UY, una herramienta fundamental para nuestra empresa. Sin su intervención y acompañamiento, no lo hubiéramos logrado.\n\nEstamos enormemente agradecidos por haberse involucrado en nuestro caso, por la atención recibida y por el compromiso demostrado durante todo el proceso.\n\nSin dudas, profesionales de confianza que recomendamos al 100%. ¡Muchas gracias a todo el equipo!",
  },
  {
    name: "greta jimena Juve",
    rating: 5,
    text: "Hola! Con todo el gusto doy fe y testimonio que el trabajo que hace GMJ Abogados es profesional, serio y honesto, el día de hoy gracias a ellos pude recuperar la cuenta de IG de mi hija que estaba inhabilitada, no se dejen engañanar de estafadores o hakeadores, si buscan realmente resolver el problema, acerquense a GMJ, son unicos y su trabajo es intachable, siempre honestos y objetivos los recomiendo ampliamente si quieren realmente recuperar sus cuentas!",
  },
  {
    name: "Santino Polidoro",
    rating: 5,
    text: "Muy recomendado para recuperar cuentas del lado legal, tanto baneos en cadena como cuentas profesionales, muy atentos y muy profesionales. Me recuperaron cuentas que di por perdidas durante unos meses, fue un largo proceso legal pero me ayudaron con todo con mucha transparencia y compromiso",
  },
  {
    name: "Itandehui Reyes Vazquez",
    rating: 5,
    text: "Me ayudaron a recuperar mi cuenta luego de estar 3 meses de estar inhabilitada. Ivo muy profesional y siempre atento. Recomendable 100%",
  },
  {
    name: "Alejandro Rosineki",
    rating: 5,
    text: "Todo espectacular, muy buen seguimiento y atención… obviamente esta de más decir que SI me recuperaron varias cuentas que Meta me había bajado.. Muy conforme y recomendable GMJ ABOGADOS 💪…",
  },
  {
    name: "Mariana Aure",
    rating: 5,
    text: "Responsables, confiables y sumamente atentos con el cliente! Logré recuperar mi cuenta después de 6 meses ! Ellos lo consiguieron con su profesionalidad",
  },
  {
    name: "gonzalo morales",
    rating: 5,
    text: "La experiencia al principio me dio miedo porque hay MILES DE ESTAFAS en Instagram y TikTok, el proceso fue simple pero tedioso ya que uno siempre está esperando la respuesta de META, la verdad creo que sino hubiera sido porque fui por la vía legal, META NUNCA me hubiera hecho caso. Agradezco a IWO por siempre tranquilizarme cuando me daba ansiedad porque mi cuenta que parece inrecuperable, gracias GMJ y a su equipo.",
  },
  {
    name: "Rodrigo Javier Parola",
    rating: 5,
    text: "Son unos genios!! Cuando ya daba por perdida mi cuenta con más de 30 mil seguidores y clientes. Tuve la suerte de conocerlos por recomendación y me lograron recuperar la cuenta.\nExcelente servicio 🫡…",
  },
  {
    name: "Lucas Sosa",
    rating: 5,
    text: "Excelente experiencia. Nos acompañaron con profesionalismo, compromiso y mucha dedicación en la recuperación de nuestra cuenta de Instagram, que había sido cerrada inesperadamente y sin justificación, con una comunidad de 25.000 seguidores. Estamos muy agradecidos por su gestión y por los resultados. ¡Súper recomendables!",
  },
  {
    name: "Jolu",
    rating: 5,
    text: "Súper recomendables. Sufrí un hackeo de un facebook personal y perdí acceso a las cuentas de Instagram profesionales asociadas. Meta no me daba ninguna solución. Siendo un negocio online, es importantísimo llegar a nuestro público por medio de estas redes sociales, por eso decidí avanzar por la vía legal.\nIvo y Manuel me acompañaron explicando todo el proceso, ¡y finalmente las recuperamos! ¡Muchas gracias!",
  },
  {
    name: "Jose Luis Orozco",
    rating: 5,
    text: "¡Excelente experiencia con GMJ Abogados!\n\nDesde México contraté sus servicios para recuperar mi cuenta de Instagram, que había sido inhabilitada permanentemente, incluso después de haber agotado las opciones de apelación.\n\nAl principio tenía mis dudas y desconfiaba, porque en TikTok y otras redes sociales hay muchas personas que prometen recuperar cuentas y realmente no sabes en quién confiar. Finalmente, decidí apostar por la vía legal con GMJ Abogados y fue la mejor decisión que pude tomar.\n\nDespués de 50 días desde la inhabilitación, logré recuperar mi cuenta, la cual había creado hace muchos años y era muy importante para mí. ¡Valió la pena cada centavo!\n\nAgradezco especialmente a Ivo y a todo su equipo por su profesionalismo, transparencia, atención y acompañamiento durante el proceso.\n\nSi están pasando por una situación similar y tienen dudas sobre contratar sus servicios, los entiendo perfectamente, porque yo también las tuve. Hoy, desde mi propia experiencia, puedo recomendarlos con total confianza.\n\n¡Muchas gracias por todo y un fuerte abrazo desde México!",
  },
  {
    name: "Jesus Fava",
    rating: 5,
    text: "Muy buen servicio. Me inhabilitaron mi cuenta de forma permanente, por un hackeo que sufrí en Facebook/instagram. Con el servicio de GMJ pude recuperarla! Excelente trato y acompañamiento!",
  },
  {
    name: "Erika Martínez",
    rating: 5,
    text: "Muchísimas gracias !!! 🙏🏻🙏🏻 me ayudaron a recuperar mis cuentas de Facebook fue un proceso un poco extenso pero valió la pena la espera y el gasto !! De otra manera no hubiera podido recuperar estoy muy agradecida por su guía y apoyo…",
  },
  {
    name: "Raschiani Perfumería",
    rating: 5,
    text: "Recuperamos cuenta con 47 mil seguidores ! Parecía imposible y nos acompañaron con una gestión impecable y admirable , son extremadamente humanos e impecables para accionar , les voy a agradecer toda mi vida! Gracias 🙏…",
  },
  {
    name: "Ezequiel Del Valle",
    rating: 5,
    text: "Super recomendables, me van recuperando 7 cuentas de instagram que usaba para trabajar que ya daba por perdidas, todas ellas con más de 400k y una de casi un millón de seguidores.\nExcelente servicio",
  },
  {
    name: "priscila aguirres",
    rating: 5,
    text: "Excelente atención y profesionalismo. Lograron recuperar nuestras cuentas de trabajo y nos acompañaron durante todo el proceso con mucha claridad y compromiso. Los recomiendo totalmente a cualquier persona o empresa que tenga problemas con cuentas suspendidas o bloqueadas. Muchas gracias 🙌…",
  },
  {
    name: "Matías Panusopulos",
    rating: 5,
    text: "Excelente los chicos!! Recuperé mi cuenta de instagram  de 400.000 seguidores que hacía meses que estaba sin poder usarla. 100% recomendados",
  },
  {
    name: "Fernando Daniel Benitez",
    rating: 5,
    text: "Dejo esta reseña soy el dueño de Arabia Perfum fui perjudicado con el bloqueo de nuestra red social IVO nos representó ante meta y la empresa denunciante , luego de varias audiencias logramos recuperar nuestra cuenta !!\nGRACIAS POR PONERSE LA CAMISETA DE MI EMPRESA es difícil valorarlo en el proceso porque todo es enojo pero reconozco que por su labor cambiamos el enojo por alegría FELICITACIONES",
  },
  {
    name: "Lucila Nazarena Carbone",
    rating: 5,
    text: "¡Excelente atención y profesionalismo! ⭐⭐⭐⭐⭐\n\nQuiero destacar y agradecer la excelente atención que recibí. Si bien no fui cliente del estudio, me comuniqué para realizar una consulta y desde el primer momento tuvieron una predisposición increíble.\n\nSe tomaron el tiempo necesario para escuchar mi situación, explicarme cada detalle y orientarme paso a paso sobre cómo debía proceder. Todo con muchísima paciencia, claridad y amabilidad.\n\nLo que más valoro es que, sin cobrarme absolutamente nada por la consulta, me brindaron su tiempo y sus conocimientos con una dedicación que realmente se agradece.\n\nMe quedé súper conforme y agradecida por el trato recibido. Da gusto encontrar profesionales tan comprometidos y dispuestos a ayudar, incluso sin tener una relación comercial de por medio.\n\n¡Los recomiendo totalmente y les agradezco de corazón por su atención!",
  },
  {
    name: "Juan Garrone",
    rating: 5,
    text: "Buena disposición, buen asesoramiento, transparencia y resultados efectivos. gracias al estudio juridico por llevar mi caso y tener mi cuenta personal devuelta! en un nicho lleno de chantas, ellos van al grano y te acompañan durante todo el proceso. agradecimiento especial a Ivo, con quien fue el que hablé todo el tiempo, y al resto de profesionales incluidos.",
  },
  {
    name: "Imanol Echazarreta",
    rating: 5,
    text: "Despues de haber perdido mis dos cuentas asociadas a meta de mas de 10 ( mi cuenta de IG ) y casi 20 años ( mi cuenta de FB ) llena de recuerdos, encontre a este estudio de abogados que me ayudo, con gran celeridad, de manera agil y muy buena disposición, a conseguir las cuentas nuevamente en tiempo record. Estoy super agradecido con ellos y los full recomiendo!",
  },
  {
    name: "Los Reyes del Cuarteto",
    rating: 5,
    text: "Excelente Ivo y sus muchachos/as, recuperamos nuestro IG bastante rápido. 👏🏼👏🏼…",
  },
  {
    name: "Wonder Studio",
    rating: 5,
    text: "Super recomendados! Fue larga la espera pero valió la pena. Estuvimos 3 meses con diferentes audiencias y luego de un día para el otro se volvió a abrir mi cuenta de Facebook!\nSiempre respondieron mis consultas y estuvieron al tanto de todo. Muchas gracias",
  },
  {
    name: "Evelyn Schuler",
    rating: 5,
    text: "Super recomendables. Muy responsables y atentos durante todo el proceso. Gracias a su trabajo pude recuperar la página de Instagram de mi emprendimiento, algo que parecía muy difícil de resolver. Siempre estuvieron disponibles para responder mis dudas y acompañarme en cada paso. Los recomiendo totalmente!",
  },
  {
    name: "Fiorella Broglia",
    rating: 5,
    text: "Excelente servicio y profesionalismo absoluto. Acudí a ellos tras el cierre injustificado de mis cuentas personales de Facebook e Instagram. Una situación muy angustiante porque daba por perdidos recuerdos de mucho valor personal.\nIvo y su equipo resolvió el caso con rapidez y eficacia. Me devolvieron las cuentas en tiempo récordddd.\nQuiero destacar su transparencia, calidez humana y constante comunicación en cada etapa del proceso.\n\nMuchas, muchas, muchas gracias chicos! ♥️",
  },
  {
    name: "Facundo Ahumada",
    rating: 5,
    text: "Gran trabajo de todo el equipo!, Ivo me anticipó todo lo que podría pasar, y era algo incrédulo, pero logré recuperar todas mis cuentas de Facebook e Instagram!. Gracias!!!!",
  },
  {
    name: "Pablo Nardulli",
    rating: 5,
    text: "Excelente atención, hoy un año después de iniciado el trámite, tenemos nuestra marca registrada, gracias Ivo y a su equipo por darnos la tranquilidad de tener nuestro nombre registrado.",
  },
  {
    name: "Apolo38",
    rating: 5,
    text: "A mi me ayudar mucho a recuperar la cuenta, lo hicieron más rápido de lo planeado y mi caso era uno difícil. Les agradezco mucho",
  },
  {
    name: "iphone quilsur",
    rating: 5,
    text: "Me recuperaron mi cuenta de Instagram de tienda de telefonía celular. Atentos en todo momento sin dejar pasar ninguna duda de parte mía. Un genio Ivo y su socio. Gracias! 🙌🏽…",
  },
  {
    name: "emanuel guanca",
    rating: 5,
    text: "Son los mejores, no hay mucho más que decir\nMe salvaron la cuenta inhabilitada de hace casi un año en menos de 2 meses, unos genios y transparentes al 100% recomiendo lo mejor que hay gracias Doc!!!",
  },
  {
    name: "Laura Vallabriga",
    rating: 5,
    text: "Gracias de corazón! Me ayudaron a recuperar la cuenta de Instagram que fue inhabilitada el 6 de mayo. 🫶🏻🫂\nLa recuperé rapido. Muchas gracias. 🙌🏼…",
  },
  {
    name: "alvaro fraga",
    rating: 5,
    text: "Trabaje con ellos, la verdad no tengan miedo son de confianza, tuve el registro de mi marca sin ningún problema. Siempre estuvieron atentos.",
  },
  {
    name: "Diego Vallejos",
    rating: 5,
    text: "Yo registre mi marca, muchas gracias por su atención y sobre todo la paciencia.,  son honesto y profesionales.",
  },
  {
    name: "Joni Romero",
    rating: 5,
    text: "Hiper agradecidos!! Con este equipo por la gestión!! El apoyo y el seguimiento!! Que nos dieron para con nuestra Marca!!, hoy no acá de llegar!! La satisfactoria noticia que nuestra marca ya está registrada!! Y nada más que decirles gracias!! De todo corazón!!❤️",
  },
  {
    name: "Elias Martin Garcia",
    rating: 5,
    text: "Ami me ayudaron en todo Ivo es una persona muy profesional! Gracias miles 💪🏼…",
  },
  {
    name: "Jorge Torres",
    rating: 5,
    text: "Recuperaron mi cuenta de más de 140k seguidores ❤️ súper recomendados desde México",
  },
  {
    name: "Claudio Fernandez",
    rating: 5,
    text: "Desde el primer contacto me asesoraron de manera muy profesional, contacto permanente despejando cada duda que se planteaba. Hice el tramite de registrar mi marca de forma segura y sencilla. Muy recomendable profesionalme, excelente trato.",
  },
  {
    name: "Dai Raimond",
    rating: 5,
    text: "Super recomendable !! Confiable, seguro y super rápido todo. Excelente 👌🏼…",
  },
  {
    name: "Beto Camacho",
    rating: 5,
    text: "Excelentes profesionales.  Me explicaron todo con claridad, respondieron cada duda y me dieron mucha tranquilidad durante el proceso. Se nota que trabajan con responsabilidad. Los recomiendo totalmente, confiaría en ellos nuevamente.",
  },
  {
    name: "Horacio Vecino",
    rating: 5,
    text: "Gracias! Cuenta recuperada después de 2 meses ✋😌🤚…",
  },
  {
    name: "Maria Diaz ORIANA LEDESMA",
    rating: 5,
    text: "Recuperaron la cuenta de mi hija . Muy profesionales , muy recomendables y amables …",
  },
  {
    name: "Brenda Micol Perez",
    rating: 5,
    text: "Recuperaron mi cuenta de 100k, son unos genios, 100% real y recomendables",
  },
  {
    name: "Carlos Bouvet",
    rating: 5,
    text: "La verdad, un lujo. Desde el primer contacto fueron prácticos, rápidos y muy profesionales. Me explicaron todo de forma clara y el proceso fue súper ágil. Da tranquilidad trabajar con gente así. Más que recomendados.",
  },
  {
    name: "Familia Bozo",
    rating: 5,
    text: "Mi cuenta de Instagram fue suspendida de un día para el otro. Nazareno tomó el caso y en el proceso lograron destrabar la situación. Hoy ya la tengo activa de nuevo. Muy conforme.",
  },
  {
    name: "Elias Estelles",
    rating: 5,
    text: "Excelente asesoramiento legal. Registré mi marca sin problemas y además me ayudaron con una cuenta de Instagram bloqueada. Los chicos se encargaron de todo.",
  },
  {
    name: "Nazareth Trujillo",
    rating: 5,
    text: "Me recuperaron la cuenta de Facebook de mi negocio que había sido bloqueada injustamente. Nazareno  gestiono mediación con Meta y lograron una solución. Muy recomendables!!!",
  },
  {
    name: "dario fernandez",
    rating: 5,
    text: "Muy buena atención , totalmente profesionales .\nNada de letras chicas ni vueltas .\nTrámites en tiempo y forma\nTotalmente confiables",
  },
  {
    name: "Matias Toffaletti",
    rating: 5,
    text: "Excelento los chicos, y mucho antes de lo previsto, ultra recomendables.",
  },
  {
    name: "Rocío Laballós",
    rating: 5,
    text: "Atentos, profesionales y con buena onda desde el minuto uno. Te explican todo con paciencia, no te marean con palabras raras de abogado y encima resuelven rápido. Asi da gusto meterse en el mundo de las marcas. Ya estoy pensando qué otra idea registrar solo para volver a atenderme con ellos",
  },
  {
    name: "Luciana Barberis",
    rating: 5,
    text: "Excelente experiencia con el equipo.\nMe ayudaron a registrar mi marca, despejándome todas las dudas de forma amable. El proceso fue rápido y sin complicaciones. Les recomiendo 100% sus servicios a quién busque proteger su marca.\nGracias.",
  },
  {
    name: "Naaty Diaz",
    rating: 5,
    text: "Registre el nombre de mi emprendimiento sin problemas. Atendieron todas mis dudas y me avisaron cada novedad en el trámite con INPI. Buen servicio",
  },
  {
    name: "Damian Becerra",
    rating: 5,
    text: "Excelente atención y profesionalismo en el registro de mi marca personal Humano en Construcción. Me acompañaron en todo el proceso con un trato de gran calidad y un conocimiento impecable. Totalmente recomendados.",
  },
  {
    name: "Gonzalo Roldan",
    rating: 5,
    text: "Excelente asistencia, paso a paso muy bien explicado a la hora de registrar tu marca, Ivo tiene mucha paciencia y sabe explicar a la perfección cada paso del proceso, me sentí muy acompañado y orientado en todo esto, muchas gracias.…",
  },
  {
    name: "Mauro Gomez",
    rating: 5,
    text: "Muy ágil todo.. hicieron el tramite en el mismo dia y me explicaron perfectamente el paso a paso.\nRecomiendo, muy buen servicio.",
  },
  {
    name: "juan cossi",
    rating: 5,
    text: "muy buena atencion ivo un genio !!! muchas gracias muy recomendable",
  },
  {
    name: "Roman Pettorossi",
    rating: 5,
    text: "Super recomendable, se tomaron todo el tiempo del mundo para explicarme causas y consecuencias del procedimiento. Frente a mis inquietudes y nerviosismo, nunca me dejaron sin respuesta y estuvieron presente a toda hora. Solo palabras de agradecimientos por la contencion brindada",
  },
  {
    name: "Esteban Nieva",
    rating: 5,
    text: "Muy buena atención 24/7 ante cualquier consulta o duda de la mejor manera explicada. Resultados al acto y buena disposición de material",
  },
  {
    name: "Lucas Romero",
    rating: 5,
    text: "Registramos a nuestra escuela de actuación y el servicio es súper confiable. Con mucha amabilidad en todo momento para que entendamos todo. Recomiendo",
  },
  {
    name: "Mariano Dorrey",
    rating: 5,
    text: "Convierten un proceso tedioso en algo simple y agradable. Buen precio a comparación de la competencia. Efectivos y responsables. Gracias por sus servicios :)",
  },
  {
    name: "Leo Puch",
    rating: 5,
    text: "Hace una semana me registraron mi marca, a mi me atendió ivo, calculo que son varios pero la verdad que él me asesoró de 10, en el día me hizo todo, un lujo…",
  },
  {
    name: "Lucas Saporiti",
    rating: 5,
    text: "Super confiables, responden todas tus dudas y el tramite se realizo super rapido... y encima con unos de los precios mas economicos del mercado",
  },
  {
    name: "Rodrigo Arduino",
    rating: 5,
    text: "Muy buen servicio, muy atentos y te explican todo al detalle. Salió antes de lo previsto. Muchas gracias",
  },
  {
    name: "Juan Pablo",
    rating: 5,
    text: "Muy conforme con el servicio, Ivo un genio. Me ayudó en todo y siempre con la mejor predisposición!",
  },
  {
    name: "Jonathan Pauluk",
    rating: 5,
    text: "Muy buena atención y predisposición. Me explicaron los riesgos y las opciones antes de avanzar. Eso se valora mucho.",
  },
  {
    name: "Esteban Emir Ruíz Díaz",
    rating: 5,
    text: "Excelente asesoramiento legal. Me sentí acompañado durante todo el tramite del registro  de la marca",
  },
  {
    name: "Marcelo Collado",
    rating: 5,
    text: "Registre 3 marcas de emprendimientos en el año, mas que confiables. Destaco la paciencia de Ivo quien siempre responde mis consultas, mas que agradecido.",
  },
  {
    name: "Gonzalo Cuadrado Viera",
    rating: 5,
    text: "La verdad que una maravilla, me resolvieron todo al toque y fácil cuando pensé que iba a ser un dolor de cabeza. Lo vale sin lugar a dudas! Mil gracias!!!!",
  },
  {
    name: "Gabriel Oriana Ledesma",
    rating: 5,
    text: "Súper profesionales , muy recomendables",
  },
  {
    name: "Ramiro Palma",
    rating: 5,
    text: "Excelente servicio!",
  },
  {
    name: "Alan Souza",
    rating: 5,
    text: "Excelente servicio y muy confiable. Siempre con la verdad y nada de vueltas",
  },
  {
    name: "Agustin Eche",
    rating: 5,
    text: "Unos genios! Todo claro y rapido. Super recomendable 🙌🏻…",
  },
  {
    name: "Luca De Vito",
    rating: 5,
    text: "Abogados profesionales, rapidos y muy claros. Se nota que saben lo que hacen",
  },
  {
    name: "Ivan Rios",
    rating: 5,
    text: "Súper atentos, gracias chicos!",
  },
  {
    name: "Gonzalo chapa",
    rating: 5,
    text: "100% recomendado, se encargaron de todo y lo realizaron en muy poco tiempo.",
  },
  {
    name: "Danilo javier Pereyra correa",
    rating: 5,
    text: "Exelente atención y en 6 meses ya obtuve mi título gracias y lo recomiendo.",
  },
  {
    name: "Cristian Ferre",
    rating: 5,
    text: "Si estás necesitando que te asesore un estudio serio y responsable, este el que precisas, los recomiendo 100%",
  },
  {
    name: "Camii Ortiz",
    rating: 5,
    text: "Fácil y rápido! Están en cada paso. Muy recomendado.",
  },
  {
    name: "ᎠᎥᎬᎶᎾ ᎪᏉᎬᎥᏒᎾ",
    rating: 5,
    text: "Excelente atención y servicio con el registro de mí marca",
  },
  {
    name: "V3REV",
    rating: 5,
    text: "Registré mi marca sin problemas, recomiendo",
  },
  {
    name: "Maxi",
    rating: 5,
    text: "Muy buena atención, muy profesional y realmente el muy dedicado en el asesoramiento. Agradecido por el servicio",
  },
  {
    name: "Radio Fútbol TikiTaka",
    rating: 5,
    text: "Profesionales y humanos al mismo tiempo. Me sentí acompañado y bien asesorado.",
  },
  {
    name: "Lucio Baglivo",
    rating: 5,
    text: "Registré mi marca Reluce! Y todo 10 puntos!",
  },
  {
    name: "Fernando Wilson",
    rating: 5,
    text: "Muy atentos en la gestión de principio a fin",
  },
  {
    name: "cosmica dj",
    rating: 5,
    text: "De confianza. Recomendamos 100x100.",
  },
  {
    name: "Hernan Baci",
    rating: 5,
    text: "Exelente atención rápida respuesta",
  },
  {
    name: "Alan Solares",
    rating: 5,
    text: "100 % recomendable",
  },
  {
    name: "Julieta Lenzi",
    rating: 5,
    text: "¡Recomiendo!",
  },
  {
    name: "Gonzalo Martínez",
    rating: 5,
    text: "Recomendable",
  },
  {
    name: "Gastón Guillamet",
    rating: 5,
    text: "¡Unos genios! Me ayudaron a recuperar mi cuenta de Facebook. Súper atentos, rápidos y profesionales. Los recomiendo 100%. ¡Muchas gracias por todo!",
  },
  {
    name: "Agustín Scarso",
    rating: 5,
    text: "Excelente el servicio de los abogados, super sinceros desde el primer momento. Me guiaron paso por paso y recuperé la cuenta de Instagram para publicitar, en menos tiempo del que pensaba. Recomendados!!!",
  },
];
