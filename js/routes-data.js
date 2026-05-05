/**
 * RoutesDB - Database of popular Brazilian routes
 * Global object containing route information and methods for querying distances
 */

const RoutesDB = {
  /**
   * Array of route objects with origin, destination, and distance in kilometers
   */
  routes: [
    // Northeast region
    { origin: "Salvador, BA", destination: "Recife, PE", distanceKm: 840 },
    { origin: "Recife, PE", destination: "João Pessoa, PB", distanceKm: 120 },
    { origin: "Salvador, BA", destination: "Maceió, AL", distanceKm: 430 },
    { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKm: 530 },
    { origin: "Recife, PE", destination: "Maceió, AL", distanceKm: 260 },
    
    // Southeast region - Major connections
    { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKm: 430 },
    { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKm: 1015 },
    { origin: "Rio de Janeiro, RJ", destination: "Brasília, DF", distanceKm: 1148 },
    { origin: "Belo Horizonte, MG", destination: "Rio de Janeiro, RJ", distanceKm: 490 },
    { origin: "São Paulo, SP", destination: "Belo Horizonte, MG", distanceKm: 586 },
    
    // São Paulo region
    { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 95 },
    { origin: "São Paulo, SP", destination: "Santos, SP", distanceKm: 71 },
    { origin: "São Paulo, SP", destination: "Sorocaba, SP", distanceKm: 108 },
    { origin: "Campinas, SP", destination: "São Paulo, SP", distanceKm: 95 },
    
    // Rio de Janeiro region
    { origin: "Rio de Janeiro, RJ", destination: "Niterói, RJ", distanceKm: 13 },
    { origin: "Rio de Janeiro, RJ", destination: "Duque de Caxias, RJ", distanceKm: 50 },
    { origin: "Rio de Janeiro, RJ", destination: "Nova Iguaçu, RJ", distanceKm: 62 },
    
    // Minas Gerais
    { origin: "Belo Horizonte, MG", destination: "Ouro Preto, MG", distanceKm: 100 },
    { origin: "Belo Horizonte, MG", destination: "Divinópolis, MG", distanceKm: 210 },
    { origin: "Belo Horizonte, MG", destination: "Uberlândia, MG", distanceKm: 516 },
    
    // South region
    { origin: "Curitiba, PR", destination: "São Paulo, SP", distanceKm: 408 },
    { origin: "Curitiba, PR", destination: "Porto Alegre, RS", distanceKm: 1084 },
    { origin: "Curitiba, PR", destination: "Blumenau, SC", distanceKm: 298 },
    { origin: "Porto Alegre, RS", destination: "Santa Maria, RS", distanceKm: 290 },
    { origin: "Florianópolis, SC", destination: "Blumenau, SC", distanceKm: 172 },
    
    // Central region
    { origin: "Brasília, DF", destination: "Goiânia, GO", distanceKm: 209 },
    { origin: "Brasília, DF", destination: "Palmas, TO", distanceKm: 830 },
    
    // North region
    { origin: "Manaus, AM", destination: "Belém, PA", distanceKm: 1567 },
    { origin: "Belém, PA", destination: "Brasília, DF", distanceKm: 1841 },
    
    // Long distance connections
    { origin: "São Paulo, SP", destination: "Salvador, BA", distanceKm: 1943 },
    { origin: "São Paulo, SP", destination: "Fortaleza, CE", distanceKm: 2733 },
    { origin: "Rio de Janeiro, RJ", destination: "Salvador, BA", distanceKm: 1628 },
    { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKm: 408 },
    { origin: "Belo Horizonte, MG", destination: "Brasília, DF", distanceKm: 708 },
  ],

  /**
   * Get all unique cities from routes (both origin and destination)
   * Returns a sorted array of city names
   * @returns {Array<string>} Sorted array of unique city names
   */
  getAllCities: function() {
    // Collect all cities from both origin and destination
    const allCities = new Set();
    
    this.routes.forEach(route => {
      allCities.add(route.origin);
      allCities.add(route.destination);
    });
    
    // Convert Set to Array and sort alphabetically
    return Array.from(allCities).sort();
  },

  /**
   * Find the distance between two cities
   * Searches in both directions and handles case-insensitive matching
   * @param {string} origin - Starting city (with state abbreviation, e.g., "São Paulo, SP")
   * @param {string} destination - Destination city (with state abbreviation)
   * @returns {number|null} Distance in kilometers if route exists, null otherwise
   */
  findDistance: function(origin, destination) {
    // Normalize inputs: trim whitespace and convert to lowercase for comparison
    const normalizedOrigin = origin.trim().toLowerCase();
    const normalizedDest = destination.trim().toLowerCase();
    
    // Search for route in both directions
    for (const route of this.routes) {
      const routeOrigin = route.origin.toLowerCase();
      const routeDestination = route.destination.toLowerCase();
      
      // Check forward direction
      if (routeOrigin === normalizedOrigin && routeDestination === normalizedDest) {
        return route.distanceKm;
      }
      
      // Check reverse direction
      if (routeOrigin === normalizedDest && routeDestination === normalizedOrigin) {
        return route.distanceKm;
      }
    }
    
    // Route not found
    return null;
  }
};
