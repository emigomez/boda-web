const imagePath = (filename) => `${import.meta.env.BASE_URL}${filename}`;

export const wedding = {
  couple: "Camila 🤍 Emilio",
  bride: "Camila",
  groom: "Emilio",
  dateISO: "2027-07-03T19:00:00+02:00",
  displayDate: "3 de julio de 2027",
  intro: "¡Nos casamos!... y queremos que estés ahí para celebrarlo con nosotros.",
  story: {
    milestones: [
      { year: "Hace 7 años", title: "Todo empezó", text: "Nos conocimos y, casi sin darnos cuenta, empezamos a llenar la vida de planes, conversaciones y ganas de seguir descubriéndonos." },
      { year: "Hace 5 años", title: "Hacer hogar", text: "Nos independizamos juntos, vivimos muchas experiencias y aprendimos que hogar no es una dirección: es la persona con la que vuelves y todo lo que construís en común." },
      { year: "Hace 1 año", title: "Nuestro lugar", text: "Con el apoyo enorme de nuestras familias, conseguimos comprarnos nuestro piso. Un espacio propio para seguir creciendo." },
      { year: "Hoy", title: "Una familia de cinco", text: "Kora, Ekko y Maki completan el equipo." }
    ],
    photos: [
      { src: imagePath("nosotros-costa.jpg"), alt: "Camila y Emilio junto al mar", caption: "Perdernos para encontrarnos" },
      { src: imagePath("nosotros-venecia.jpg"), alt: "Camila y Emilio viajando por una ciudad", caption: "Viajar siempre juntos" },
      { src: imagePath("nosotros-egipto.jpg"), alt: "Camila y Emilio descubriendo un lugar nuevo", caption: "Curiosidad por el mundo" },
      { src: imagePath("nosotros-aventura.jpg"), alt: "Camila y Emilio en una aventura", caption: "Historias que contar" },
      { src: imagePath("nosotros-kora.jpg"), alt: "Camila y Emilio con Kora", caption: "La pedida" }
    ],
  },
  venue: {
    name: "Finca Etxemendi",
    place: "San Agustín del Guadalix, Madrid",
    address: "Ctra. de Colmenar, km 4.200, 28750 San Agustín del Guadalix, Madrid",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Finca+Etxemendi+San+Agustin+del+Guadalix",
    note: "Aquí disfrutaremos de la boda. Celebraremos la ceremonia civil, el cóctel, la cena y la fiesta.",
    natureNote: "Una casa de campo rodeada de árboles, el lugar perfecto para celebrar juntos."
  },
  schedule: [
    { time: "19:00h aprox.", title: "Ceremonia civil", detail: "El comienzo de nuestro gran día", art: "rings" },
    { time: "Después", title: "Cóctel", detail: "Aproximadamente 1 hora y media", art: "glass" },
    { time: "A continuación", title: "Cena", detail: "Compartiremos mesa y celebración", art: "plate" },
    { time: "Después de la cena", title: "Baile y fiesta", detail: "4 horas para bailar juntos", art: "sparkles" }
  ],
  info: [
    { id: "parking", title: "Parking", text: "La finca tiene parking de sobra para todos los invitados."},
    { id: "autobus", title: "Autobús", text: "El autobús estará disponible para ida y vuelta desde:", stops: ["Plaza de Toros de Colmenar Viejo", "Ayuntamiento de Tres Cantos"], detail: "Confirmaremos los horarios más adelante. La vuelta será después de la fiesta, cuando todo termine" },
    { id: "alojamiento", title: "Alojamiento", text: "Nuestra propuesta es el Gran Hostal El Chiscón, en Colmenar Viejo. Nosotros gestionamos la reserva y el pago lo hacéis directamente al llegar.", detail: "Los precios incluyen desayuno.", stops: ["Habitación individual: 45 €", "Habitación doble: 65 €", "Habitación triple: 75 €"], link: "https://granhostalelchiscon.com/" },
    { id: "dresscode", title: "Dress code", text: "Evitad el blanco y los tonos beige." }
  ],
  rsvpDeadline: "31 de mayo de 2027",
  gift: {
    title: "Regalo",
    text: "Vuestra presencia es nuestro mejor regalo. Si además queréis acompañarnos con un detalle, os dejamos aquí los datos de nuestra cuenta.",
    holders: ["Maria Camila Maldonado Jimenez", "Emilio Gómez García"],
    iban: "ES78 2085 9274 4503 3054 1169"
  },
  formEndpoint: "https://script.google.com/macros/s/AKfycbymOjvIgl5I7-Zti0diNIP_nkeubr6UB1rbW8JEaZiz3rm9bm9NkaaiSkG7AwzmNDyoKg/exec"
};