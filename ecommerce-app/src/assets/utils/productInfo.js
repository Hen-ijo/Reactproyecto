export function getNombreBonito(id) {
  const nombres = {
    1: "Pulsera",
    2: "Arito",
    3: "Cadenita",
    4: "Anillo",
    5: "Collar de perlas",
    6: "Tobillera",
    7: "Set de joyas",
    8: "Pulsera de cuero",
    9: "Broche elegante",
    10: "Alhaja brillante",
  }

  return nombres[id] || null; // null si no está
}

export function getDescripcionBonita(id) {
  const descripciones = {
    1: "Pulsera hecha a mano con piedras naturales.",
    2: "Aritos pequeños de plata esterlina.",
    3: "Cadenita de oro con diseño delicado.",
    4: "Anillo ajustable con diseño floral.",
    5: "Collar de perlas finas y naturales.",
    6: "Tobillera tejida ideal para verano.",
    7: "Set completo con anillo, collar y pulsera.",
    8: "Pulsera de cuero trenzado unisex.",
    9: "Broche de diseño vintage y elegante.",
    10: "Alhaja con brillo intenso ideal para fiestas.",
  }

  return descripciones[id] || "";
}
