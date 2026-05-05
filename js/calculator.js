/**
 * Calculator - Global object for CO2 emission calculations
 * Handles emission calculations, comparisons, carbon credits, and pricing
 */

const Calculator = {
  /**
   * Emission factors (kg CO2 per km) for each transport mode
   * Used as baseline reference values
   */
  EMISSION_FACTORS: {
    bicycle: 0,        // Zero emissions
    car: 0.21,         // Average car: 210g CO2/km
    bus: 0.089,        // Bus: 89g CO2/km (shared passengers reduce per-person emissions)
    truck: 0.15        // Truck: 150g CO2/km
  },

  /**
   * Calculate CO2 emission for a specific distance and transport mode
   * @param {number} distanceKm - Distance in kilometers
   * @param {string} transportMode - Transport mode key (bicycle, car, bus, truck)
   * @returns {number} CO2 emission in kg, rounded to 2 decimal places
   */
  calculateEmission: function(distanceKm, transportMode) {
    // Get emission factor from EMISSION_FACTORS using transportMode as key
    const factor = this.EMISSION_FACTORS[transportMode];
    
    // Validate that transport mode exists
    if (factor === undefined) {
      console.error(`Transport mode '${transportMode}' not found`);
      return 0;
    }
    
    // Calculate: distance * factor
    const emission = distanceKm * factor;
    
    // Return result rounded to 2 decimal places
    return Math.round(emission * 100) / 100;
  },

  /**
   * Calculate emissions for all transport modes and compare with car baseline
   * @param {number} distanceKm - Distance in kilometers
   * @returns {Array<Object>} Array of results sorted by emission (lowest first)
   * Each object contains: { mode, label, icon, emission, percentageVsCar }
   */
  calculateAllModes: function(distanceKm) {
    // Create array to store results
    const results = [];
    
    // Get car emission as baseline
    const carEmission = this.calculateEmission(distanceKm, "car");
    
    // For each transport mode in EMISSION_FACTORS
    for (const mode in this.EMISSION_FACTORS) {
      if (this.EMISSION_FACTORS.hasOwnProperty(mode)) {
        // Calculate emission for that mode
        const emission = this.calculateEmission(distanceKm, mode);
        
        // Calculate percentage vs car: (emission / carEmission) * 100
        // Avoid division by zero for bicycle mode
        const percentageVsCar = carEmission > 0 ? 
          Math.round((emission / carEmission) * 100 * 100) / 100 : 
          0;
        
        // Get mode metadata from CONFIG
        const modeConfig = CONFIG.TRANSPORT_MODES[mode] || {};
        
        // Push object to array
        results.push({
          mode: mode,
          label: modeConfig.label || mode,
          icon: modeConfig.icon || "📦",
          color: modeConfig.color || "#gray",
          emission: emission,
          percentageVsCar: percentageVsCar
        });
      }
    }
    
    // Sort array by emission (lowest first)
    results.sort((a, b) => a.emission - b.emission);
    
    // Return array
    return results;
  },

  /**
   * Calculate CO2 savings between two emission values
   * @param {number} emission - Current emission in kg
   * @param {number} baselineEmission - Baseline/reference emission in kg
   * @returns {Object} Object with savedKg and percentage
   */
  calculateSavings: function(emission, baselineEmission) {
    // Validate inputs
    if (baselineEmission === 0) {
      return {
        savedKg: 0,
        percentage: 0
      };
    }
    
    // Calculate saved kg: baseline - emission
    const savedKg = Math.max(0, baselineEmission - emission);
    
    // Calculate percentage: (saved / baseline) * 100
    const percentage = (savedKg / baselineEmission) * 100;
    
    // Return object rounded to 2 decimals
    return {
      savedKg: Math.round(savedKg * 100) / 100,
      percentage: Math.round(percentage * 100) / 100
    };
  },

  /**
   * Calculate carbon credits from CO2 emissions
   * @param {number} emissionKg - Total emission in kilograms
   * @returns {number} Carbon credits, rounded to 4 decimal places
   */
  calculateCarbonCredits: function(emissionKg) {
    // Divide emission by KG_PER_CREDIT from CONFIG
    const credits = emissionKg / CONFIG.CARBON_CREDIT.KG_PER_CREDIT;
    
    // Return rounded to 4 decimal places
    return Math.round(credits * 10000) / 10000;
  },

  /**
   * Estimate carbon credit price range
   * @param {number} credits - Number of carbon credits
   * @returns {Object} Object with min, max, and average prices in BRL
   */
  estimateCreditPrice: function(credits) {
    // Get price range from CONFIG
    const minPrice = CONFIG.CARBON_CREDIT.PRICE_MIN_BRL;
    const maxPrice = CONFIG.CARBON_CREDIT.PRICE_MAX_BRL;
    
    // Calculate min: credits * PRICE_MIN_BRL
    const min = credits * minPrice;
    
    // Calculate max: credits * PRICE_MAX_BRL
    const max = credits * maxPrice;
    
    // Calculate average: (min + max) / 2
    const average = (min + max) / 2;
    
    // Return object rounded to 2 decimals
    return {
      min: Math.round(min * 100) / 100,
      max: Math.round(max * 100) / 100,
      average: Math.round(average * 100) / 100
    };
  }
};
