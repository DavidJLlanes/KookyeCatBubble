// Menú de cada mundo: qué comida se ve en cada color. Los códigos y los
// colores (config/foods.js) son los mismos en todo el Viaje; cambia el dibujo.
// Un mundo sin menú usa los dibujos del Desayuno.
export const MENUS = Object.freeze({
  pasteleria: {
    r: { name: 'Cupcake', icon: 'cupcake' },
    y: { name: 'Flan', icon: 'flan' },
    o: { name: 'Cruasán', icon: 'croissant' },
    b: { name: 'Macaron', icon: 'macaron' },
    g: { name: 'Brazo de té verde', icon: 'swissroll' },
    p: { name: 'Dónut', icon: 'donut' },
  },
  pescaderia: {
    r: { name: 'Gamba', icon: 'shrimp' },
    y: { name: 'Limón', icon: 'lemon' },
    o: { name: 'Salmón', icon: 'salmon' },
    b: { name: 'Sardina', icon: 'sardine' },
    g: { name: 'Alga', icon: 'seaweed' },
    p: { name: 'Pulpo', icon: 'octopus' },
  },
  heladeria: {
    r: { name: 'Cucurucho de fresa', icon: 'cone' },
    y: { name: 'Polo de limón', icon: 'popsicle' },
    o: { name: 'Batido de mango', icon: 'milkshake' },
    b: { name: 'Sándwich de helado', icon: 'icesandwich' },
    g: { name: 'Mochi de té verde', icon: 'mochi' },
    p: { name: 'Copa de uva', icon: 'sundae' },
  },
  pizzeria: {
    r: { name: 'Porción de pizza', icon: 'pizza' },
    y: { name: 'Ravioli', icon: 'ravioli' },
    o: { name: 'Calzone', icon: 'calzone' },
    b: { name: 'Aceitunas', icon: 'olive' },
    g: { name: 'Pimiento', icon: 'pepper' },
    p: { name: 'Berenjena', icon: 'eggplant' },
  },
  tapas: {
    r: { name: 'Chorizo', icon: 'chorizo' },
    y: { name: 'Tortilla de patatas', icon: 'tortilla' },
    o: { name: 'Croquetas', icon: 'croquette' },
    b: { name: 'Morcilla de León', icon: 'morcilla' },
    g: { name: 'Pimientos de Padrón', icon: 'padron' },
    p: { name: 'Cecina', icon: 'cecina' },
  },
  dimsum: {
    r: { name: 'Ramen', icon: 'ramen' },
    y: { name: 'Huevo marinado', icon: 'ajitama' },
    o: { name: 'Gyozas', icon: 'gyoza' },
    b: { name: 'Tetera', icon: 'teapot' },
    g: { name: 'Vaporera de baos', icon: 'steamer' },
    p: { name: 'Dango', icon: 'dango' },
  },
  tacos: {
    r: { name: 'Sandía', icon: 'watermelon' },
    y: { name: 'Elote', icon: 'elote' },
    o: { name: 'Burrito', icon: 'burrito' },
    b: { name: 'Frijoles', icon: 'beans' },
    g: { name: 'Aguacate', icon: 'avocado' },
    p: { name: 'Cebolla morada', icon: 'onion' },
  },
  golosinas: {
    r: { name: 'Corazón de gominola', icon: 'gummyheart' },
    y: { name: 'Caramelo', icon: 'candy' },
    o: { name: 'Osito de gominola', icon: 'gummybear' },
    b: { name: 'Piruleta', icon: 'lollipop' },
    g: { name: 'Gusanito', icon: 'gummyworm' },
    p: { name: 'Bombón', icon: 'bonbon' },
  },
});
