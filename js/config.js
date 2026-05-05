/**
 * CONFIG - Global configuration object for Carbon Calculator
 * Contains transport modes, carbon credit settings, and setup methods
 */

const CONFIG = {
  /**
   * Transport modes metadata
   * Each mode contains label, icon, and UI color
   */
  TRANSPORT_MODES: {
    bicycle: {
      label: "Bicicleta",
      icon: "🚲",
      color: "#3b82f6"
    },
    car: {
      label: "Carro",
      icon: "🚗",
      color: "#ef4444"
    },
    bus: {
      label: "Ônibus",
      icon: "🚌",
      color: "#f59e0b"
    },
    truck: {
      label: "Caminhão",
      icon: "🚛",
      color: "#8b5cf6"
    }
  },

  /**
   * Carbon credit configuration
   * Defines credit values and pricing
   */
  CARBON_CREDIT: {
    KG_PER_CREDIT: 1000,
    PRICE_MIN_BRL: 50,
    PRICE_MAX_BRL: 150
  },

  /**
   * Populate the cities datalist with all available cities from RoutesDB
   * Creates option elements for each city and appends to the datalist
   */
  populateDatalist: function() {
    // Get cities list from RoutesDB
    const cities = RoutesDB.getAllCities();
    
    // Get datalist element by id
    const datalist = document.getElementById("cities-list");
    
    // Validate that datalist exists
    if (!datalist) {
      console.error("Datalist element with id 'cities-list' not found");
      return;
    }
    
    // Clear existing options
    datalist.innerHTML = "";
    
    // Create and append option elements for each city
    cities.forEach(city => {
      const option = document.createElement("option");
      option.value = city;
      datalist.appendChild(option);
    });
    
    console.log(`Datalist populated with ${cities.length} cities`);
  },

  /**
   * Setup automatic distance filling based on origin and destination
   * Monitors changes to inputs and attempts to find route distance
   * Allows manual input when no route is found
   */
  setupDistanceAutofill: function() {
    // Get input elements
    const originInput = document.getElementById("origin");
    const destinationInput = document.getElementById("destination");
    const distanceInput = document.getElementById("distance");
    const manualCheckbox = document.getElementById("manual-distance");
    const helperText = document.querySelector(".calculator__helper-text");
    
    // Validate all elements exist
    if (!originInput || !destinationInput || !distanceInput || !manualCheckbox || !helperText) {
      console.error("Required input elements not found");
      return;
    }
    
    /**
     * Helper function to attempt automatic distance filling
     */
    const attemptAutoFill = () => {
      // Get trimmed values from inputs
      const origin = originInput.value.trim();
      const destination = destinationInput.value.trim();
      
      // Only proceed if both inputs are filled
      if (origin && destination) {
        // Find distance using RoutesDB
        const distance = RoutesDB.findDistance(origin, destination);
        
        if (distance !== null) {
          // Distance found - fill input and make readonly
          distanceInput.value = distance;
          distanceInput.readOnly = true;
          
          // Show success message with green color
          helperText.textContent = "✓ Distância encontrada com sucesso!";
          helperText.style.color = "#10b981";
          
          console.log(`Route found: ${origin} → ${destination} = ${distance}km`);
        } else {
          // Distance not found - clear input
          distanceInput.value = "";
          distanceInput.readOnly = false;
          
          // Show suggestion to use manual input
          helperText.textContent = "Rota não encontrada. Insira a distância manualmente ou marque a opção abaixo.";
          helperText.style.color = "#f59e0b";
          
          console.log(`Route not found: ${origin} → ${destination}`);
        }
      }
    };
    
    // Add 'change' event listeners to both origin and destination inputs
    originInput.addEventListener("change", attemptAutoFill);
    destinationInput.addEventListener("change", attemptAutoFill);
    
    /**
     * Handle manual distance checkbox
     */
    manualCheckbox.addEventListener("change", () => {
      if (manualCheckbox.checked) {
        // When checked: remove readonly to allow manual entry
        distanceInput.readOnly = false;
        distanceInput.value = "";
        helperText.textContent = "Distância (km) - modo manual ativado";
        helperText.style.color = "#6b7280";
      } else {
        // When unchecked: try to find route again
        attemptAutoFill();
      }
    });
    
    console.log("Distance autofill setup completed");
  }
};

/**
 * Initialize CONFIG on document load
 * This ensures RoutesDB is loaded before running CONFIG methods
 */
document.addEventListener("DOMContentLoaded", () => {
  CONFIG.populateDatalist();
  CONFIG.setupDistanceAutofill();
});
