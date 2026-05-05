/**
 * app.js - Application entry point and main event handling
 * Initializes the calculator and handles form submission
 */

// Immediately Invoked Function Expression (IIFE) for encapsulation
(function() {
  /**
   * Initialize application when DOM is ready
   */
  function initializeApp() {
    console.log("🚀 Iniciando aplicação...");
    
    // Call CONFIG.populateDatalist() to fill city autocomplete
    try {
      CONFIG.populateDatalist();
      console.log("✅ Datalist de cidades preenchido");
    } catch (error) {
      console.error("Erro ao preencher datalist:", error);
    }
    
    // Call CONFIG.setupDistanceAutofill() to enable auto-distance feature
    try {
      CONFIG.setupDistanceAutofill();
      console.log("✅ Preenchimento automático de distância configurado");
    } catch (error) {
      console.error("Erro ao configurar preenchimento automático:", error);
    }
    
    // Get form element by id 'calculator-form'
    const form = document.getElementById("calculator-form");
    
    if (!form) {
      console.error("Formulário não encontrado!");
      return;
    }
    
    // Add submit event listener to form
    form.addEventListener("submit", handleFormSubmit);
    
    console.log("✅ Calculadora inicializada!");
  }

  /**
   * Handle form submission
   * @param {Event} event - Form submit event
   */
  function handleFormSubmit(event) {
    // Prevent default form submission
    event.preventDefault();
    
    console.log("📝 Formulário enviado");
    
    // Get all form values
    const originInput = document.getElementById("origin");
    const destinationInput = document.getElementById("destination");
    const distanceInput = document.getElementById("distance");
    const transportRadios = document.querySelectorAll('input[name="transport"]');
    
    // Extract and trim values
    const origin = originInput.value.trim();
    const destination = destinationInput.value.trim();
    const distance = parseFloat(distanceInput.value);
    
    // Get selected transport mode
    let selectedMode = "car";
    for (const radio of transportRadios) {
      if (radio.checked) {
        selectedMode = radio.value;
        break;
      }
    }
    
    // ====== VALIDATION ======
    if (!origin || !destination || !distance) {
      alert("❌ Por favor, preencha todos os campos obrigatórios!");
      return;
    }
    
    if (distance <= 0) {
      alert("❌ A distância deve ser maior que 0 km!");
      return;
    }
    
    console.log(`✓ Validação passou: ${origin} → ${destination}, ${distance}km, modo: ${selectedMode}`);
    
    // Get submit button element
    const submitButton = event.target.querySelector('button[type="submit"]');
    
    // Show loading state
    if (submitButton) {
      showLoading(submitButton);
    }
    
    // Hide previous results sections
    UI.hideElement("results");
    UI.hideElement("comparison");
    UI.hideElement("carbon-credits");
    
    // Use setTimeout with 1500ms delay to simulate processing
    setTimeout(() => {
      try {
        console.log("⏳ Processando cálculo...");
        
        // ====== CALCULATIONS ======
        
        // Calculate emission for selected mode
        const emission = Calculator.calculateEmission(distance, selectedMode);
        
        // Calculate car emission as baseline
        const carEmission = Calculator.calculateEmission(distance, "car");
        
        // Calculate savings compared to car
        const savings = Calculator.calculateSavings(emission, carEmission);
        
        // Calculate all modes comparison
        const modesComparison = Calculator.calculateAllModes(distance);
        
        // Calculate carbon credits
        const credits = Calculator.calculateCarbonCredits(emission);
        
        // Calculate carbon credits price estimate
        const priceEstimate = Calculator.estimateCreditPrice(credits);
        
        console.log("✅ Cálculos completados");
        
        // ====== BUILD DATA OBJECTS ======
        
        // Results data object
        const resultsData = {
          origin: origin,
          destination: destination,
          distance: distance,
          emission: emission,
          mode: selectedMode,
          savings: selectedMode !== "car" ? savings : null
        };
        
        // Credits data object
        const creditsData = {
          credits: credits,
          price: priceEstimate
        };
        
        console.log("📊 Dados compilados:", { resultsData, modesComparison, creditsData });
        
        // ====== RENDER RESULTS ======
        
        // Call UI.renderResults() and set innerHTML
        const resultsContent = document.getElementById("results-content");
        if (resultsContent) {
          resultsContent.innerHTML = UI.renderResults(resultsData);
        }
        
        // Call UI.renderComparison() and set innerHTML
        const comparisonContent = document.getElementById("comparison-content");
        if (comparisonContent) {
          comparisonContent.innerHTML = UI.renderComparison(modesComparison, selectedMode);
        }
        
        // Call UI.renderCarbonCredits() and set innerHTML
        const creditsContent = document.getElementById("carbon-credits-content");
        if (creditsContent) {
          creditsContent.innerHTML = UI.renderCarbonCredits(creditsData);
        }
        
        console.log("🎨 Interface atualizada");
        
        // ====== SHOW SECTIONS AND SCROLL ======
        
        // Show all three sections
        UI.showElement("results");
        UI.showElement("comparison");
        UI.showElement("carbon-credits");
        
        // Scroll to results section
        UI.scrollToElement("results");
        
        console.log("✅ Resultados exibidos");
        
      } catch (error) {
        // Catch and handle any errors
        console.error("❌ Erro durante o cálculo:", error);
        alert(`Ocorreu um erro ao processar o cálculo: ${error.message}`);
      } finally {
        // Hide loading state
        if (submitButton) {
          hideLoading(submitButton);
        }
      }
    }, 1500);
  }

  /**
   * Show loading state on submit button
   * @param {HTMLElement} button - Submit button element
   */
  function showLoading(button) {
    button.disabled = true;
    button.style.opacity = "0.7";
    button.innerHTML = '<span class="spinner"></span> Processando...';
  }

  /**
   * Hide loading state on submit button
   * @param {HTMLElement} button - Submit button element
   */
  function hideLoading(button) {
    button.disabled = false;
    button.style.opacity = "1";
    button.textContent = "Calcular Emissão";
  }

  // ====== WAIT FOR DOM TO BE READY ======
  
  // Check if DOM is already loaded
  if (document.readyState === "loading") {
    // DOM is still loading
    document.addEventListener("DOMContentLoaded", initializeApp);
  } else {
    // DOM is already loaded
    initializeApp();
  }

})();
