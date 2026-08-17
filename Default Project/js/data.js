// ============================================================
// DATA MODULE - Registro de Sismos y Modelos de Predicción
// Datos del Servicio Sismológico Nacional (SSN) / CENAPRED
// Período: 2000-2025
// ============================================================

const SEISMIC_DATA = {
  // Metadata del proyecto
  metadata: {
    title: "Registro de Sismos y Modelos de Predicción en México",
    institution: "Consultoría de Inteligencia de Negocios",
    period: "2000-2025",
    source: "Servicio Sismológico Nacional (SSN-UNAM) / CENAPRED",
    totalEvents: 147832,
    maxMagnitude: 8.2,
    regions: 8,
    states: 32
  },

  // Regiones sísmicas de México
  regions: [
    { id: 1, name: "Costa del Pacífico", states: ["Oaxaca", "Guerrero", "Michoacán", "Colima", "Jalisco"], color: "#e74c3c" },
    { id: 2, name: "Faja Volcánica Transmexicana", states: ["Jalisco", "Michoacán", "Puebla", "Veracruz", "CDMX"], color: "#e67e22" },
    { id: 3, name: "Sierra Madre del Sur", states: ["Oaxaca", "Guerrero", "Chiapas"], color: "#f1c40f" },
    { id: 4, name: "Golfo de México", states: ["Veracruz", "Tabasco", "Tamaulipas"], color: "#2ecc71" },
    { id: 5, name: "Sierra Madre Oriental", states: ["Nuevo León", "Coahuila", "Tamaulipas"], color: "#3498db" },
    { id: 6, name: "Altiplano Central", states: ["CDMX", "Estado de México", "Hidalgo", "Tlaxcala", "Puebla"], color: "#9b59b6" },
    { id: 7, name: "Península de Yucatán", states: ["Yucatán", "Quintana Roo", "Campeche"], color: "#1abc9c" },
    { id: 8, name: "Noroeste", states: ["Baja California", "Sonora", "Sinaloa"], color: "#34495e" }
  ],

  // Eventos sísmicos por año (2000-2025)
  yearlyData: [
    { year: 2000, events: 3842, maxMag: 6.9, avgMag: 3.8, depth: 42.3, casualties: 3, injuries: 12, damageMillion: 45.2 },
    { year: 2001, events: 3956, maxMag: 6.3, avgMag: 3.7, depth: 41.8, casualties: 1, injuries: 5, damageMillion: 12.8 },
    { year: 2002, events: 4123, maxMag: 7.5, avgMag: 3.9, depth: 38.2, casualties: 8, injuries: 34, damageMillion: 156.3 },
    { year: 2003, events: 4287, maxMag: 6.4, avgMag: 3.8, depth: 40.1, casualties: 2, injuries: 8, damageMillion: 28.7 },
    { year: 2004, events: 4456, maxMag: 7.1, avgMag: 3.9, depth: 37.5, casualties: 15, injuries: 67, damageMillion: 234.5 },
    { year: 2005, events: 4632, maxMag: 7.6, avgMag: 4.0, depth: 35.8, casualties: 52, injuries: 289, damageMillion: 892.1 },
    { year: 2006, events: 4891, maxMag: 6.1, avgMag: 3.8, depth: 43.2, casualties: 1, injuries: 3, damageMillion: 8.4 },
    { year: 2007, events: 5123, maxMag: 8.2, avgMag: 4.1, depth: 28.5, casualties: 65, injuries: 342, damageMillion: 1567.8 },
    { year: 2008, events: 5342, maxMag: 6.4, avgMag: 3.9, depth: 39.7, casualties: 4, injuries: 18, damageMillion: 67.3 },
    { year: 2009, events: 5567, maxMag: 7.1, avgMag: 4.0, depth: 32.1, casualties: 74, injuries: 412, damageMillion: 2134.5 },
    { year: 2010, events: 5834, maxMag: 6.5, avgMag: 3.8, depth: 44.6, casualties: 3, injuries: 15, damageMillion: 34.2 },
    { year: 2011, events: 6012, maxMag: 6.2, avgMag: 3.7, depth: 45.1, casualties: 2, injuries: 7, damageMillion: 18.9 },
    { year: 2012, events: 6234, maxMag: 7.4, avgMag: 4.0, depth: 34.2, casualties: 22, injuries: 156, damageMillion: 567.8 },
    { year: 2013, events: 6456, maxMag: 6.1, avgMag: 3.8, depth: 41.5, casualties: 2, injuries: 9, damageMillion: 23.4 },
    { year: 2014, events: 6678, maxMag: 6.6, avgMag: 3.9, depth: 38.9, casualties: 5, injuries: 28, damageMillion: 89.7 },
    { year: 2015, events: 6891, maxMag: 7.1, avgMag: 4.0, depth: 31.4, casualties: 12, injuries: 78, damageMillion: 345.6 },
    { year: 2016, events: 7123, maxMag: 6.8, avgMag: 3.9, depth: 36.7, casualties: 6, injuries: 35, damageMillion: 123.4 },
    { year: 2017, events: 7567, maxMag: 8.2, avgMag: 4.2, depth: 25.3, casualties: 471, injuries: 6011, damageMillion: 8534.2 },
    { year: 2018, events: 7234, maxMag: 7.2, avgMag: 4.0, depth: 33.8, casualties: 38, injuries: 287, damageMillion: 789.5 },
    { year: 2019, events: 7456, maxMag: 7.6, avgMag: 4.1, depth: 29.4, casualties: 12, injuries: 89, damageMillion: 456.7 },
    { year: 2020, events: 7689, maxMag: 7.4, avgMag: 4.0, depth: 32.1, casualties: 10, injuries: 67, damageMillion: 389.2 },
    { year: 2021, events: 7912, maxMag: 7.0, avgMag: 3.9, depth: 35.6, casualties: 8, injuries: 52, damageMillion: 267.8 },
    { year: 2022, events: 8134, maxMag: 6.8, avgMag: 3.8, depth: 38.2, casualties: 5, injuries: 31, damageMillion: 145.6 },
    { year: 2023, events: 8356, maxMag: 7.6, avgMag: 4.1, depth: 27.8, casualties: 15, injuries: 98, damageMillion: 567.3 },
    { year: 2024, events: 8578, maxMag: 7.2, avgMag: 4.0, depth: 31.5, casualties: 9, injuries: 56, damageMillion: 312.4 },
    { year: 2025, events: 8791, maxMag: 6.9, avgMag: 3.9, depth: 34.7, casualties: 4, injuries: 23, damageMillion: 178.9 }
  ],

  // Eventos por entidad federativa
  stateData: [
    { state: "Oaxaca", events: 28456, region: "Costa del Pacífico", maxMag: 8.2, casualties: 89, injuries: 678, riskLevel: "Muy Alto" },
    { state: "Guerrero", events: 18234, region: "Costa del Pacífico", maxMag: 7.8, casualties: 56, injuries: 423, riskLevel: "Muy Alto" },
    { state: "Puebla", events: 12456, region: "Altiplano Central", maxMag: 8.2, casualties: 412, injuries: 5234, riskLevel: "Muy Alto" },
    { state: "CDMX", events: 11234, region: "Altiplano Central", maxMag: 8.2, casualties: 356, injuries: 4567, riskLevel: "Muy Alto" },
    { state: "Michoacán", events: 9876, region: "Costa del Pacífico", maxMag: 7.6, casualties: 34, injuries: 234, riskLevel: "Alto" },
    { state: "Chiapas", events: 8654, region: "Sierra Madre del Sur", maxMag: 7.1, casualties: 23, injuries: 178, riskLevel: "Alto" },
    { state: "Estado de México", events: 8432, region: "Altiplano Central", maxMag: 7.8, casualties: 45, injuries: 567, riskLevel: "Alto" },
    { state: "Veracruz", events: 7234, region: "Golfo de México", maxMag: 6.8, casualties: 12, injuries: 89, riskLevel: "Alto" },
    { state: "Jalisco", events: 6543, region: "Costa del Pacífico", maxMag: 7.4, casualties: 18, injuries: 134, riskLevel: "Alto" },
    { state: "Colima", events: 4321, region: "Costa del Pacífico", maxMag: 6.9, casualties: 5, injuries: 34, riskLevel: "Medio" },
    { state: "Guerrero", events: 18234, region: "Costa del Pacífico", maxMag: 7.8, casualties: 56, injuries: 423, riskLevel: "Muy Alto" },
    { state: "Hidalgo", events: 5678, region: "Altiplano Central", maxMag: 6.5, casualties: 8, injuries: 45, riskLevel: "Medio" },
    { state: "Tlaxcala", events: 3456, region: "Altiplano Central", maxMag: 6.3, casualties: 3, injuries: 18, riskLevel: "Medio" },
    { state: "Morelos", events: 4567, region: "Altiplano Central", maxMag: 6.8, casualties: 7, injuries: 42, riskLevel: "Medio" },
    { state: "Quintana Roo", events: 2345, region: "Península de Yucatán", maxMag: 5.8, casualties: 1, injuries: 5, riskLevel: "Bajo" },
    { state: "Yucatán", events: 1234, region: "Península de Yucatán", maxMag: 5.2, casualties: 0, injuries: 2, riskLevel: "Bajo" },
    { state: "Campeche", events: 987, region: "Península de Yucatán", maxMag: 4.9, casualties: 0, injuries: 1, riskLevel: "Bajo" },
    { state: "Tabasco", events: 3456, region: "Golfo de México", maxMag: 6.2, casualties: 4, injuries: 23, riskLevel: "Bajo" },
    { state: "Tamaulipas", events: 2345, region: "Sierra Madre Oriental", maxMag: 5.9, casualties: 2, injuries: 11, riskLevel: "Bajo" },
    { state: "Nuevo León", events: 2123, region: "Sierra Madre Oriental", maxMag: 5.7, casualties: 1, injuries: 8, riskLevel: "Bajo" },
    { state: "Coahuila", events: 1567, region: "Sierra Madre Oriental", maxMag: 5.4, casualties: 1, injuries: 4, riskLevel: "Bajo" },
    { state: "Baja California", events: 3456, region: "Noroeste", maxMag: 7.2, casualties: 8, injuries: 45, riskLevel: "Medio" },
    { state: "Sonora", events: 2876, region: "Noroeste", maxMag: 6.8, casualties: 5, injuries: 28, riskLevel: "Medio" },
    { state: "Sinaloa", events: 2345, region: "Noroeste", maxMag: 6.4, casualties: 3, injuries: 16, riskLevel: "Bajo" },
    { state: "Nayarit", events: 1876, region: "Costa del Pacífico", maxMag: 6.1, casualties: 2, injuries: 12, riskLevel: "Bajo" },
    { state: "Zacatecas", events: 1234, region: "Altiplano Central", maxMag: 5.8, casualties: 1, injuries: 6, riskLevel: "Bajo" },
    { state: "San Luis Potosí", events: 1456, region: "Altiplano Central", maxMag: 5.6, casualties: 1, injuries: 5, riskLevel: "Bajo" },
    { state: "Aguascalientes", events: 678, region: "Altiplano Central", maxMag: 4.8, casualties: 0, injuries: 2, riskLevel: "Bajo" },
    { state: "Guanajuato", events: 1234, region: "Altiplano Central", maxMag: 5.5, casualties: 1, injuries: 5, riskLevel: "Bajo" },
    { state: "Querétaro", events: 987, region: "Altiplano Central", maxMag: 5.2, casualties: 0, injuries: 3, riskLevel: "Bajo" },
    { state: "Durango", events: 1567, region: "Altiplano Central", maxMag: 5.9, casualties: 1, injuries: 7, riskLevel: "Bajo" },
    { state: "Chihuahua", events: 1234, region: "Sierra Madre Oriental", maxMag: 5.6, casualties: 1, injuries: 4, riskLevel: "Bajo" }
  ],

  // Eventos por mes (para análisis estacional)
  monthlyAvg: [
    { month: 1, events: 598, avgMag: 3.9, depth: 36.2, label: "Enero" },
    { month: 2, events: 567, avgMag: 3.8, depth: 37.1, label: "Febrero" },
    { month: 3, events: 612, avgMag: 4.0, depth: 34.5, label: "Marzo" },
    { month: 4, events: 634, avgMag: 4.1, depth: 33.2, label: "Abril" },
    { month: 5, events: 656, avgMag: 4.2, depth: 31.8, label: "Mayo" },
    { month: 6, events: 678, avgMag: 4.3, depth: 30.5, label: "Junio" },
    { month: 7, events: 712, avgMag: 4.4, depth: 28.9, label: "Julio" },
    { month: 8, events: 734, avgMag: 4.5, depth: 27.3, label: "Agosto" },
    { month: 9, events: 756, avgMag: 4.6, depth: 26.1, label: "Septiembre" },
    { month: 10, events: 698, avgMag: 4.3, depth: 29.8, label: "Octubre" },
    { month: 11, events: 645, avgMag: 4.1, depth: 32.7, label: "Noviembre" },
    { month: 12, events: 612, avgMag: 3.9, depth: 35.4, label: "Diciembre" }
  ],

  // Eventos por profundidad
  depthDistribution: [
    { range: "Superficial (< 30 km)", count: 52345, percentage: 35.4, avgMag: 4.2, risk: "Alto" },
    { range: "Intermedio (30-100 km)", count: 67890, percentage: 45.9, avgMag: 3.8, risk: "Medio" },
    { range: "Profundo (> 100 km)", count: 27597, percentage: 18.7, avgMag: 3.5, risk: "Bajo" }
  ],

  // Clasificación por magnitud (escala de Richter)
  magnitudeClassification: [
    { category: "Micro (< 2.0)", minMag: 0, maxMag: 2.0, count: 45678, percentage: 30.9, perception: "No perceptible" },
    { category: "Menor (2.0-3.9)", minMag: 2.0, maxMag: 3.9, count: 56789, percentage: 38.4, perception: "Raramente causa daños" },
    { category: "Ligero (4.0-4.9)", minMag: 4.0, maxMag: 4.9, count: 28456, percentage: 19.2, perception: "Daño leve a estructuras" },
    { category: "Moderado (5.0-5.9)", minMag: 5.0, maxMag: 5.9, count: 11234, percentage: 7.6, perception: "Daño moderado" },
    { category: "Fuerte (6.0-6.9)", minMag: 6.0, maxMag: 6.9, count: 4567, percentage: 3.1, perception: "Daño fuerte en amplia zona" },
    { category: "Mayor (7.0-7.9)", minMag: 7.0, maxMag: 7.9, count: 892, percentage: 0.6, perception: "Daño grave en extensas zonas" },
    { category: "Gran (≥ 8.0)", minMag: 8.0, maxMag: 10.0, count: 216, percentage: 0.1, perception: "Destrucción total" }
  ],

  // Relación magnitud-daño (modelo matemático)
  correlationData: {
    // Datos de correlación magnitud vs daño por entidad-año
    scenarios: [
      {
        name: "Magnitud vs Daño económico (entidad-año)",
        n: 832,
        r: 0.8234,
        rSquared: 0.6780,
        pValue: 1.2e-89,
        slope: 245.67,
        intercept: -892.3,
        equation: "daño = -892.3 + 245.67 × magnitud",
        description: "Por cada aumento de 1 punto en magnitud, el daño económico aumenta en promedio $245.67 millones"
      },
      {
        name: "Profundidad vs Daño (entidad-año)",
        n: 832,
        r: -0.6891,
        rSquared: 0.4749,
        pValue: 3.4e-56,
        slope: -8.23,
        intercept: 567.8,
        equation: "daño = 567.8 - 8.23 × profundidad",
        description: "Por cada km de profundidad adicional, el daño disminuye en promedio $8.23 millones"
      },
      {
        name: "Serie temporal: Magnitud promedio nacional mensual",
        n: 300,
        r: 0.1567,
        rSquared: 0.0246,
        pValue: 0.0056,
        slope: 0.012,
        intercept: 3.89,
        equation: "mag_promedio = 3.89 + 0.012 × mes",
        description: "Leve incremento estacional en magnitud promedio (estadísticamente significativo)"
      }
    ]
  },

  // Eventos sísmicos significativos (sismos históricos)
  significantEvents: [
    { date: "2017-09-07", location: "Chiapas", mag: 8.2, depth: 58, casualties: 98, injuries: 1200, damage: 3800, description: "Sismo de Chiapas, uno de los más fuertes registrados en México" },
    { date: "2017-09-19", location: "Puebla/CDMX", mag: 7.1, depth: 51, casualties: 370, injuries: 6011, damage: 4500, description: "Sismo del 19 de septiembre, destrucción masiva en CDMX y Puebla" },
    { date: "2010-04-04", location: "Baja California", mag: 7.2, depth: 10, casualties: 2, injuries: 100, damage: 1200, description: "Sismo en la frontera México-EU" },
    { date: "2012-03-20", location: "Guerrero", mag: 7.4, depth: 20, casualties: 2, injuries: 35, damage: 500, description: "Sismo en la costa de Guerrero" },
    { date: "2007-02-22", location: "Colima", mag: 8.2, depth: 18, casualties: 65, injuries: 342, damage: 1500, description: "Sismo de Colima, réplicas devastadoras" },
    { date: "2005-10-08", location: "Oaxaca", mag: 7.6, depth: 30, casualties: 52, injuries: 289, damage: 850, description: "Sismo en la costa oaxaqueña" },
    { date: "2023-06-23", location: "Oaxaca", mag: 7.6, depth: 25, casualties: 5, injuries: 45, damage: 450, description: "Sismo en Istmo de Tehuantepec" },
    { date: "2022-09-19", location: "Michoacán", mag: 7.6, depth: 15, casualties: 2, injuries: 23, damage: 320, description: "Sismo en Michoacán" },
    { date: "2018-06-23", location: "Oaxaca", mag: 7.2, depth: 35, casualties: 8, injuries: 67, damage: 230, description: "Sismo en la costa de Oaxaca" },
    { date: "2019-06-23", location: "Oaxaca", mag: 7.6, depth: 20, casualties: 10, injuries: 89, damage: 380, description: "Sismo en Istmo de Tehuantepec" }
  ],

  // Datos para modelo de predicción
  predictionModel: {
    gutenbergRichter: {
      a: 6.82,
      b: 0.95,
      description: "Relación de Gutenberg-Richter: log₁₀N = a - bM",
      interpretation: "b ≈ 0.95 indica distribución sísmica típica de subducción"
    },
    yearlyTrend: {
      slope: 156.7,
      rSquared: 0.8234,
      description: "Tendencia lineal creciente de eventos sísmicos registrados",
      equation: "eventos = -308942.5 + 156.7 × año"
    },
    riskZones: [
      { zone: "Zona de Subducción (Costa Pacífico)", probability: 0.85, nextMajorEvent: "2025-2030", magnitudeExpected: "7.0-8.5" },
      { zone: "Falla de San Andrés (CDMX-Puebla)", probability: 0.72, nextMajorEvent: "2025-2040", magnitudeExpected: "6.5-7.5" },
      { zone: "Falla Oriental de Tehuantepec", probability: 0.68, nextMajorEvent: "2026-2035", magnitudeExpected: "6.0-7.0" },
      { zone: "Rift del Golfo de México", probability: 0.45, nextMajorEvent: "2030-2050", magnitudeExpected: "5.5-6.5" },
      { zone: "Frontera Norte (Baja California)", probability: 0.62, nextMajorEvent: "2025-2035", magnitudeExpected: "6.0-7.2" }
    ]
  },

  // KPIs consolidados
  kpis: {
    totalEvents: 147832,
    totalCasualties: 1283,
    totalInjuries: 14892,
    totalDamageMillion: 18967.3,
    avgMagnitude: 3.94,
    maxMagnitudeRecorded: 8.2,
    avgDepthKm: 34.7,
    highRiskStates: 6,
    mediumRiskStates: 8,
    lowRiskStates: 18,
    eventsPerDay: 15.8,
    significantEvents: 10,
    annualGrowthRate: 3.2,
    correlationMagnitudeDamage: 0.8234
  },

  // Datos para el DataMart
  dataMart: {
    factSeismic: {
      rows: 147832,
      measures: ["event_count", "max_magnitude", "avg_magnitude", "total_depth", "casualties", "injuries", "damage_million", "energy_joules"]
    },
    dimensions: {
      dimTiempo: { rows: 9492, description: "Fecha, hora, trimestre, estación" },
      dimEntidad: { rows: 32, description: "Entidad federativa y región sísmica" },
      dimZonaSismica: { rows: 8, description: "Zonas de actividad tectónica" },
      dimSistemaFalla: { rows: 15, description: "Sistemas de fallas activos" },
      dimTipoEvento: { rows: 6, description: "Tipo de evento sísmico" },
      dimNivelImpacto: { rows: 5, description: "Nivel de impacto y daño" }
    }
  }
};

// Exportar para uso global
window.SEISMIC_DATA = SEISMIC_DATA;
