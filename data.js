/* Datos de la preview: rubros de ejemplo, colores, tipografías y fondos.
   Fotos: Pexels (licencia libre). Se enlazan por ID desde su CDN; si alguna no carga,
   la tarjeta muestra un degradado con la inicial del plato y el menú sigue funcionando. */

const PX=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w||800}`;

// Colores (solo el tono: el resto del tema se calcula con contraste en script.js)
const THEMES=[
  {id:'terra',es:'Terracota',en:'Terracotta',hex:'#c4572d'},
  {id:'cafe',es:'Café',en:'Coffee',hex:'#8a5a3c'},
  {id:'oliva',es:'Oliva',en:'Olive',hex:'#6b7a2f'},
  {id:'salvia',es:'Salvia',en:'Sage',hex:'#5f8a6e'},
  {id:'mar',es:'Azul mar',en:'Sea blue',hex:'#2f6f9f'},
  {id:'indigo',es:'Índigo',en:'Indigo',hex:'#4f46b8'},
  {id:'uva',es:'Uva',en:'Grape',hex:'#7a3b8f'},
  {id:'frutilla',es:'Frutilla',en:'Strawberry',hex:'#d6336c'},
  {id:'rojo',es:'Rojo bar',en:'Bar red',hex:'#c0262d'},
  {id:'miel',es:'Miel',en:'Honey',hex:'#d89a1f'},
  {id:'menta',es:'Menta',en:'Mint',hex:'#1fa58a'},
  {id:'grafito',es:'Grafito',en:'Graphite',hex:'#3b3f46'},
  {id:'naranja',es:'Naranja',en:'Orange',hex:'#e2701a'},
  {id:'mostaza',es:'Mostaza',en:'Mustard',hex:'#b8921f'},
  {id:'bosque',es:'Verde bosque',en:'Forest',hex:'#2f6b3f'},
  {id:'turquesa',es:'Turquesa',en:'Teal',hex:'#0d9aa8'},
  {id:'cielo',es:'Cielo',en:'Sky',hex:'#2b8fd9'},
  {id:'noche',es:'Azul noche',en:'Midnight',hex:'#1f3a6e'},
  {id:'lavanda',es:'Lavanda',en:'Lavender',hex:'#8b7bd8'},
  {id:'fucsia',es:'Fucsia',en:'Fuchsia',hex:'#c026a3'},
  {id:'bordo',es:'Bordó',en:'Burgundy',hex:'#7b1e3a'},
  {id:'rosa',es:'Rosa viejo',en:'Dusty rose',hex:'#c0728a'},
  {id:'chocolate',es:'Chocolate',en:'Chocolate',hex:'#5a3825'},
  {id:'cobre',es:'Cobre',en:'Copper',hex:'#b4693a'}
];

// Tipografías: título + texto (Google Fonts). `serif` indica qué fuente estándar usar en los PDF.
const FONTS=[
  {id:'clasica',es:'Clásica',en:'Classic',h:"'Playfair Display',serif",b:"'DM Sans',sans-serif",serif:true},
  {id:'bistro',es:'Bistró',en:'Bistro',h:"'DM Serif Display',serif",b:"'DM Sans',sans-serif",serif:true},
  {id:'moderna',es:'Moderna',en:'Modern',h:"'Syne',sans-serif",b:"'Plus Jakarta Sans',sans-serif"},
  {id:'retro',es:'Retro',en:'Retro',h:"'Abril Fatface',serif",b:"'Nunito',sans-serif",serif:true},
  {id:'rustica',es:'Rústica',en:'Rustic',h:"'Fraunces',serif",b:"'Nunito',sans-serif",serif:true},
  {id:'minimal',es:'Minimal',en:'Minimal',h:"'Space Grotesk',sans-serif",b:"'Space Grotesk',sans-serif"},
  {id:'marquesina',es:'Marquesina',en:'Marquee',h:"'Bebas Neue',sans-serif",b:"'DM Sans',sans-serif"},
  {id:'barrio',es:'Café de barrio',en:'Corner café',h:"'Pacifico',cursive",b:"'Quicksand',sans-serif"},
  {id:'elegante',es:'Elegante',en:'Elegant',h:"'Cormorant Garamond',serif",b:"'Plus Jakarta Sans',sans-serif",serif:true},
  {id:'pizarra',es:'Pizarra',en:'Chalkboard',h:"'Caveat',cursive",b:"'Quicksand',sans-serif"}
];

// Fondos del menú (los dibuja el CSS con data-bg)
const BGS=[
  {id:'plain',es:'Liso',en:'Plain'},
  {id:'grid',es:'Cuadrícula',en:'Grid'},
  {id:'dots',es:'Puntos',en:'Dots'},
  {id:'stripes',es:'Franjas',en:'Stripes'},
  {id:'check',es:'Mantel',en:'Tablecloth'},
  {id:'beans',es:'Granos',en:'Beans'},
  {id:'paper',es:'Papel',en:'Paper'},
  {id:'lines',es:'Renglones',en:'Ruled'},
  {id:'diamonds',es:'Rombos',en:'Diamonds'},
  {id:'waves',es:'Ondas',en:'Waves'},
  {id:'confetti',es:'Confeti',en:'Confetti'},
  {id:'bubbles',es:'Burbujas',en:'Bubbles'},
  {id:'pin',es:'Rayas finas',en:'Pinstripe'},
  {id:'fade',es:'Degradado',en:'Gradient'},
  {id:'glow',es:'Resplandor',en:'Glow'},
  {id:'foco',es:'Foco',en:'Spotlight',an:1},
  {id:'rain',es:'Lluvia',en:'Rain',an:1},
  {id:'aurora',es:'Aurora',en:'Aurora',an:1},
  {id:'draw',es:'Trazos',en:'Strokes',an:1},
  {id:'fizz',es:'Brindis',en:'Fizz',an:1},
  {id:'emoji',es:'Emojis',en:'Emojis'},
  {id:'emojirain',es:'Emojis cayendo',en:'Falling emojis',an:1}
];

// Emojis para el fondo: de la cafetería (primeros) al bar (últimos). El orden no se puede cambiar:
// los QR guardan la posición de cada emoji.
const EMOJIS=['☕','🥐','🍰','🧁','🍩','🍪','🥞','🍳','🥪','🍕','🍔','🍟','🍓','🍋','🧃','🍹','🍸','🥂','🍷','🍺','🍻','🥃','🍾','🧊'];

const TAGS={
  pop:{es:'Popular',en:'Popular'},
  v:{es:'Vegano',en:'Vegan'},
  gf:{es:'Sin TACC',en:'Gluten-free'},
  new:{es:'Nuevo',en:'New'}
};

// Cada ítem: n = [nombre es, en], d = [descripción es, en], p = precio en ARS, img = ID de Pexels, tg = etiquetas
const PRESETS=[
{
  id:'cafe',es:'Cafetería',en:'Café',
  name:'Café Mirador',
  tag:{es:'Café de especialidad y pastelería casera',en:'Specialty coffee and homemade pastries'},
  city:'Rosario, Santa Fe',
  hours:{es:'Todos los días · 8 a 21 hs',en:'Every day · 8am to 9pm'},
  wifi:'mirador2026',ig:'@cafemirador',hero:2530586,
  promo:{t:{es:'Promo de la tarde',en:'Afternoon deal'},d:{es:'Café + medialuna o porción de torta, de 16 a 19 hs',en:'Coffee + croissant or cake slice, 4 to 7pm'},p:5900},
  look:{c:0,t:0,b:5,d:'l',l:0},
  cats:[
    {id:'cafes',es:'Cafés',en:'Coffee',items:[
      {n:['Espresso','Espresso'],d:['Intenso, corto y con crema.','Short, intense and crowned with crema.'],p:2800,img:312418,tg:'v gf'},
      {n:['Cappuccino','Cappuccino'],d:['Espresso doble, leche texturizada y cacao.','Double espresso, steamed milk and cocoa.'],p:4300,img:9249368,tg:'pop'},
      {n:['Latte de vainilla','Vanilla latte'],d:['Suave y cremoso, con almíbar de vainilla casero.','Smooth and creamy, with homemade vanilla syrup.'],p:4600,img:12703064,tg:''},
      {n:['Café de filtro','Filter coffee'],d:['Granos de origen, método V60. Pedilo con leche vegetal.','Single-origin beans, V60 method. Ask for plant milk.'],p:3900,img:2101150,tg:'new v'}
    ]},
    {id:'dulces',es:'Pastelería',en:'Bakery',items:[
      {n:['Medialunas (x3)','Croissants (x3)'],d:['De manteca, horneadas todas las mañanas.','Butter croissants baked every morning.'],p:3200,img:5964501,tg:'pop'},
      {n:['Cheesecake de frutos rojos','Berry cheesecake'],d:['Base crocante y salsa de frutos del bosque.','Crunchy base with wild berry sauce.'],p:5600,img:9820,tg:'pop'},
      {n:['Torta de chocolate','Chocolate cake'],d:['Húmeda, con ganache semiamargo.','Moist, with dark chocolate ganache.'],p:5400,img:7451890,tg:''},
      {n:['Torta del día','Cake of the day'],d:['Preguntá por el sabor de hoy.','Ask for today\'s flavor.'],p:4800,img:1854652,tg:''},
      {n:['Té con tarta','Tea with pie'],d:['Infusión a elección y porción de tarta casera.','Tea of your choice and a slice of homemade pie.'],p:7900,img:5328299,tg:''}
    ]},
    {id:'brunch',es:'Brunch',en:'Brunch',items:[
      {n:['Tostón de palta y huevo','Avocado & egg toast'],d:['Pan de masa madre, palta, huevo pochado y semillas.','Sourdough, avocado, poached egg and seeds.'],p:7800,img:4109530,tg:'pop'},
      {n:['Tostada de palta y semillas','Avocado seed toast'],d:['Palta pisada, limón, sésamo y rúcula.','Mashed avocado, lemon, sesame and arugula.'],p:6900,img:4109510,tg:'v'},
      {n:['Huevos y palta','Eggs & avocado'],d:['Huevo duro, palta y brotes sobre pan tostado.','Boiled egg, avocado and sprouts on toast.'],p:8200,img:7936659,tg:''},
      {n:['Tostada verde','Green toast'],d:['Pan crocante, palta, rúcula y aceite de oliva.','Crispy bread, avocado, arugula and olive oil.'],p:6500,img:2067423,tg:'v new'}
    ]},
    {id:'frias',es:'Frías',en:'Cold drinks',items:[
      {n:['Iced latte','Iced latte'],d:['Espresso, leche fría y hielo.','Espresso, cold milk and ice.'],p:4900,img:11136849,tg:'new'},
      {n:['Cold brew','Cold brew'],d:['Infusión en frío durante 18 horas.','Cold-steeped for 18 hours.'],p:5200,img:8605616,tg:'v gf'},
      {n:['Café helado con crema','Iced coffee with cream'],d:['Con crema batida y un toque de caramelo.','With whipped cream and a touch of caramel.'],p:5600,img:9520626,tg:'pop'},
      {n:['Limonada de menta','Mint lemonade'],d:['Limón exprimido, menta fresca y soda.','Fresh-squeezed lemon, mint and soda.'],p:4200,img:5472299,tg:'v gf'}
    ]}
  ]
},
{
  id:'bar',es:'Bar',en:'Bar',
  name:'Bar La Esquina',
  tag:{es:'Cervezas tiradas, tragos de autor y picadas',en:'Draft beer, signature cocktails and bites'},
  city:'Córdoba, Córdoba',
  hours:{es:'Martes a sábado · 19 a 02 hs',en:'Tue to Sat · 7pm to 2am'},
  wifi:'laesquina',ig:'@baresquina',hero:2972958,
  promo:{t:{es:'Happy hour',en:'Happy hour'},d:{es:'De 19 a 21 hs: 2x1 en cervezas tiradas y tragos clásicos',en:'7 to 9pm: 2-for-1 on draft beer and classic cocktails'},x:'2x1'},
  look:{c:8,t:6,b:3,d:'d',l:1},
  cats:[
    {id:'cervezas',es:'Cervezas',en:'Beer',items:[
      {n:['Lager tirada (pinta)','Draft lager (pint)'],d:['Liviana y refrescante, servida bien fría.','Light and refreshing, served ice cold.'],p:5200,img:5858056,tg:'pop'},
      {n:['IPA artesanal','Craft IPA'],d:['Amarga, cítrica y con mucho lúpulo.','Bitter, citrusy and hoppy.'],p:6200,img:15138585,tg:'new'},
      {n:['Pilsner dorada','Golden pilsner'],d:['Rubia, de cuerpo medio y espuma cremosa.','Golden, medium-bodied with creamy foam.'],p:5600,img:1267360,tg:''}
    ]},
    {id:'tragos',es:'Tragos',en:'Cocktails',items:[
      {n:['Gin tonic','Gin & tonic'],d:['Gin, tónica, pepino y lima.','Gin, tonic water, cucumber and lime.'],p:10200,img:5863531,tg:'pop'},
      {n:['Mojito','Mojito'],d:['Ron, menta, lima y soda.','Rum, mint, lime and soda.'],p:9200,img:4577730,tg:''},
      {n:['Whisky sour','Whiskey sour'],d:['Whisky, limón y clara de huevo.','Whiskey, lemon and egg white.'],p:9800,img:4667074,tg:''},
      {n:['Spritz rosado','Pink spritz'],d:['Espumante, licor rosado y naranja.','Sparkling wine, pink liqueur and orange.'],p:8900,img:24869041,tg:'new'}
    ]},
    {id:'picadas',es:'Para picar',en:'Bites',items:[
      {n:['Hamburguesa clásica','Classic burger'],d:['Carne, cheddar, lechuga y tomate, con papas.','Beef, cheddar, lettuce and tomato, with fries.'],p:9800,img:1556688,tg:'pop'},
      {n:['Burger doble con papas','Double burger with fries'],d:['Doble carne, panceta crocante y salsa de la casa.','Double patty, crispy bacon and house sauce.'],p:11500,img:2233351,tg:''},
      {n:['Hamburguesas para compartir','Sharing burgers'],d:['Tres mini burgers y una porción de papas.','Three mini burgers and a portion of fries.'],p:18900,img:5864595,tg:''},
      {n:['Tabla de picada','Sharing board'],d:['Fiambres, quesos, aceitunas y pan para dos.','Cold cuts, cheeses, olives and bread for two.'],p:17500,img:5836766,tg:''}
    ]},
    {id:'sin',es:'Sin alcohol',en:'No alcohol',items:[
      {n:['Limonada de menta','Mint lemonade'],d:['Limón exprimido, menta fresca y soda.','Fresh-squeezed lemon, mint and soda.'],p:4200,img:5472299,tg:'v gf'},
      {n:['Limón con soda','Lemon soda'],d:['Jugo de limón, soda y hielo.','Lemon juice, soda and ice.'],p:3900,img:4134388,tg:'v gf'}
    ]}
  ]
}
];
