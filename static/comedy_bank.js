/**
 * The Royal Blast — Mega-Massive Comedy Bank (EN & ES)
 * Combines curated classics + combinatorial generators for thousands of unique
 * titles, backstories, judge reviews, and award titles without repeating!
 */

window.ROYAL_COMEDY = (() => {
  const TITLE_PARTS = {
    en: {
      poop: {
        adj: [
          "The Legendary", "Operation", "Revenge of the", "The Forbidden", "Midnight",
          "The Olympic", "Double Espresso", "The Majestic", "Chronicles of the", "The Unstoppable",
          "Secret", "The Titanium", "Royal", "The Post-Buffet", "The Splashless",
          "Nuclear", "The Renaissance", "Monday Morning", "The Heavyweight", "The Golden",
          "The Mysterious", "Turbo", "The Glacial", "The Cosmic", "The Unholy",
        ],
        noun: [
          "Monolith", "Swirl", "Kebab Aftermath", "Taco Reckoning", "Porcelain Miracle",
          "Fiber Sculpture", "Throne Drop", "Express Delivery", "Ceramic Tower", "Masterpiece",
          "Tribute", "Earthquake", "Log of Destiny", "Plumbing Challenge", "Rocket Launch",
          "Sovereign", "Zen Garden", "Colossus", "Artifact", "Grand Finale",
          "Volcano", "Comet", "Symphony", "Masterclass", "Plot Twist",
        ],
        suffix: [
          "", " #2", ": Director's Cut", " (No Wi-Fi Edition)", " on Company Time",
          " 4K Ultra HD", " — Stall 2", " at 7 AM", " Returns", " Unleashed",
          ": The Reckoning", " Deluxe", " Pro Max", " (Zero Splash)",
        ],
      },
      fart: {
        adj: [
          "The Seismic", "Symphony of the", "Hallway", "Turbo", "The Forbidden",
          "Carnegie Hall", "Midnight", "Category 5", "The Velvet", "Acoustic",
          "Diesel", "The Legendary", "Sub-Bass", "Stealth", "The Opera of",
          "Bathroom Reverb", "The Phantom", "Thunderous", "One-Take", "Baritone",
        ],
        noun: [
          "Trombone", "Subwoofer", "Foghorn", "Bean Rocket", "Brass Solo",
          "Chair-Shaker", "Cheese Concerto", "Richter 5.0", "Jazz Riff", "Sonic Boom",
          "Wind Gust", "Trumpet Encore", "Echo Chamber", "Airhorn", "Crescendo",
          "Bass Drop", "Earthquake", "Tuba Blast", "Whistle", "Plot Twist",
        ],
        suffix: [
          "", " in C-Minor", " (Live Mic)", " Unplugged", " — Remix",
          " 4K Dolby Atmos", " at High Noon", " (No Autotune)", " Extended Mix",
        ],
      },
    },
    es: {
      poop: {
        adj: [
          "El Legendario", "Operación", "La Venganza del", "El Prohibido", "Misión",
          "El Olímpico", "Doble Espresso:", "El Majestuoso", "Crónica del", "El Imparable",
          "Secreto:", "El Titánico", "Real", "El Post-Buffet:", "El Sin Salpicadura:",
          "Nuclear:", "El Renacentista", "Lunes Mañanero:", "El Peso Pesado:", "El Dorado",
          "El Misterioso", "Turbo", "El Cósmico", "El Épico", "El Histórico",
        ],
        noun: [
          "Monolito", "Remolino", "Kebab de las 2 AM", "Taco Picante", "Milagro de Porcelana",
          "Escultura de Fibra", "Terremoto del Trono", "Envío Exprés", "Torre de Cerámica", "Obra Maestra",
          "Tributo", "Desembarco", "Tronco del Destino", "Reto de Fontanería", "Lanzamiento Espacial",
          "Soberano", "Jardín Zen", "Coloso", "Artefacto", "Gran Final",
          "Volcán", "Cometa", "Sinfonía", "Clase Magistral", "Giro de Guion",
        ],
        suffix: [
          "", " #2", ": Versión del Director", " (Sin Wi-Fi)", " en Horario Laboral",
          " 4K Ultra HD", " — Baño 2", " a las 7 AM", " Regresa", " Sin Piedad",
          " Deluxe", " Pro Max", " (Cero Salpicaduras)",
        ],
      },
      fart: {
        adj: [
          "El Sísmico", "Sinfonía del", "Eco de Pasillo:", "Turbo", "El Prohibido",
          "Filarmónica:", "Medianoche:", "Huracán Categoría 5:", "Trompeta de", "Acústico:",
          "Motor Diésel:", "El Legendario", "Sub-Graves:", "Sigiloso:", "Ópera del",
          "Reverb de Azulejo:", "El Fantasma del", "Atronador:", "En Una Toma:", "Barítono:",
        ],
        noun: [
          "Trombón", "Subwoofer", "Sirena de Barco", "Cohete de Alubias", "Solo de Metales",
          "Temblor de Silla", "Concierto de Queso", "Escala 5.0", "Solo de Jazz", "Estallido Sónico",
          "Vendaval", "Bis de Trompeta", "Cámara de Eco", "Bocina", "Crescendo",
          "Golpe de Bajo", "Terremoto", "Tuba Mortal", "Silbido", "Giro Sorpresa",
        ],
        suffix: [
          "", " en Do Menor", " (En Directo)", " Unplugged", " — Remix",
          " Dolby Atmos", " a Mediodía", " (Sin Autotune)", " Versión Extendida",
        ],
      },
    },
  };

  const CAPTION_PARTS = {
    en: {
      poop: {
        fuel: [
          "Two double espressos and a dream.",
          "Last night's extra-spicy tacos just clocked in.",
          "Sponsored by 3 coffees, half a salad, and pure willpower.",
          "Yesterday's all-you-can-eat buffet has officially resigned.",
          "Powered by cold brew, beans, and questionable life choices.",
          "Held it through 40 minutes of bumper-to-bumper traffic.",
          "Skipped a pointless Zoom meeting to create this legend.",
          "Walked in at 3% battery with zero Wi-Fi and survived.",
          "Ten minutes reading shampoo ingredients finally paid off.",
          "My boss thinks I'm building a Q4 spreadsheet right now.",
          "A peaceful 6-minute vacation from adult responsibilities.",
          "Olympic-level fiber intake finally paying dividends.",
        ],
        punch: [
          "Zero splash, Swiss-watch precision.",
          "Plumbing department is now on yellow alert.",
          "If this doesn't win Pick of the Day, I demand a recount.",
          "Walked in a mortal, walked out a porcelain sovereign.",
          "My grandma would hang this scorecard on the fridge.",
          "The bathroom fan is working overtime today.",
          "Frame it and put it in the Louvre immediately.",
          "Personal best of the entire fiscal quarter.",
          "Not a single ripple out of place. Pure art.",
          "The judges better stand up and applaud this one.",
        ],
      },
      fart: {
        fuel: [
          "Beans put in serious overtime for this solo.",
          "Yesterday's cheese platter demanded a live concert.",
          "Recorded in tiled-bathroom reverb for Carnegie Hall acoustics.",
          "No autotune, 100% raw acoustic power in a single take.",
          "Garlic, broccoli, and pure brass-section ambition.",
          "That midnight kebab just dropped its debut album.",
          "Held this symphony in during an entire elevator ride.",
          "Pure diaphragm control worthy of an opera singer.",
        ],
        punch: [
          "Rattled the chair legs and startled the neighbor's cat.",
          "Pretty sure a car alarm went off outside.",
          "My dog left the room in sheer disbelief.",
          "Headphones strongly recommended for maximum sub-bass.",
          "Beethoven himself couldn't write a crescendo like that.",
          "The awkward silence afterward lasted 45 full seconds.",
          "Sound engineers are still recalibrating the mic.",
          "Short, punchy, and guaranteed to clear a room.",
        ],
      },
    },
    es: {
      poop: {
        fuel: [
          "Dos cafés dobles, un croissant y pura fe.",
          "Los tacos extra picantes de anoche acaban de fichar entrada.",
          "Patrocinado por 3 cafés, media ensalada y pura fuerza de voluntad.",
          "El buffet libre de ayer acaba de presentar su dimisión oficial.",
          "Impulsado por alubias, café solo y decisiones cuestionables.",
          "Aguanté 40 minutos de atasco para llegar a mi trono.",
          "Me salté una reunión eterna de Zoom para esculpir esta leyenda.",
          "Entré con 3% de batería y sin Wi-Fi, y salí victorioso.",
          "Diez minutos leyendo etiquetas de champú valieron cada segundo.",
          "Mi jefe cree que estoy preparando un informe urgente.",
          "Unas mini vacaciones espirituales de 6 minutos lejos del mundo.",
          "Ingesta de fibra a nivel olímpico dando sus frutos.",
        ],
        punch: [
          "Cero salpicaduras, precisión suiza certificada.",
          "El departamento de fontanería está en alerta amarilla.",
          "Si esto no gana la Elección del Día, pido recuento.",
          "Entré ciudadano normal, salí soberano de la porcelana.",
          "Mi abuela colgaría esta puntuación en la nevera.",
          "El extractor del baño está haciendo horas extra hoy.",
          "Enmarcar y enviar directo al Museo del Prado.",
          "Récord personal de todo el trimestre.",
          "Ni una gota fuera de sitio. Puro arte.",
          "Los jueces deberían aplaudir de pie.",
        ],
      },
      fart: {
        fuel: [
          "Las alubias hicieron horas extra para este solo.",
          "La tabla de quesos de anoche exigió concierto en vivo.",
          "Grabado con reverb natural de azulejos nivel auditorio.",
          "Sin autotune, 100% potencia acústica en una sola toma.",
          "Ajo, brócoli y pura ambición de sección de metales.",
          "El kebab de medianoche acaba de lanzar su primer álbum.",
          "Aguanté esta sinfonía durante todo un viaje en ascensor.",
          "Control de diafragma digno de cantante de ópera.",
        ],
        punch: [
          "Temblaron hasta las patas de la silla y se asustó el gato.",
          "Juraría que saltó la alarma de un coche en la calle.",
          "Mi perro salió de la habitación decepcionado.",
          "Se recomiendan auriculares con buenos graves.",
          "Ni Beethoven compuso un crescendo semejante.",
          "El silencio incómodo después duró 45 segundos.",
          "Los técnicos de sonido siguen recalibrando el micro.",
          "Corto, seco y capaz de vaciar una sala entera.",
        ],
      },
    },
  };

  // --- Expansion pack (2026-12-21): aligned new fart entries in ALL 7 languages.
  // Index-aligned across languages so translateText can map any pair.
  const EXTRA_FART = {
    en: {
      adj: ["The Royal","Operation","Revenge of the","The Secret","The Accidental","The Uninvited","Grandma's","The Office","Elevator","The Volcanic","The Invisible","Sunday Morning","The Championship","Breakfast","The Mysterious","The Golden","The Library","The Five-Alarm"],
      noun: ["Trumpet","Kazoo","Bagpipes","Didgeridoo","Thunderclap","Volcano","Hurricane","Tornado","Avalanche","Fireworks Show","Car Alarm","Train Whistle","Pressure Cooker","Whoopee Cushion","Bean Cannon","Cabbage Rocket","Broccoli Bomb","Onion Orchestra"],
      suffix: [" (Director's Cut)"," — Encore"," (Stadium Edition)"," at Breakfast"," (Elevator Edition)"," — Final Round"," (Acoustic Version)"," at the Wedding"," (No Warning)"," at 3 AM"],
      fuel: ["Beans and cabbage held a secret meeting last night.","Grandma's soup should honestly come with a warning label.","Three espressos and a breakfast burrito walked into my stomach.","The cheese board looked innocent. It was not.","I held that in through the entire wedding speech.","Yoga class was supposed to be relaxing.","The elevator doors closed and so did my options.","Last night's garlic bread is making its comeback tour.","Broccoli, beans and pure confidence: a dangerous trio.","The office chair squeaked first, so technically it started it.","I trusted a sneeze. That was my mistake.","Sunday roast plus fizzy drinks equals live entertainment.","The dog looked at me and immediately left the room.","Airport food and a delayed flight created this masterpiece.","My stomach has been rehearsing this all morning.","One innocent cabbage roll. That is all it took."],
      punch: ["The windows are open and the neighbours have questions.","Somewhere, a car alarm felt personally challenged.","The silence afterwards deserved its own trophy.","Even the houseplants leaned away.","That echo is still travelling through the building.","The cat has filed a formal complaint.","Somebody applauded. Nobody knows who.","The chair is innocent and I will defend it in court.","A legend was born and a room was cleared.","The fan is doing heroic work right now.","That final squeak was the encore nobody requested.","My dignity left, but the points stayed.","The walls have heard things they cannot unhear.","Somewhere a trombone player just felt a disturbance.","Recorded live, survived by everyone present.","The judge may need a moment. So do I."],
    },
    es: {
      adj: ["El Real","Operación","La Venganza del","El Secreto","El Accidental","El No Invitado","El de la Abuela","El de la Oficina","El del Ascensor","El Volcánico","El Invisible","El del Domingo","El de Campeonato","El del Desayuno","El Misterioso","El Dorado","El de la Biblioteca","El de Cinco Alarmas"],
      noun: ["Trompeta","Kazoo","Gaita","Didgeridoo","Trueno","Volcán","Huracán","Tornado","Avalancha","Fuegos Artificiales","Alarma de Coche","Silbato de Tren","Olla a Presión","Cojín de Pedos","Cañón de Alubias","Cohete de Col","Bomba de Brócoli","Orquesta de Cebolla"],
      suffix: [" (Versión del Director)"," — Bis"," (Edición Estadio)"," en el Desayuno"," (Edición Ascensor)"," — Ronda Final"," (Versión Acústica)"," en la Boda"," (Sin Aviso)"," a las 3 AM"],
      fuel: ["Las alubias y la col tuvieron una reunión secreta anoche.","La sopa de la abuela debería venir con etiqueta de advertencia.","Tres cafés y un burrito de desayuno entraron en mi estómago.","La tabla de quesos parecía inocente. No lo era.","Lo aguanté durante todo el discurso de la boda.","La clase de yoga iba a ser relajante.","Las puertas del ascensor se cerraron y mis opciones también.","El pan de ajo de anoche vuelve de gira.","Brócoli, alubias y pura confianza: un trío peligroso.","La silla de la oficina chirrió primero, así que ella empezó.","Confié en un estornudo. Ese fue mi error.","Asado del domingo más bebidas con gas igual a espectáculo en directo.","El perro me miró y salió de la habitación inmediatamente.","Comida de aeropuerto y un vuelo retrasado crearon esta obra maestra.","Mi estómago lleva toda la mañana ensayando esto.","Un inocente rollito de col. Eso fue todo."],
      punch: ["Las ventanas están abiertas y los vecinos tienen preguntas.","En algún lugar, una alarma de coche se sintió desafiada.","El silencio de después merecía su propio trofeo.","Hasta las plantas se apartaron.","Ese eco todavía viaja por el edificio.","El gato ha presentado una queja formal.","Alguien aplaudió. Nadie sabe quién.","La silla es inocente y la defenderé en los tribunales.","Nació una leyenda y se vació una habitación.","El ventilador está haciendo un trabajo heroico.","Ese último chillido fue el bis que nadie pidió.","Mi dignidad se fue, pero los puntos se quedaron.","Las paredes han oído cosas que no pueden desoír.","En algún lugar, un trombonista sintió una perturbación.","Grabado en directo, sobrevivieron todos los presentes.","El juez quizá necesite un momento. Yo también."],
    },
    it: {
      adj: ["Il Reale","Operazione","La Vendetta del","Il Segreto","L'Accidentale","Il Non Invitato","Quello della Nonna","Quello dell'Ufficio","Quello dell'Ascensore","Il Vulcanico","L'Invisibile","Quello della Domenica","Quello da Campionato","Quello della Colazione","Il Misterioso","Il Dorato","Quello della Biblioteca","Quello da Cinque Allarmi"],
      noun: ["Tromba","Kazoo","Cornamusa","Didgeridoo","Tuono","Vulcano","Uragano","Tornado","Valanga","Fuochi d'Artificio","Allarme Auto","Fischio del Treno","Pentola a Pressione","Cuscino Scoreggione","Cannone di Fagioli","Razzo di Cavolo","Bomba di Broccoli","Orchestra di Cipolle"],
      suffix: [" (Versione del Regista)"," — Bis"," (Edizione Stadio)"," a Colazione"," (Edizione Ascensore)"," — Turno Finale"," (Versione Acustica)"," al Matrimonio"," (Senza Preavviso)"," alle 3 di Notte"],
      fuel: ["Fagioli e cavolo hanno avuto una riunione segreta ieri notte.","La zuppa della nonna dovrebbe avere un'etichetta di avvertimento.","Tre espressi e un burrito da colazione sono entrati nel mio stomaco.","Il tagliere di formaggi sembrava innocente. Non lo era.","L'ho trattenuto per tutto il discorso di matrimonio.","La lezione di yoga doveva essere rilassante.","Le porte dell'ascensore si sono chiuse, e anche le mie opzioni.","Il pane all'aglio di ieri notte è tornato in tournée.","Broccoli, fagioli e pura fiducia: un trio pericoloso.","La sedia dell'ufficio ha cigolato per prima, quindi ha iniziato lei.","Mi sono fidato di uno starnuto. Errore mio.","Arrosto della domenica più bibite gassate uguale spettacolo dal vivo.","Il cane mi ha guardato ed è uscito subito dalla stanza.","Cibo da aeroporto e volo in ritardo hanno creato questo capolavoro.","Il mio stomaco lo sta provando da tutta la mattina.","Un innocente involtino di cavolo. È bastato quello."],
      punch: ["Le finestre sono aperte e i vicini hanno domande.","Da qualche parte, un allarme auto si è sentito sfidato.","Il silenzio dopo meritava un trofeo tutto suo.","Persino le piante si sono allontanate.","Quell'eco sta ancora viaggiando per l'edificio.","Il gatto ha presentato un reclamo formale.","Qualcuno ha applaudito. Nessuno sa chi.","La sedia è innocente e la difenderò in tribunale.","È nata una leggenda e si è svuotata una stanza.","Il ventilatore sta facendo un lavoro eroico.","Quel cigolio finale era il bis che nessuno aveva chiesto.","La mia dignità se n'è andata, ma i punti sono rimasti.","Le pareti hanno sentito cose che non possono dimenticare.","Da qualche parte, un trombonista ha avvertito un disturbo.","Registrato dal vivo, sono sopravvissuti tutti i presenti.","Il giudice potrebbe aver bisogno di un momento. Anch'io."],
    },
    ru: {
      adj: ["Королевский","Операция","Месть","Секретный","Случайный","Непрошеный","Бабушкин","Офисный","Лифтовый","Вулканический","Невидимый","Воскресный","Чемпионский","Утренний","Загадочный","Золотой","Библиотечный","Тревожный"],
      noun: ["Труба","Казу","Волынка","Диджериду","Раскат грома","Вулкан","Ураган","Торнадо","Лавина","Фейерверк","Автомобильная сигнализация","Поездной свисток","Скороварка","Подушка-пердушка","Бобовая пушка","Капустная ракета","Брокколи-бомба","Луковый оркестр"],
      suffix: [" (Режиссёрская версия)"," — На бис"," (Стадионное издание)"," за завтраком"," (Лифтовое издание)"," — Финальный раунд"," (Акустическая версия)"," на свадьбе"," (Без предупреждения)"," в 3 часа ночи"],
      fuel: ["Фасоль и капуста прошлой ночью провели тайное совещание.","На бабушкином супе честно должна быть предупреждающая наклейка.","Три эспрессо и буррито на завтрак вошли в мой желудок.","Сырная тарелка выглядела невинно. Это было не так.","Я терпел всю свадебную речь.","Занятие йогой должно было расслаблять.","Двери лифта закрылись, и мои варианты тоже.","Вчерашний чесночный хлеб отправился в гастрольный тур.","Брокколи, фасоль и чистая уверенность — опасное трио.","Офисный стул скрипнул первым, так что технически начал он.","Я доверился чиханию. Это была моя ошибка.","Воскресное жаркое плюс газировка равно живое шоу.","Собака посмотрела на меня и сразу вышла из комнаты.","Аэропортная еда и задержанный рейс создали этот шедевр.","Мой желудок репетировал это всё утро.","Один невинный капустный рулетик. Этого хватило."],
      punch: ["Окна открыты, и у соседей есть вопросы.","Где-то автомобильная сигнализация почувствовала вызов.","Последовавшая тишина заслуживала собственного трофея.","Даже комнатные растения отклонились в сторону.","Это эхо до сих пор путешествует по зданию.","Кот подал официальную жалобу.","Кто-то захлопал. Никто не знает кто.","Стул невиновен, и я буду защищать его в суде.","Родилась легенда, а комната опустела.","Вентилятор сейчас совершает героическую работу.","Этот финальный писк был бисом, которого никто не просил.","Моё достоинство ушло, а очки остались.","Стены услышали то, что уже не смогут забыть.","Где-то тромбонист почувствовал неладное.","Записано вживую, все присутствующие выжили.","Судье может понадобиться минута. Мне тоже."],
    },
    pt: {
      adj: ["O Real","Operação","A Vingança do","O Secreto","O Acidental","O Não Convidado","O da Avó","O do Escritório","O do Elevador","O Vulcânico","O Invisível","O de Domingo","O de Campeonato","O do Café da Manhã","O Misterioso","O Dourado","O da Biblioteca","O de Cinco Alarmes"],
      noun: ["Trompete","Kazoo","Gaita de Foles","Didgeridoo","Trovão","Vulcão","Furacão","Tornado","Avalanche","Fogos de Artifício","Alarme de Carro","Apito de Trem","Panela de Pressão","Almofada de Peido","Canhão de Feijão","Foguete de Repolho","Bomba de Brócolis","Orquestra de Cebola"],
      suffix: [" (Versão do Diretor)"," — Bis"," (Edição Estádio)"," no Café da Manhã"," (Edição Elevador)"," — Rodada Final"," (Versão Acústica)"," no Casamento"," (Sem Aviso)"," às 3 da Manhã"],
      fuel: ["Feijão e repolho tiveram uma reunião secreta ontem à noite.","A sopa da avó devia trazer um rótulo de aviso.","Três espressos e um burrito de café da manhã entraram no meu estômago.","A tábua de queijos parecia inocente. Não era.","Segurei durante todo o discurso do casamento.","A aula de ioga era para ser relaxante.","As portas do elevador fecharam, e as minhas opções também.","O pão de alho de ontem voltou em turnê.","Brócolis, feijão e pura confiança: um trio perigoso.","A cadeira do escritório rangeu primeiro, então tecnicamente ela começou.","Confiei num espirro. Foi o meu erro.","Assado de domingo mais refrigerante igual a espetáculo ao vivo.","O cachorro olhou para mim e saiu da sala imediatamente.","Comida de aeroporto e voo atrasado criaram esta obra-prima.","Meu estômago ensaiou isso a manhã inteira.","Um inocente rolinho de repolho. Foi só isso."],
      punch: ["As janelas estão abertas e os vizinhos têm perguntas.","Em algum lugar, um alarme de carro se sentiu desafiado.","O silêncio depois merecia o seu próprio troféu.","Até as plantas se afastaram.","Esse eco ainda está viajando pelo prédio.","O gato apresentou uma reclamação formal.","Alguém aplaudiu. Ninguém sabe quem.","A cadeira é inocente e eu a defenderei no tribunal.","Nasceu uma lenda e uma sala foi esvaziada.","O ventilador está fazendo um trabalho heroico.","Aquele último rangido foi o bis que ninguém pediu.","Minha dignidade foi embora, mas os pontos ficaram.","As paredes ouviram coisas que não podem desouvir.","Em algum lugar, um trombonista sentiu uma perturbação.","Gravado ao vivo, todos os presentes sobreviveram.","O juiz pode precisar de um momento. Eu também."],
    },
    de: {
      adj: ["Der Königliche","Operation","Die Rache des","Der Geheime","Der Versehentliche","Der Ungeladene","Omas","Der Büro-","Der Aufzug-","Der Vulkanische","Der Unsichtbare","Der Sonntags-","Der Meisterschafts-","Der Frühstücks-","Der Geheimnisvolle","Der Goldene","Der Bibliotheks-","Der Fünf-Alarm-"],
      noun: ["Trompete","Kazoo","Dudelsack","Didgeridoo","Donnerschlag","Vulkan","Hurrikan","Tornado","Lawine","Feuerwerk","Autoalarm","Zugpfeife","Schnellkochtopf","Furzkissen","Bohnenkanone","Kohlrakete","Brokkoli-Bombe","Zwiebel-Orchester"],
      suffix: [" (Director's Cut)"," — Zugabe"," (Stadion-Edition)"," beim Frühstück"," (Aufzug-Edition)"," — Finalrunde"," (Akustikversion)"," auf der Hochzeit"," (Ohne Vorwarnung)"," um 3 Uhr nachts"],
      fuel: ["Bohnen und Kohl hatten letzte Nacht ein geheimes Treffen.","Omas Suppe sollte ehrlich ein Warnschild tragen.","Drei Espressi und ein Frühstücks-Burrito betraten meinen Magen.","Die Käseplatte sah unschuldig aus. War sie nicht.","Ich habe es während der ganzen Hochzeitsrede zurückgehalten.","Die Yogastunde sollte entspannend sein.","Die Aufzugtüren schlossen sich, und meine Optionen auch.","Das Knoblauchbrot von gestern geht wieder auf Tournee.","Brokkoli, Bohnen und pures Selbstvertrauen: ein gefährliches Trio.","Der Bürostuhl quietschte zuerst, also hat er technisch angefangen.","Ich habe einem Niesen vertraut. Das war mein Fehler.","Sonntagsbraten plus Sprudelgetränke ergibt Live-Unterhaltung.","Der Hund sah mich an und verließ sofort den Raum.","Flughafenessen und ein verspäteter Flug schufen dieses Meisterwerk.","Mein Magen probt das schon den ganzen Morgen.","Eine unschuldige Kohlroulade. Mehr brauchte es nicht."],
      punch: ["Die Fenster sind offen und die Nachbarn haben Fragen.","Irgendwo fühlte sich ein Autoalarm persönlich herausgefordert.","Die Stille danach verdiente ihre eigene Trophäe.","Sogar die Zimmerpflanzen lehnten sich weg.","Dieses Echo reist immer noch durch das Gebäude.","Die Katze hat eine formelle Beschwerde eingereicht.","Jemand hat applaudiert. Niemand weiß, wer.","Der Stuhl ist unschuldig und ich werde ihn vor Gericht verteidigen.","Eine Legende wurde geboren und ein Raum geleert.","Der Ventilator leistet gerade heldenhafte Arbeit.","Das letzte Quietschen war die Zugabe, um die niemand gebeten hatte.","Meine Würde ging, aber die Punkte blieben.","Die Wände haben Dinge gehört, die sie nicht mehr vergessen können.","Irgendwo spürte ein Posaunist eine Störung.","Live aufgenommen, alle Anwesenden haben überlebt.","Der Richter braucht vielleicht einen Moment. Ich auch."],
    },
    fr: {
      adj: ["Le Royal","Opération","La Revanche du","Le Secret","L'Accidentel","Le Non-Invité","Celui de Mamie","Celui du Bureau","Celui de l'Ascenseur","Le Volcanique","L'Invisible","Celui du Dimanche","Celui de Championnat","Celui du Petit-Déjeuner","Le Mystérieux","Le Doré","Celui de la Bibliothèque","Celui à Cinq Alarmes"],
      noun: ["Trompette","Kazoo","Cornemuse","Didgeridoo","Coup de Tonnerre","Volcan","Ouragan","Tornade","Avalanche","Feu d'Artifice","Alarme de Voiture","Sifflet de Train","Cocotte-Minute","Coussin Péteur","Canon à Haricots","Fusée au Chou","Bombe au Brocoli","Orchestre d'Oignons"],
      suffix: [" (Version du Réalisateur)"," — Rappel"," (Édition Stade)"," au Petit-Déjeuner"," (Édition Ascenseur)"," — Manche Finale"," (Version Acoustique)"," au Mariage"," (Sans Préavis)"," à 3h du Matin"],
      fuel: ["Les haricots et le chou ont tenu une réunion secrète hier soir.","La soupe de mamie devrait honnêtement porter une étiquette d'avertissement.","Trois espressos et un burrito du petit-déjeuner sont entrés dans mon estomac.","Le plateau de fromages avait l'air innocent. Il ne l'était pas.","Je l'ai retenu pendant tout le discours de mariage.","Le cours de yoga devait être relaxant.","Les portes de l'ascenseur se sont fermées, et mes options aussi.","Le pain à l'ail d'hier soir repart en tournée.","Brocoli, haricots et pure confiance : un trio dangereux.","La chaise de bureau a grincé en premier, donc techniquement elle a commencé.","J'ai fait confiance à un éternuement. C'était mon erreur.","Rôti du dimanche plus boissons gazeuses égale spectacle en direct.","Le chien m'a regardé et a immédiatement quitté la pièce.","Nourriture d'aéroport et vol retardé ont créé ce chef-d'œuvre.","Mon estomac répète ça depuis ce matin.","Un innocent rouleau de chou. C'est tout ce qu'il fallait."],
      punch: ["Les fenêtres sont ouvertes et les voisins ont des questions.","Quelque part, une alarme de voiture s'est sentie défiée.","Le silence ensuite méritait son propre trophée.","Même les plantes d'intérieur se sont écartées.","Cet écho voyage encore dans l'immeuble.","Le chat a déposé une plainte officielle.","Quelqu'un a applaudi. Personne ne sait qui.","La chaise est innocente et je la défendrai au tribunal.","Une légende est née et une pièce s'est vidée.","Le ventilateur fait un travail héroïque en ce moment.","Ce dernier grincement était le rappel que personne n'avait demandé.","Ma dignité est partie, mais les points sont restés.","Les murs ont entendu des choses qu'ils ne peuvent pas oublier.","Quelque part, un tromboniste a senti une perturbation.","Enregistré en direct, tous les présents ont survécu.","Le juge aura peut-être besoin d'un moment. Moi aussi."],
    },
  };

  // Merge expansion into the live pools. EN/ES keep their classic base + expansion;
  // it/ru/pt/de/fr get their own fart pools (no English fallback for new entries).
  for (const lang of Object.keys(EXTRA_FART)) {
    const x = EXTRA_FART[lang];
    if (!TITLE_PARTS[lang]) TITLE_PARTS[lang] = {};
    if (!CAPTION_PARTS[lang]) CAPTION_PARTS[lang] = {};
    if (!TITLE_PARTS[lang].fart) TITLE_PARTS[lang].fart = { adj: [], noun: [], suffix: [] };
    if (!CAPTION_PARTS[lang].fart) CAPTION_PARTS[lang].fart = { fuel: [], punch: [] };
    TITLE_PARTS[lang].fart.adj.push(...x.adj);
    TITLE_PARTS[lang].fart.noun.push(...x.noun);
    TITLE_PARTS[lang].fart.suffix.push(...x.suffix);
    CAPTION_PARTS[lang].fart.fuel.push(...x.fuel);
    CAPTION_PARTS[lang].fart.punch.push(...x.punch);
  }


  // Combinatorial Judge Commentary Parts (10 judges × 6 openers × 6 bodies × 6 closers = 2,160+ lines per language!)
  const JUDGE_COMBOS = {
    en: {
      ramsay: {
        open: ["BLOODY HELL!", "LOOK AT THAT!", "STUNNING!", "WAKE UP!", "FINALLY!", "OH MY GOODNESS!"],
        mid: [
          "Now THAT is Michelin-star fiber execution.",
          "Crisp geometry, bold seasoning, zero excuses.",
          "The presentation alone puts half this league to shame.",
          "Raw ambition paired with absolute porcelain discipline.",
          "Look at the texture—fearless, cohesive, and properly rested.",
          "My gran couldn't plate a cleaner drop if she tried.",
        ],
        close: [
          "Frame it and move on!",
          "Five stars—just don't let it go to your head!",
          "Yes, chef! Championship material!",
          "Zero splash, maximum respect!",
          "Put it straight on the tasting menu!",
          "Best thing I've seen in this bloody bathroom all week!",
        ],
      },
      karen: {
        open: ["Excuse me?!", "Unbelievable!!", "I am LITERALLY shaking!", "Hold EVERYTHING!", "Do you have a permit?!", "I want the MANAGER!"],
        mid: [
          "I was about to leave a 1-star Yelp review, yet the symmetry is shockingly tidy.",
          "I'm calling the HOA right now—although I admit the form is weirdly impressive.",
          "This is a FAMILY restroom! Still, I have to respect that level of commitment.",
          "I'm posting this straight to the neighborhood Facebook group immediately.",
          "Nobody warned me about this volume, yet somehow it's cleaner than my neighbor's lawn.",
          "Did you even wash your hands?! Fine, great execution, I'll allow it THIS once.",
        ],
        close: [
          "4.5 stars, and I'm STILL watching you!",
          "Consider yourself officially warned—and highly rated!",
          "My husband WILL be hearing about this scorecard!",
          "I'll let it slide today, but next time I expect a warning sign!",
          "Honestly? Better than half the people in this HOA.",
          "High score, sure, but I'm still leaving a strongly worded note!",
        ],
      },
      attenborough: {
        open: ["Behold.", "Remarkable.", "Quiet now…", "Observe closely.", "Dawn breaks.", "Truly astonishing."],
        mid: [
          "Here in its tranquil porcelain habitat emerges a rare alpha specimen.",
          "Against all dietary odds, nature crafts a sculpture of quiet, timeless dignity.",
          "Gravity, caffeine, and patience unite in an ancient morning ritual.",
          "Notice the serene poise beneath the water's surface—pure evolutionary triumph.",
          "Few explorers ever witness such undisturbed cylindrical harmony in the wild.",
          "Centuries of human digestion have culminated in this exact fleeting marvel.",
        ],
        close: [
          "Soon it shall return to the great plumbing cycle.",
          "A magnificent victory for the natural world.",
          "Nature, once again, leaves us utterly speechless.",
          "Truly a crown jewel of the porcelain savanna.",
          "An unforgettable chapter in the story of life.",
          "Silent, majestic, and undeniably championship-grade.",
        ],
      },
      sports: {
        open: ["UNBELIEVABLE!!", "STOP EVERYTHING!!", "GOOOAAAL!!", "ABSOLUTE SCENES!!", "FROM DOWNTOWN!!", "WHAT A PLAY!!"],
        mid: [
          "Textbook form, clutch timing, and straight to the top of the highlights reel!",
          "Not a single ripple out of place—pure athletic greatness in the Porcelain Arena!",
          "They left it all on the ceramic tonight with a fearless title-winning finish!",
          "The stadium is shaking! That's the single boldest deposit of the entire season!",
          "No VAR needed—clean landing, massive presence, and ice in the veins!",
          "Defying the odds in overtime with a display of pure championship DNA!",
        ],
        close: [
          "The crowd goes WILD!",
          "Put this one straight into the Hall of Fame!",
          "Undisputed MVP of the week!",
          "The judges are on their feet!",
          "Instant replay on loop all night long!",
          "Give them the Golden Plunger right now!",
        ],
      },
      art_critic: {
        open: ["Magnifique.", "Bravissimo!", "Exquisite.", "Sublime.", "Oh, how daring.", "Astounding."],
        mid: [
          "A bold post-modern meditation on espresso, gravity, and the fragility of porcelain.",
          "The negative space against white ceramic evokes early Picasso—with far more fiber.",
          "Brutalist yet tender, capturing the artist's inner duel between salad and tacos.",
          "Notice the chiaroscuro lighting and fearless silhouette—pure museum-grade digestion.",
          "A provocative rejection of conformity with an earthy, unapologetic palette.",
          "One weeps at the sheer emotional vulnerability of this avant-garde sculpture.",
        ],
        close: [
          "Sotheby's would bid millions—behind very thick glass.",
          "Truly belongs in the Louvre!",
          "A generational visionary of the ceramic arts.",
          "Five stars from Paris, darling.",
          "Simply unforgettable—a triumph of form.",
          "The gallery world will talk about this for decades.",
        ],
      },
      grandma: {
        open: ["Oh bless your heart!", "Ay mi amor!", "Goodness gracious!", "Oh my stars!", "Look at my sweet baby!", "Well aren't you wonderful!"],
        mid: [
          "Such a strong, healthy little masterpiece—Grandma is SO proud of you!",
          "Just like your grandfather back in 1974—pure championship regularity!",
          "Look how neat and tidy that is, darling! You've been eating your vegetables!",
          "That's a strong belly right there—now come eat three bowls of my soup!",
          "Make sure you drink plenty of water and wear a sweater in that cold bathroom!",
          "I'm printing this scorecard and putting it right on the refrigerator!",
        ],
        close: [
          "Have a cookie, sweetie, you earned it!",
          "Tell your friends Grandma says you're #1!",
          "Big hugs and top marks from Nana!",
          "Eat a little more broccoli tomorrow and you'll win the whole league!",
          "You're the most handsome champion in the world!",
          "Don't forget to call your grandmother!",
        ],
      },
      cowboy: {
        open: ["Yeehaw, partner!", "Well butter my biscuit!", "Whoa there, stallion!", "High noon at the saloon!", "Saddle up!", "Hot diggity!"],
        mid: [
          "That's the biggest outlaw deposit this side of the Rio Grande!",
          "You drew fastest on the trigger and didn't get a drop of splash on your boots!",
          "Pure frontier grit right there—solid as oak and twice as bold.",
          "I've ridden across seven counties and never seen a trailblazer drop one like that!",
          "Held on for the full eight seconds and stuck a certified rodeo landing!",
          "The sheriff just rode into town and pinned a gold star on this scorecard!",
        ],
        close: [
          "Tip o' the hat, cowboy!",
          "Ring the dinner bell, we've got a new legend!",
          "Ride off into the sunset, champ!",
          "Best sharpshooting in the Wild West!",
          "Pour a sarsaparilla for this legend!",
          "That's how the West was flushed!",
        ],
      },
      alien: {
        open: ["Fascinating.", "Log Entry 402:", "Alert the Mothership!", "Bio-scan complete.", "Extraordinary!", "Greetings, Earthling."],
        mid: [
          "The human has produced a high-density organic sculpture without anti-gravity.",
          "Our probes detect traces of caffeine, legumes, and fearless terrestrial ambition.",
          "Structural integrity exceeds 94% of all observed mammals in this galaxy.",
          "Human digestive propulsion continues to baffle the Galactic High Council.",
          "Remarkable carbon geometry! Our Mars lab technicians are applauding with six tentacles.",
          "Telemetry confirms peak hydration and heroic fiber consumption.",
        ],
        close: [
          "Specimen cleared for the Intergalactic Archive.",
          "Upgrading Earth's championship threat level.",
          "Transmitting scorecard to Andromeda immediately.",
          "We came in peace, yet we leave deeply impressed.",
          "Your species has earned 10,000 galactic credits.",
          "Beam this masterpiece straight to the leaderboard!",
        ],
      },
      pirate: {
        open: ["Shiver me timbers!", "Ahoy, matey!", "Blimey!", "Yo ho ho!", "By Blackbeard's beard!", "Avast ye landlubbers!"],
        mid: [
          "That be the finest buried treasure ever dropped in Davy Jones' porcelain locker!",
          "A mighty cannonball worthy of the Seven Seas—solid as a ship's mast!",
          "Behold a kraken-sized marvel rising from the deep blue bowl!",
          "Smooth sailing, crisp form, and zero mutiny in the bowels!",
          "That's a treasure map worth framing right inside the captain's cabin!",
          "A five-star buccaneer claiming the weekly booty with fearless swagger!",
        ],
        close: [
          "Hoist the Golden Plunger! Arrr!",
          "Ten gold doubloons to this scallywag!",
          "Pour the rum and fire the cannons!",
          "King of the Porcelain Sea!",
          "Steady as she goes, champion!",
          "No plank-walking for you today, legend!",
        ],
      },
      noir: {
        open: ["It was a rainy Tuesday.", "Listen up, kid.", "No alibi, no splash.", "The city never sleeps.", "Case closed.", "Dark night, bold drop."],
        mid: [
          "I've worked this beat for twenty years and never seen a silhouette that guilty of greatness.",
          "Every clue pointed to midnight tacos, yet the execution stayed ice-cold and clean.",
          "It dropped into the bowl quiet, left a legend behind, and vanished before the fan kicked on.",
          "In a town full of fakes, this specimen was the real deal—dense, bold, and unapologetic.",
          "The coffee was black, the fiber was high, and the evidence spoke for itself.",
          "I lit a match, stared at the scorecard, and knew we had a prime suspect for #1.",
        ],
        close: [
          "Some mysteries deserve a trophy.",
          "Guilty on all counts of pure perfection.",
          "Another legend written in the neon shadows.",
          "Book 'em—straight to the Hall of Fame.",
          "No witnesses, no regrets.",
          "That's just how the porcelain crumbles, sweetheart.",
        ],
      },
    },
    es: {
      ramsay: {
        open: ["¡BRUTAL!", "¡MIRA ESA PRESENTACIÓN!", "¡ESPECTACULAR!", "¡DESPIERTA!", "¡POR FIN!", "¡MADRE MÍA!"],
        mid: [
          "¡ESTO sí es fibra con estrella Michelin!",
          "Geometría nítida, actitud valiente y cero excusas.",
          "Solo la presentación ya deja en ridículo a media liga.",
          "Ambición pura combinada con disciplina absoluta en porcelana.",
          "Mira esa textura: firme, valiente y en su punto exacto.",
          "Emplatado de cinco estrellas sin una sola salpicadura.",
        ],
        close: [
          "¡Enmárcalo y seguimos!",
          "Cinco estrellas... ¡pero no te confíes!",
          "¡Sí, chef! Material de campeón.",
          "¡Cero salpicaduras, máximo respeto!",
          "¡Directo al menú degustación!",
          "¡Lo mejor que he visto en este baño toda la semana!",
        ],
      },
      karen: {
        open: ["¡Perdona?!", "¡Inaceptable!!", "¡Estoy TEMBLANDO!", "¡Un momento!", "¿Tienes permiso?!", "¡Quiero al ENCARGADO!"],
        mid: [
          "Iba a poner una reseña de 1 estrella, pero admito que la simetría es impecable.",
          "Voy a llamar al presidente de la comunidad... aunque la forma es sorprendentemente buena.",
          "¡Esto es un baño FAMILIAR! Qué descaro, pero respeto semejante compromiso.",
          "Le hago foto ahora mismo para el grupo de WhatsApp del barrio.",
          "Nadie me avisó de este volumen, y aun así está más ordenado que el jardín de mi vecino.",
          "¿Te has lavado las manos?! Vale, buena ejecución, pasa SOLO por esta vez.",
        ],
        close: [
          "4.5 estrellas, ¡y te sigo vigilando!",
          "Quedas avisado... ¡y muy bien puntuado!",
          "¡Mi marido se va a enterar de esta tarjeta!",
          "Hoy lo dejo pasar, pero la próxima pon un cartel.",
          "Sinceramente, mejor que medio vecindario.",
          "Buena nota, sí, ¡pero igual dejo una queja formal!",
        ],
      },
      attenborough: {
        open: ["Contemplad.", "Extraordinario.", "Silencio...", "Observad de cerca.", "Amanece.", "Asombroso."],
        mid: [
          "Aquí, en su sereno hábitat de porcelana, emerge un raro espécimen alfa.",
          "Contra todo pronóstico dietético, la naturaleza esculpe una obra de dignidad eterna.",
          "Gravedad, cafeína y paciencia se unen en un ritual matutino ancestral.",
          "Notad la calma bajo la superficie: un triunfo evolutivo indiscutible.",
          "Pocos exploradores presencian semejante armonía cilíndrica en estado puro.",
          "Siglos de evolución digestiva culminan en este fugaz instante.",
        ],
        close: [
          "Pronto volverá al gran ciclo de las tuberías.",
          "Una victoria magnífica del mundo natural.",
          "La naturaleza nos deja sin palabras una vez más.",
          "Una joya indiscutible de la sabana de porcelana.",
          "Un capítulo inolvidable en la historia de la vida.",
          "Silencioso, majestuoso y digno de campeonato.",
        ],
      },
      sports: {
        open: ["¡INCREÍBLE!!", "¡PARAD TODO!!", "¡GOOOOOLAZO!!", "¡HISTÓRICO!!", "¡DESDE FUERA DEL ÁREA!!", "¡QUÉ JUGADA!!"],
        mid: [
          "¡Técnica de manual, timing perfecto y directo al resumen de las mejores jugadas!",
          "¡Ni una gota fuera de sitio: grandeza atlética pura en la Arena de Porcelana!",
          "¡Lo dejó todo en la cerámica esta noche con un remate de campeón!",
          "¡Tiembla el estadio! ¡Podría ser la entrega más valiente de toda la temporada!",
          "¡Sin necesidad de VAR: aterrizaje limpio, presencia brutal y sangre fría!",
          "¡Remontada en el descuento con ADN puro de campeón!",
        ],
        close: [
          "¡El estadio se viene abajo!",
          "¡Directo al Salón de la Fama!",
          "¡MVP indiscutible de la semana!",
          "¡Los jueces aplauden de pie!",
          "¡Repetición en bucle toda la noche!",
          "¡Dadle el Desatascador de Oro ya mismo!",
        ],
      },
      art_critic: {
        open: ["Magnifique.", "¡Bravissimo!", "Exquisito.", "Sublime.", "Qué osadía.", "Asombroso."],
        mid: [
          "Una audaz meditación posmoderna sobre el café, la gravedad y la porcelana.",
          "El espacio negativo sobre cerámica blanca evoca al primer Picasso, con más fibra.",
          "Brutalista pero tierno: refleja la lucha interior entre la ensalada y los tacos.",
          "Fíjense en el claroscuro y la silueta valiente: digestión digna de museo.",
          "Un rechazo provocador al conformismo con una paleta terrosa magistral.",
          "Uno casi llora ante semejante vulnerabilidad escultórica vanguardista.",
        ],
        close: [
          "En subasta pagarían millones... detrás de un cristal muy grueso.",
          "¡Digno del Museo del Prado!",
          "Un visionario generacional del arte cerámico.",
          "Cinco estrellas desde París, mon ami.",
          "Simplemente inolvidable.",
          "El mundo del arte hablará de esto durante décadas.",
        ],
      },
      grandma: {
        open: ["¡Ay mi vida!", "¡Cariño!", "¡Madre mía!", "¡Qué tesoro!", "¡Mira mi niño!", "¡Qué maravilla!"],
        mid: [
          "¡Qué obra más sanita! La abuela está orgullosísima de ti.",
          "¡Igualito que tu abuelo en 1974: pura regularidad de campeón!",
          "¡Mira qué apañado y limpio! Se nota que estás comiendo verdurita.",
          "¡Qué barriguita más fuerte! Ahora ven a comerte dos platos de cocido.",
          "Bebe mucha agüita y ponte una rebeca no cojas frío en el baño.",
          "¡Esta puntuación la imprimo y la cuelgo en la nevera con un imán!",
        ],
        close: [
          "¡Toma una galleta, te la has ganado!",
          "¡Dile a tus amigos que la abuela dice que eres el #1!",
          "¡Besos enormes y sobresaliente de la yaya!",
          "Mañana un poquito más de brócoli y ganas la liga entera.",
          "¡Eres el campeón más guapo del mundo!",
          "¡Y no te olvides de llamar a tu abuela!",
        ],
      },
      cowboy: {
        open: ["¡Yeehaw, forastero!", "¡Arre, vaquero!", "¡Sujeta el caballo!", "¡Mediodía en el salón!", "¡Ensilla el potro!", "¡Caramba!"],
        mid: [
          "¡Ese es el depósito más grande al oeste del Río Grande!",
          "¡Desenfundaste el más rápido y sin una gota en las botas!",
          "Pura bravura de la frontera: firme como un roble y el doble de audaz.",
          "He cabalgado siete condados y jamás vi una huella así.",
          "¡Aguantó los ocho segundos del rodeo y clavó el aterrizaje!",
          "¡El sheriff acaba de clavar una estrella de oro en esta tarjeta!",
        ],
        close: [
          "¡Me quito el sombrero, vaquero!",
          "¡Tocad la campana, llegó una nueva leyenda!",
          "¡Cabalga hacia el atardecer, campeón!",
          "¡La mejor puntería del Salvaje Oeste!",
          "¡Servid zarzaparrilla para esta leyenda!",
          "¡Así se conquistó la porcelana!",
        ],
      },
      alien: {
        open: ["Fascinante.", "Bitácora 402:", "¡Avisad a la Nave Nodriza!", "Bio-escáner listo.", "¡Extraordinario!", "Saludos, terrícola."],
        mid: [
          "El humano ha creado una escultura orgánica de alta densidad sin antigravedad.",
          "Nuestros sensores detectan cafeína, legumbres y ambición terrestre sin miedo.",
          "La integridad estructural supera al 94% de los mamíferos de esta galaxia.",
          "La propulsión digestiva humana sigue desconcertando al Consejo Galáctico.",
          "¡Geometría de carbono notable! En Marte aplauden con seis tentáculos.",
          "La telemetría confirma hidratación óptima y fibra heroica.",
        ],
        close: [
          "Espécimen aprobado para el Archivo Intergaláctico.",
          "Subiendo el nivel de amenaza campeona de la Tierra.",
          "Transmitiendo puntuación a Andrómeda ahora mismo.",
          "Vinimos en paz, pero nos marchamos muy impresionados.",
          "Tu especie ha ganado 10.000 créditos galácticos.",
          "¡Teletransportad esta obra al ranking ya!",
        ],
      },
      pirate: {
        open: ["¡Mil rayos!", "¡Ahoy, grumete!", "¡Al abordaje!", "¡Yo ho ho!", "¡Por Barbanegra!", "¡A la vista!"],
        mid: [
          "¡Es el mejor tesoro jamás caído en el cofre de porcelana de Davy Jones!",
          "¡Un cañonazo digno de los Siete Mares, firme como el mástil de un galeón!",
          "¡Una bestia digna del Kraken emerge de las profundidades!",
          "¡Viento en popa, forma impecable y cero motines en la tripulación!",
          "¡Este mapa del tesoro merece colgarse en el camarote del capitán!",
          "¡Un bucanero cinco estrellas reclamando el botín semanal!",
        ],
        close: [
          "¡Izad el Desatascador de Oro! ¡Arrr!",
          "¡Diez doblones de oro para este corsario!",
          "¡Servid el ron y disparad los cañones!",
          "¡Rey del Mar de Porcelana!",
          "¡Viento en popa, campeón!",
          "¡Hoy nadie camina por la tabla, leyenda!",
        ],
      },
      noir: {
        open: ["Era un martes lluvioso.", "Escucha, chico.", "Sin coartada.", "La ciudad nunca duerme.", "Caso cerrado.", "Noche oscura."],
        mid: [
          "Llevo veinte años en este oficio y nunca vi una silueta tan culpable de grandeza.",
          "Todas las pistas apuntaban a tacos de madrugada, pero la ejecución fue impecable.",
          "Cayó en silencio, dejó una leyenda atrás y desapareció antes del extractor.",
          "En una ciudad llena de farsantes, este ejemplar era auténtico y valiente.",
          "El café estaba cargado, la fibra era alta y las pruebas hablaban solas.",
          "Miré la puntuación bajo el neón y supe que teníamos sospechoso para el #1.",
        ],
        close: [
          "Algunos misterios merecen un trofeo.",
          "Culpable de perfección absoluta.",
          "Otra leyenda escrita en las sombras.",
          "Directo al Salón de la Fama.",
          "Sin testigos, sin remordimientos.",
          "Así rueda la porcelana, cariño.",
        ],
      },
    },
  };

  function pick(arr, seed) {
    if (seed !== undefined) return arr[Math.abs(seed) % arr.length];
    let r = Math.random();
    try {
      const a = new Uint32Array(1);
      (window.crypto || crypto).getRandomValues(a);
      r = a[0] / 4294967296;
    } catch (_) {}
    return arr[Math.floor(r * arr.length)];
  }

  // Recent combinatorial combos persist across reloads/app restarts, so the
  // same combos cannot cycle back every time the app is reopened.
  const _recentGen = (() => {
    try { return JSON.parse(localStorage.getItem("rb_comedy_recent_v2") || "{}") || {}; }
    catch (_) { return {}; }
  })();
  function rememberGen(key, value, combo) {
    const r = _recentGen[key] || (_recentGen[key] = []);
    r.push(combo || value);
    if (r.length > 20) r.splice(0, r.length - 20);
    try { localStorage.setItem("rb_comedy_recent_v2", JSON.stringify(_recentGen)); } catch (_) {}
  }
  function wasRecent(key, combo) {
    return (_recentGen[key] || []).includes(combo);
  }

  function makeRandomTitle(lang, division) {
    const d = division === "fart" ? "fart" : "poop";
    const l = (TITLE_PARTS[lang] && TITLE_PARTS[lang][d]) ? lang : "en";
    const p = TITLE_PARTS[l][d];
    let out = "", combo = "";
    for (let i = 0; i < 40; i++) {
      const a = pick(p.adj), n = pick(p.noun), suf = pick(p.suffix);
      combo = `${a}|${n}`;
      out = `${a} ${n}${suf}`.trim();
      if (!wasRecent(`${l}_${d}_t`, combo)) break;
    }
    rememberGen(`${l}_${d}_t`, out, combo);
    return out;
  }

  function makeRandomCaption(lang, division) {
    const d = division === "fart" ? "fart" : "poop";
    const l = (CAPTION_PARTS[lang] && CAPTION_PARTS[lang][d]) ? lang : "en";
    const p = CAPTION_PARTS[l][d];
    let out = "", combo = "";
    for (let i = 0; i < 40; i++) {
      const f = pick(p.fuel), pu = pick(p.punch);
      combo = `${f}|${pu}`;
      out = `${f} ${pu}`;
      if (!wasRecent(`${l}_${d}_c`, combo)) break;
    }
    rememberGen(`${l}_${d}_c`, out, combo);
    return out;
  }

  function makeJudgeComment(persona, lang, digest) {
    const l = lang === "es" ? "es" : "en";
    const bank = (JUDGE_COMBOS[l] && JUDGE_COMBOS[l][persona]) || JUDGE_COMBOS[l].sports;
    const o = pick(bank.open, digest[13] + digest[14]);
    const m = pick(bank.mid, digest[15] + digest[16]);
    const c = pick(bank.close, digest[17] + digest[18]);
    return `${o} ${m} ${c}`;
  }

  // Index-matched bidirectional translator for ALL combinatorial judge reviews, titles, captions & registered classic banks
  let _extraBanks = {};
  function registerBanks(banks) {
    _extraBanks = { ..._extraBanks, ...banks };
  }

  function translateText(body, targetLang) {
    const LANGS7 = ["en", "es", "it", "ru", "pt", "de", "fr"];
    const target = LANGS7.includes(targetLang) ? targetLang : "en";
    // 0) Aligned expansion pack: classic titles/captions + combinatorial parts, any pair of the 7 languages.
    for (const srcLang of LANGS7) {
      if (srcLang === target) continue;
      const fe = _extraBanks && _extraBanks.FUNNY_EXTRA;
      if (fe && fe[srcLang] && fe[target]) {
        for (const field of ["titles", "captions"]) {
          const idx = (fe[srcLang][field] || []).indexOf(body);
          if (idx !== -1 && fe[target][field] && fe[target][field][idx]) return fe[target][field][idx];
        }
      }
      const sx = EXTRA_FART[srcLang], tx = EXTRA_FART[target];
      if (sx && tx) {
        for (let fi = 0; fi < sx.fuel.length; fi++) {
          if (!body.startsWith(sx.fuel[fi] + " ")) continue;
          const rest = body.slice(sx.fuel[fi].length + 1);
          const pi = sx.punch.indexOf(rest);
          if (pi !== -1) return `${tx.fuel[fi]} ${tx.punch[pi]}`;
        }
        for (let ai = 0; ai < sx.adj.length; ai++) {
          if (!body.startsWith(sx.adj[ai] + " ")) continue;
          const rest = body.slice(sx.adj[ai].length + 1);
          for (let ni = 0; ni < sx.noun.length; ni++) {
            if (!rest.startsWith(sx.noun[ni])) continue;
            const tail = rest.slice(sx.noun[ni].length);
            const si = sx.suffix.indexOf(tail);
            if (si !== -1) return `${tx.adj[ai]} ${tx.noun[ni]}${tx.suffix[si] || ""}`.trim();
          }
        }
      }
    }
    if (target !== "en" && target !== "es") return null;
    const tgt = target;
    const src = tgt === "es" ? "en" : "es";

    // 1) Check registered index-aligned banks (PERSONA_LINES, FART_LINES, POOP_AWARDS, FART_AWARDS, FUNNY_IDEAS)
    if (_extraBanks) {
      const { PERSONA_LINES, FART_LINES, POOP_AWARDS, FART_AWARDS, FUNNY_IDEAS } = _extraBanks;
      if (PERSONA_LINES && PERSONA_LINES[src] && PERSONA_LINES[tgt]) {
        for (const p of Object.keys(PERSONA_LINES[src])) {
          const sArr = PERSONA_LINES[src][p] || [];
          const tArr = PERSONA_LINES[tgt][p] || [];
          const idx = sArr.indexOf(body);
          if (idx !== -1 && tArr[idx]) return tArr[idx];
        }
      }
      for (const bank of [FART_LINES, POOP_AWARDS, FART_AWARDS]) {
        if (bank && bank[src] && bank[tgt]) {
          const idx = bank[src].indexOf(body);
          if (idx !== -1 && bank[tgt][idx]) return bank[tgt][idx];
        }
      }
      if (FUNNY_IDEAS && FUNNY_IDEAS[src] && FUNNY_IDEAS[tgt]) {
        for (const div of ["poop", "fart"]) {
          for (const field of ["titles", "captions"]) {
            const sArr = (FUNNY_IDEAS[src][div] && FUNNY_IDEAS[src][div][field]) || [];
            const tArr = (FUNNY_IDEAS[tgt][div] && FUNNY_IDEAS[tgt][div][field]) || [];
            const idx = sArr.indexOf(body);
            if (idx !== -1 && tArr[idx]) return tArr[idx];
          }
        }
      }
    }

    // 2) Check combinatorial CAPTION_PARTS (fuel + " " + punch)
    for (const div of ["poop", "fart"]) {
      const sc = CAPTION_PARTS[src][div];
      const tc = CAPTION_PARTS[tgt][div];
      for (let fi = 0; fi < sc.fuel.length; fi++) {
        if (!body.startsWith(sc.fuel[fi] + " ")) continue;
        const rest = body.slice(sc.fuel[fi].length + 1);
        const pi = sc.punch.indexOf(rest);
        if (pi !== -1 && tc.fuel[fi] && tc.punch[pi]) {
          return `${tc.fuel[fi]} ${tc.punch[pi]}`;
        }
      }
    }

    // 3) Check combinatorial TITLE_PARTS (adj + " " + noun + suffix)
    for (const div of ["poop", "fart"]) {
      const st = TITLE_PARTS[src][div];
      const tt = TITLE_PARTS[tgt][div];
      for (let ai = 0; ai < st.adj.length; ai++) {
        if (!body.startsWith(st.adj[ai] + " ")) continue;
        const rest = body.slice(st.adj[ai].length + 1);
        for (let ni = 0; ni < st.noun.length; ni++) {
          if (!rest.startsWith(st.noun[ni])) continue;
          const tail = rest.slice(st.noun[ni].length);
          const si = st.suffix.indexOf(tail);
          if (si !== -1 && tt.adj[ai] && tt.noun[ni] !== undefined) {
            return `${tt.adj[ai]} ${tt.noun[ni]}${tt.suffix[si] || ""}`.trim();
          }
        }
      }
    }

    // 4) Check all 2,160+ combinatorial JUDGE_COMBOS (open + mid + close)
    const srcCombos = JUDGE_COMBOS[src];
    const tgtCombos = JUDGE_COMBOS[tgt];
    for (const p of Object.keys(srcCombos)) {
      const sb = srcCombos[p];
      const tb = tgtCombos[p];
      if (!tb) continue;
      for (let oi = 0; oi < sb.open.length; oi++) {
        const op = sb.open[oi];
        if (!body.startsWith(op + " ")) continue;
        const rest = body.slice(op.length + 1);
        for (let mi = 0; mi < sb.mid.length; mi++) {
          const md = sb.mid[mi];
          if (!rest.startsWith(md + " ")) continue;
          const tail = rest.slice(md.length + 1);
          const ci = sb.close.indexOf(tail);
          if (ci !== -1 && tb.open[oi] && tb.mid[mi] && tb.close[ci]) {
            return `${tb.open[oi]} ${tb.mid[mi]} ${tb.close[ci]}`;
          }
        }
      }
    }
    return null;
  }

  return {
    makeRandomTitle,
    makeRandomCaption,
    makeJudgeComment,
    registerBanks,
    translateText,
  };
})();
