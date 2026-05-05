/**
 * UI - Global object for all user interface rendering and manipulation
 * Handles formatting, element visibility, and content rendering
 */

const UI = {
  /**
   * Format a number with specified decimal places and thousand separators
   * @param {number} number - Number to format
   * @param {number} decimals - Number of decimal places (default: 2)
   * @returns {string} Formatted number string with thousand separators
   */
  formatNumber: function(number, decimals = 2) {
    // Use toFixed() for decimal places
    const fixed = parseFloat(number).toFixed(decimals);
    
    // Use toLocaleString with pt-BR locale for thousand separators
    return parseFloat(fixed).toLocaleString('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  /**
   * Format a value as Brazilian currency (R$)
   * @param {number} value - Value to format
   * @returns {string} Formatted currency string "R$ 1.234,56"
   */
  formatCurrency: function(value) {
    // Format as R$ with pt-BR locale
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  },

  /**
   * Show an element by removing 'hidden' class
   * @param {string} elementId - Element ID to show
   */
  showElement: function(elementId) {
    // Get element by ID
    const element = document.getElementById(elementId);
    
    if (element) {
      // Remove 'hidden' class
      element.classList.remove('hidden');
      console.log(`Element ${elementId} shown`);
    } else {
      console.error(`Element ${elementId} not found`);
    }
  },

  /**
   * Hide an element by adding 'hidden' class
   * @param {string} elementId - Element ID to hide
   */
  hideElement: function(elementId) {
    // Get element by ID
    const element = document.getElementById(elementId);
    
    if (element) {
      // Add 'hidden' class
      element.classList.add('hidden');
      console.log(`Element ${elementId} hidden`);
    } else {
      console.error(`Element ${elementId} not found`);
    }
  },

  /**
   * Scroll to an element with smooth behavior
   * @param {string} elementId - Element ID to scroll to
   */
  scrollToElement: function(elementId) {
    // Get element by ID
    const element = document.getElementById(elementId);
    
    if (element) {
      // Use scrollIntoView with smooth behavior
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      console.log(`Scrolled to ${elementId}`);
    } else {
      console.error(`Element ${elementId} not found`);
    }
  },

  /**
   * Render calculation results
   * @param {Object} data - Results data containing origin, destination, distance, emission, mode, savings
   * @returns {string} HTML string with results cards
   */
  renderResults: function(data) {
    // Get mode metadata from CONFIG
    const modeConfig = CONFIG.TRANSPORT_MODES[data.mode] || {};
    
    // Start HTML string with results container
    let html = '<h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: var(--text);">Resultado da emissão</h2>';
    html += '<div class="results__container" style="display: flex; flex-direction: column; gap: 0.25rem;">';
    
    // Route card: origin → destination
    html += `
      <div class="results__card">
        <div class="results__icon">🗺️</div>
        <div class="results__data">
          <div class="results__label">Rota</div>
          <div class="results__value">${data.origin} → ${data.destination}</div>
        </div>
      </div>
    `;
    
    // Distance card
    html += `
      <div class="results__card">
        <div class="results__icon">📏</div>
        <div class="results__data">
          <div class="results__label">Distância</div>
          <div class="results__value">${this.formatNumber(data.distance, 0)} <span class="results__unit">km</span></div>
        </div>
      </div>
    `;
    
    // Emission card
    html += `
      <div class="results__card">
        <div class="results__icon">🍃</div>
        <div class="results__data">
          <div class="results__label">Emissão de CO₂</div>
          <div class="results__value">${this.formatNumber(data.emission, 2)} <span class="results__unit">kg</span></div>
        </div>
      </div>
    `;
    
    // Transport mode card
    html += `
      <div class="results__card">
        <div class="results__icon">${modeConfig.icon || '📦'}</div>
        <div class="results__data">
          <div class="results__label">Modo de Transporte</div>
          <div class="results__value">${modeConfig.label || data.mode}</div>
        </div>
      </div>
    `;
    
    // Savings card (only if mode is not 'car' and savings exist)
    if (data.mode !== 'car' && data.savings) {
      html += `
        <div class="results__card results__card--savings">
          <div class="results__icon">✨</div>
          <div class="results__data">
            <div class="results__label">Economia vs Carro</div>
            <div class="results__value">${this.formatNumber(data.savings.savedKg, 2)} kg <span class="results__unit">(${this.formatNumber(data.savings.percentage, 1)}%)</span></div>
          </div>
        </div>
      `;
    }
    
    html += '</div>';
    
    return html;
  },

  /**
   * Render comparison of all transport modes
   * @param {Array} modesArray - Array of mode objects from Calculator.calculateAllModes()
   * @param {string} selectedMode - Currently selected transport mode
   * @returns {string} HTML string with comparison items
   */
  renderComparison: function(modesArray, selectedMode) {
    // Start HTML string
    let html = '<h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: var(--text);">Comparação entre meios de transporte</h2>';
    html += '<div class="comparison__grid">';
    
    // Find maximum emission for progress bar scaling
    const maxEmission = Math.max(...modesArray.map(m => m.emission)) || 1;
    
    // Create HTML string for each mode
    modesArray.forEach(mode => {
      // Calculate progress bar width percentage
      const progressWidth = (mode.emission / maxEmission) * 100;
      
      // Determine progress bar color based on emission percentage
      let barColor = '#10b981'; // green (0-25%)
      if (progressWidth > 75) {
        barColor = '#ef4444'; // red (>75%)
      } else if (progressWidth > 50) {
        barColor = '#f59e0b'; // orange (50-75%)
      } else if (progressWidth > 25) {
        barColor = '#eab308'; // yellow (25-50%)
      }
      
      // Container div with optional selected class
      const selectedClass = mode.mode === selectedMode ? 'comparison__item--selected' : '';
      
      html += `
        <div class="comparison__item ${selectedClass}">
          <div class="comparison__header">
            <div class="comparison__mode">
              <span class="comparison__icon">${mode.icon}</span>
              <span class="comparison__label">${mode.label}</span>
            </div>
            ${mode.mode === selectedMode ? '<span class="comparison__badge">Selecionado</span>' : ''}
          </div>
          
          <div class="comparison__bar-container">
            <div class="comparison__bar" style="width: ${progressWidth}%; background-color: ${barColor};"></div>
          </div>
          
          <div style="display: flex; justify-content: space-between; font-size: 0.875rem; color: #6b7280;">
            <span>${this.formatNumber(mode.emission, 2)} kg CO₂</span>
            <span class="comparison__percentage">${this.formatNumber(mode.percentageVsCar, 1)}% vs Carro</span>
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    
    // Add tip box with helpful message
    html += `
      <div class="comparison__tip">
        <strong>💡 Dica:</strong> O transporte público (ônibus) é a opção mais sustentável para viagens em grupo. 
        A bicicleta tem zero emissões e é perfeita para distâncias curtas!
      </div>
    `;
    
    return html;
  },

  /**
   * Render carbon credits information
   * @param {Object} creditsData - Object containing credits and price range
   * @returns {string} HTML string with carbon credits information
   */
  renderCarbonCredits: function(creditsData) {
    // Start HTML string
    let html = '<h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: var(--text);">Créditos de carbono</h2>';
    
    // Grid container with 2 columns
    html += '<div class="carbon-credits__grid">';
    
    // Card 1: Credits needed
    html += `
      <div class="carbon-credits__card">
        <div class="carbon-credits__card-icon">🌍</div>
        <div class="carbon-credits__label">Créditos Necessários</div>
        <div class="carbon-credits__value">${this.formatNumber(creditsData.credits, 4)}</div>
        <div class="carbon-credits__hint">
          1 crédito = 1.000 kg CO₂
        </div>
      </div>
    `;
    
    // Card 2: Estimated price
    html += `
      <div class="carbon-credits__card">
        <div class="carbon-credits__card-icon">💰</div>
        <div class="carbon-credits__label">Custo Estimado</div>
        <div class="carbon-credits__value">${this.formatCurrency(creditsData.price.average)}</div>
        <div class="carbon-credits__hint">
          Variação: ${this.formatCurrency(creditsData.price.min)} - ${this.formatCurrency(creditsData.price.max)}
        </div>
      </div>
    `;
    
    html += '</div>';
    
    // Info box explaining carbon credits
    html += `
      <div class="carbon-credits__info">
        <strong>O que são Créditos de Carbono?</strong>
        <p>
          Créditos de carbono são certificados que representam a redução de uma tonelada de CO₂ da atmosfera. 
          Ao comprar créditos, você compensa suas emissões financiando projetos de preservação ambiental, 
          reflorestamento e energia renovável.
        </p>
      </div>
    `;
    
    // Compensation button
    html += `
      <div class="carbon-credits__actions">
        <button class="carbon-credits__btn">🛒 Compensar Emissões</button>
      </div>
    `;
    
    return html;
  }
};
