const BOOKS = [
  {
    "folder": "animales_fantasticos_y_donde_encontrarlos",
    "title": "Animales fantásticos y dónde encontrarlos",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Un recorrido por las criaturas mágicas más fascinantes y peligrosas del mundo mágico.",
    "character": "Rubeus Hagrid",
    "quote": "I shouldn't have said that.",
    "theme": "magic"
  },
  {
    "folder": "beren_y_luthien",
    "title": "Beren y Lúthien",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Beren y Lúthien desafían al mismísimo Morgoth en una historia de amor inmortal y sacrificio.",
    "character": "Galadriel",
    "quote": "Even the smallest person can change the future.",
    "theme": "fantasy"
  },
  {
    "folder": "biblioteca_de_hogwarts",
    "title": "Biblioteca de Hogwarts",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Una recopilación de textos y relatos mágicos inspirados en los libros de la biblioteca de Hogwarts.",
    "character": "Dobby",
    "quote": "Dobby is free.",
    "theme": "magic"
  },
  {
    "folder": "cuentos_inacabados_de_numenor_y_la_tierra_media",
    "title": "Cuentos Inacabados de Númenor y la Tierra Media",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Relatos y fragmentos inéditos amplían la historia de héroes, reinos y secretos de la Tierra Media.",
    "character": "Gollum",
    "quote": "My precious.",
    "theme": "fantasy"
  },
  {
    "folder": "el_hobbit",
    "title": "El Hobbit",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Bilbo Bolsón abandona la comodidad de la Comarca para vivir una aventura repleta de dragones, tesoros y peligros.",
    "character": "Frodo Bolsón",
    "quote": "In a hole in the ground there lived a hobbit.",
    "theme": "fantasy"
  },
  {
    "folder": "el_retorno_del_rey",
    "title": "El Retorno del Rey",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Legolas combate junto a los pueblos libres en la batalla final contra Sauron por el destino de la Tierra Media.",
    "character": "Legolas",
    "quote": "There is always hope.",
    "theme": "fantasy"
  },
  {
    "folder": "el_silmarillion",
    "title": "El Silmarillion",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Las antiguas leyendas de los elfos narran la creación de la Tierra Media y las guerras contra Morgoth.",
    "character": "Gimli",
    "quote": "The light of the Silmarils shall never fade.",
    "theme": "fantasy"
  },
  {
    "folder": "harry_potter_y_el_caliz_de_fuego",
    "title": "Harry Potter y el cáliz de fuego",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "El Torneo de los Tres Magos obliga a Harry a enfrentarse a pruebas mortales mientras Voldemort regresa.",
    "character": "Lord Voldemort",
    "quote": "There is no good and evil.",
    "theme": "magic"
  },
  {
    "folder": "harry_potter_y_el_misterio_del_principe",
    "title": "Harry Potter y el misterio del príncipe",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Severus Snape se convierte en una figura clave mientras Harry descubre oscuros secretos sobre Voldemort.",
    "character": "Severus Snape",
    "quote": "Always.",
    "theme": "magic"
  },
  {
    "folder": "harry_potter_y_el_prisionero_de_azkaban",
    "title": "Harry Potter y el prisionero de Azkaban",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Hermione Granger ayuda a Harry a descubrir la verdad sobre Sirius Black y los secretos del pasado.",
    "character": "Hermione Granger",
    "quote": "Happiness can be found even in the darkest of times.",
    "theme": "magic"
  },
  {
    "folder": "harry_potter_y_las_reliquias_de_la_muerte",
    "title": "Harry Potter y las reliquias de la Muerte",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Harry y sus amigos emprenden una última misión para destruir los Horrocruxes y derrotar a Voldemort.",
    "character": "Severus Snape",
    "quote": "Until the very end.",
    "theme": "magic"
  },
  {
    "folder": "harry_potter_y_la_camara_secreta",
    "title": "Harry Potter y la cámara secreta",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Ron Weasley acompaña a Harry mientras una misteriosa amenaza ataca a los alumnos de Hogwarts.",
    "character": "Ron Weasley",
    "quote": "Fear of a name increases fear of the thing itself.",
    "theme": "magic"
  },
  {
    "folder": "harry_potter_y_la_orden_del_fenix",
    "title": "Harry Potter y la Orden del Fénix",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Albus Dumbledore organiza la resistencia mientras Hogwarts se enfrenta al regreso de Voldemort.",
    "character": "Albus Dumbledore",
    "quote": "We must all face the choice.",
    "theme": "magic"
  },
  {
    "folder": "harry_potter_y_la_piedra_filosofal",
    "title": "Harry Potter y la piedra filosofal",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Harry Potter descubre que es un mago y comienza su primer año en Hogwarts rodeado de secretos y peligros.",
    "character": "Harry Potter",
    "quote": "It does not do to dwell on dreams.",
    "theme": "magic"
  },
  {
    "folder": "las_dos_torres",
    "title": "Las Dos Torres",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Gandalf lidera la resistencia contra las fuerzas de Saruman mientras la Comunidad se fragmenta en plena guerra.",
    "character": "Gandalf",
    "quote": "A wizard is never late.",
    "theme": "fantasy"
  },
  {
    "folder": "la_caida_de_gondolin",
    "title": "La Caída de Gondolin",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "La legendaria ciudad de Gondolin afronta su destrucción en una de las batallas más importantes de la Primera Edad.",
    "character": "Sauron",
    "quote": "The world is changed.",
    "theme": "fantasy"
  },
  {
    "folder": "la_caida_de_numenor",
    "title": "La Caída de Númenor",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "El auge y caída del poderoso reino de Númenor revela la corrupción causada por el ansia de inmortalidad.",
    "character": "Saruman",
    "quote": "Against the power of Mordor there can be no victory.",
    "theme": "fantasy"
  },
  {
    "folder": "la_comunidad_del_anillo",
    "title": "La Comunidad del Anillo",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Aragorn acompaña a Frodo en una peligrosa misión destinada a destruir el Anillo Único antes de que Sauron domine la Tierra Media.",
    "character": "Aragorn",
    "quote": "Not all those who wander are lost.",
    "theme": "fantasy"
  },
  {
    "folder": "la_naturaleza_de_la_tierra_media",
    "title": "La Naturaleza de la Tierra Media",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "Una recopilación de textos y reflexiones que profundizan en la creación del universo de Tolkien.",
    "character": "Sam Gamyi",
    "quote": "There’s some good in this world.",
    "theme": "fantasy"
  },
  {
    "folder": "los_cuentos_de_beedle_el_bardo",
    "title": "Los cuentos de Beedle el Bardo",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "Historias y leyendas mágicas transmitidas durante generaciones entre los magos.",
    "character": "Sirius Black",
    "quote": "The ones that love us never really leave us.",
    "theme": "magic"
  },
  {
    "folder": "los_hijos_de_hurin",
    "title": "Los Hijos de Húrin",
    "author": "J.R.R. Tolkien",
    "saga": "La Tierra Media",
    "synopsis": "La tragedia de Túrin Turambar se convierte en una de las historias más oscuras y épicas de la Primera Edad.",
    "character": "Elrond",
    "quote": "The shadow is only a passing thing.",
    "theme": "fantasy"
  },
  {
    "folder": "metro_2033",
    "title": "Metro 2033",
    "author": "Dmitry Glukhovsky",
    "saga": "Metro",
    "synopsis": "En las ruinas del metro de Moscú, Artyom deberá atravesar túneles infestados de peligros para salvar a la humanidad.",
    "character": "Artyom",
    "quote": "If it's hostile, you kill it.",
    "theme": "scifi"
  },
  {
    "folder": "metro_2034",
    "title": "Metro 2034",
    "author": "Dmitry Glukhovsky",
    "saga": "Metro",
    "synopsis": "Artyom regresa a los túneles del metro en una lucha desesperada por la supervivencia en un mundo devastado.",
    "character": "Artyom",
    "quote": "The dark ones are watching.",
    "theme": "scifi"
  },
  {
    "folder": "metro_2035",
    "title": "Metro 2035",
    "author": "Dmitry Glukhovsky",
    "saga": "Metro",
    "synopsis": "Hunter deberá descubrir la verdad oculta tras el aislamiento del metro mientras la humanidad se consume lentamente.",
    "character": "Hunter",
    "quote": "Hope dies underground.",
    "theme": "scifi"
  },
  {
    "folder": "quidditch_a_traves_de_los_siglos",
    "title": "Quidditch a través de los siglos",
    "author": "J.K. Rowling",
    "saga": "Harry Potter",
    "synopsis": "La historia completa del deporte más popular del mundo mágico y sus equipos legendarios.",
    "character": "Minerva McGonagall",
    "quote": "Have a biscuit, Potter.",
    "theme": "magic"
  }
];