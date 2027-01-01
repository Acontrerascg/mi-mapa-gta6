const labels=['Grafitis No Flushers','Murales 1010','No Flushers · Extra'];
const totals=[0,0,0];
for(const p of locations){
 const suffix=p.id.slice(-3);
 p.g=p.id.startsWith('mural')?1:['waink-noflusher-003','waink-noflusher-004'].includes(p.id)?2:0;
 p.pos=[206-p.y,p.x-202];
 if(p.g===1){
 p.title=p.name.split(': ')[1];p.hint=['Vice Beach','Vice City','Vice City','Vice City · Frente al edificio BuckMe, junto a un puesto de estacionamiento','Vice City'][Number(suffix)-1]+'. Busca el mural en la pared.';
 }else if(clues[suffix]) [p.title,p.hint]=clues[suffix];
 else {p.title='Marca en el pavimento';p.hint='Mira el suelo y escanea el símbolo con WAiNK. Puede estar pintado sobre la acera.'}
}
locations.sort((a,b)=>a.g-b.g||(a.g===1?a.id.localeCompare(b.id):a.y-b.y));
for(const p of locations)p.n=++totals[p.g];
const keys=['flush','mural','extra','flamingo','easteregg','vehicle','weapon','package','stunt','smash','event','treasure','loot','safe','basejump','card','streetart','underwater'];
labels.push('Flamingos','Easter eggs','Vehículos','Armas','Paquetes ocultos','Saltos acrobáticos','Robos','Eventos aleatorios','Tesoros','Cajas de botín','Cajas fuertes','Saltos BASE','Cartas','Arte urbano','Bajo el agua');
const symbols=['F','M','+','🦩','👽','🚘','🎯','📦','🏍️','💎','⚡','🧭','💰','🔐','🪂','🃏','🎨','🤿'];
for(const p of locations){p.photo='screenshots/gta6-'+p.id+'.webp';p.region=p.x>540?'Vice Beach':'Vice City';p.chapter=p.g===2?0:3}
for(const [id,k,x,y,title,desc,photo,region,edition] of atlasRows){
 const g=keys.indexOf(k);if(g<0)continue;
 const chapter=Number(desc.match(/(?:from|after reaching|unlocks in|unlocked:|available in|starting in) chapter (\d+)/i)?.[1])||0;
 locations.push({id,g,x,y,pos:[206-y,x-202],title,desc,photo,region,edition,chapter,n:totals[g]=(totals[g]||0)+1})
}

// Local subset of public/data/locations.json and places.json, Open GTA 6 Map
// https://github.com/fbritoferreira/gta6 · CC BY 4.0. Category labels, aliases,
// grouping and coordinate precision adapted. No remote descriptions or mission feeds.
const meta6=[["Servicios","🏥","Hospitales","hospital salud médico curación health doctor"],["Servicios","🚓","Comisarías","policía police"],["Servicios","🚒","Bomberos","fire station"],["Servicios","🏧","Cajeros","efectivo cash atm"],["Servicios","🏦","Bancos","bank dinero"],["Servicios","💳","Préstamos","payday"],["Servicios","🏪","Minimercados","supermercado supermercado 24/7 convenience store"],["Servicios","🍾","Licorerías","liquor"],["Servicios","🤝","Casas de empeño","pawn vender fence"],["Servicios","💻","Electrónica","electronics"],["Servicios","📱","Telefonía","phone celular"],["Vehículos y transporte","⛽","Gasolineras","gas station gasolina combustible"],["Vehículos y transporte","🔋","Cargadores eléctricos","ev charger recarga"],["Vehículos y transporte","🫧","Autolavados","car wash lavado"],["Vehículos y transporte","🔧","Talleres","tuning mecánico mod shop"],["Vehículos y transporte","🎨","Pintura de vehículos","spray pintura"],["Vehículos y transporte","🅿️","Estacionamientos","parking garage garaje"],["Vehículos y transporte","🚙","Concesionarios","dealership comprar vehículos"],["Vehículos y transporte","🔑","Alquiler de vehículos","rental alquiler"],["Vehículos y transporte","🏁","Encuentros de autos","car meet"],["Vehículos y transporte","🚇","Estaciones","metro tren station"],["Vehículos y transporte","🚏","Paradas de autobús","bus stop"],["Vehículos y transporte","⚓","Marinas","muelle botes marina puerto barcos"],["Vehículos y transporte","⛴️","Ferris","ferry"],["Vehículos y transporte","✈️","Aeropuertos","aviones airport"],["Vehículos y transporte","🚁","Helipuertos","helicoptero helipad"],["Estilo y equipo","👕","Tiendas de ropa","clothing clothes outfits"],["Estilo y equipo","👟","Zapaterías","shoes zapatos"],["Estilo y equipo","💈","Peluquerías","pelo cortes barbería hair salon"],["Estilo y equipo","🖋️","Tatuajes","tattoo ink"],["Estilo y equipo","🧥","Prendas para recoger","ropa clothing pickups"],["Estilo y equipo","🎯","Armerías","ammu nation armas munición gun shop"],["Estilo y equipo","🦺","Chalecos","armor blindaje armadura"],["Estilo y equipo","🏹","Galerías de tiro","shooting range"],["Comida y ocio","🍽️","Restaurantes","restaurant comida food"],["Comida y ocio","☕","Cafés y comida rápida","coffee cafe takeout"],["Comida y ocio","🌮","Comida callejera","street food puestos"],["Comida y ocio","🍹","Bares","bar drinks"],["Comida y ocio","🪩","Discotecas","club rumba nightclub"],["Comida y ocio","🎬","Cines","películas cinema"],["Comida y ocio","🕹️","Salas de juegos","arcade"],["Comida y ocio","🎱","Billares","pool billar"],["Comida y ocio","⛳","Golf","golf"],["Comida y ocio","🏌️","Minigolf","mini golf"],["Deportes y naturaleza","🏋️","Gimnasios","gym pesas"],["Deportes y naturaleza","🏀","Canchas de básquet","basketball baloncesto hoop"],["Deportes y naturaleza","🏎️","Carreras","race contrarreloj"],["Deportes y naturaleza","🚁","Carreras de drones","drone race"],["Deportes y naturaleza","🛩️","Vuelo de precisión","knife flight"],["Deportes y naturaleza","🌉","Vuelos bajo puentes","bridge"],["Deportes y naturaleza","🎣","Pesca","peces fishing"],["Deportes y naturaleza","🐾","Caza","hunting animales"],["Deportes y naturaleza","🦌","Fauna","animal spawn"],["Deportes y naturaleza","🧘","Meditación","yoga meditation"],["Colecciones","☄️","Meteoritos","meteorite fragment"],["Colecciones","🗃️","Contenedores SCOOP","scoop container"],["Colecciones","🪙","Doblones","gold doubloon moneda"],["Colecciones","⌚","Relojes de lujo","luxury watch"],["Colecciones","📰","Revistas","magazine estilo"],["Colecciones","📚","Cómics","comics"],["Colecciones","📖","Revistas de tatuajes","magazine tattoo"],["Colecciones","📕","Intercambio de libros","book swap"],["Colecciones","🪝","Cajeros remolcables","towable atm"],["Colecciones","🚢","Naufragios","shipwreck"],["Colecciones","📷","Monumentos WAiNK","landmark fotografia"],["Colecciones","🗿","Esculturas WAiNK","sculpture"],["Lugares","🏛️","Puntos de interés","landmark"],["Lugares","🌆","Ciudades y pueblos","city town"],["Lugares","🏨","Hoteles","hotel motel"],["Lugares","🌿","Paisajes naturales","nature parque playa"],["Lugares","🏢","Edificios","building"],["Lugares","🏫","Servicios públicos","civic"],["Lugares","🎡","Recreación","leisure ocio"],["Lugares","🚦","Infraestructura","transport"],["Lugares","🛍️","Otros comercios","shop tienda"],["Lugares","🥪","Otros locales de comida","food"],["Lugares","🎾","Tenis","tennis"]];
const omit6=new Set(["hidden-package-002","random-event-001","random-event-002","random-event-003","random-event-004","random-event-005","hidden-package-018","random-event-007","collectible-card-012","collectible-card-020","collectible-card-023","collectible-card-081","collectible-card-082","standout-vehicle-027","standout-vehicle-030","standout-vehicle-033","standout-vehicle-049","standout-vehicle-063","standout-vehicle-064","vehicle-request-001","vehicle-request-002","vehicle-request-003","vehicle-request-004","vehicle-request-005","vehicle-request-006","vehicle-request-007","vehicle-request-008","vehicle-request-009","vehicle-request-010","vehicle-request-011","vehicle-request-012","vehicle-request-013","vehicle-request-014","vehicle-request-015","vehicle-request-016","random-event-006","random-event-008","random-event-009","random-event-010","random-event-011","standout-vehicle-088","card-vice-city-manatees-001","random-event-012","random-event-013","random-event-014","random-event-015","random-event-016","hidden-package-022","random-event-017","random-event-018","weapon-spawn-013","random-event-019","random-event-020","card-delights-002","random-event-021","random-event-022","random-event-023","weapon-spawn-016","random-event-024","random-event-025","random-event-027","random-event-028","random-event-026","random-event-029","random-event-030","random-event-031","random-event-032","random-event-033","random-event-035","random-event-036","random-event-037","hidden-package-038","random-event-038","random-event-039","random-event-040","random-event-041","random-event-042","random-event-044","random-event-045","random-event-046","random-event-047","random-event-048","random-event-049","random-event-050","card-legends-of-ratface-005","random-event-051","random-event-052","random-event-053","random-event-055","random-event-056","random-event-054","random-event-057","random-event-058","random-event-059","random-event-060","random-event-061","random-event-062","random-event-063","random-event-064","random-event-065","random-event-066","random-event-067","random-event-068","random-event-069","random-event-070","random-event-071","random-event-072","random-event-073","random-event-074","random-event-075","random-event-076","random-event-077","random-event-078","random-event-079","random-event-080","random-event-081","random-event-082","random-event-083","card-vice-city-club-de-futbol-006","random-event-084","random-event-085","standout-vehicle-112","random-event-086","random-event-087","random-event-088","random-event-089","random-event-090","random-event-099","random-event-100","random-event-101","random-event-091","random-event-092","random-event-093","random-event-102","random-event-094","random-event-098","random-event-095","random-event-096","random-event-097","random-event-103","vehicle-request-017","random-event-104","random-event-105","random-event-106","random-event-107","random-event-108","random-event-109","random-event-110","random-event-111","random-event-112","random-event-113","random-event-114","random-event-121","random-event-116","random-event-117","random-event-122","random-event-118","random-event-119","random-event-120","random-event-123","random-event-115","random-event-124","random-event-125","random-event-126","random-event-127","random-event-128","random-event-129","random-event-130","random-event-131","random-event-132","random-event-137","vehicle-spawn-028","random-event-138","random-event-133","random-event-134","random-event-135","random-event-136","random-event-140","hidden-package-072","random-event-141","random-event-142","random-event-143","random-event-139","random-event-144","vehicle-spawn-030","random-event-145","random-event-146","random-event-147","random-event-148","random-event-149","ahol-street-art-041","random-event-150","random-event-151","random-event-152","random-event-153","random-event-154","weapon-spawn-072","random-event-155","random-event-156","random-event-157","random-event-158","random-event-159","random-event-160","random-event-161","random-event-162","random-event-163","random-event-164","hidden-package-076","random-event-165","random-event-166","random-event-167","random-event-168","random-event-169","random-event-170","card-legends-of-ratface-017","random-event-171","random-event-172","random-event-173","random-event-174","random-event-175","vehicle-spawn-036","random-event-176","random-event-177","random-event-178","random-event-179","random-event-180","hidden-package-082","random-event-182","random-event-183","random-event-184","unique-weapon-006","unique-weapon-012","unique-weapon-027","unique-weapon-030","random-event-185","random-event-186","hidden-package-091","random-event-187","hidden-package-093","random-event-188","random-event-189","random-event-190","hidden-package-097","random-event-191","random-event-192","random-event-193","random-event-194","random-event-195","hidden-package-105","hidden-package-107","vehicle-spawn-043","random-event-196","random-event-197","random-event-198","random-event-199","random-event-200","hidden-package-112","unique-weapon-040","random-event-201","random-event-202","vehicle-spawn-047","standout-vehicle-165","standout-vehicle-180","standout-vehicle-195","standout-vehicle-223","standout-vehicle-245","standout-vehicle-276","standout-vehicle-287","random-event-203","random-event-204","vehicle-spawn-048","random-event-205","random-event-206","random-event-207","unique-weapon-041","hidden-package-123","random-event-208","random-event-209","hidden-package-124","random-event-210","random-event-211","random-event-212","hidden-package-128","hidden-package-129","random-event-213","random-event-214","random-event-215","random-event-216","random-event-217","random-event-218","random-event-219","random-event-220","unique-weapon-043","random-event-221","random-event-222","easter-egg-001","random-event-223","random-event-224","random-event-225","random-event-226","random-event-227","random-event-228","random-event-229","random-event-230","random-event-231","random-event-232","random-event-233","easter-egg-002","random-event-234","easter-egg-003","easter-egg-004","random-event-235","easter-egg-005","random-event-238","random-event-239","random-event-240","random-event-241","random-event-242","random-event-243","random-event-244","random-event-245","random-event-246","random-event-247","random-event-248","random-event-249","easter-egg-006","random-event-250","random-event-251","random-event-252","random-event-253","random-event-254","random-event-236","random-event-255","random-event-256","easter-egg-007","random-event-257","random-event-258","easter-egg-008","random-event-283","random-event-237","random-event-259","random-event-260","random-event-261","random-event-262","random-event-263","easter-egg-009","vehicle-request-018","easter-egg-010","random-event-264","random-event-265","random-event-266","easter-egg-011","easter-egg-012","random-event-267","random-event-268","random-event-269","random-event-270","random-event-271","random-event-272","random-event-273","random-event-274","vehicle-spawn-077","random-event-275","random-event-276","random-event-277","random-event-278","random-event-279","random-event-280","easter-egg-013","yellow-loot-box-253","random-event-281","random-event-282","random-event-297","random-event-284","random-event-285","random-event-286","random-event-287","weapon-spawn-105","random-event-288","vehicle-spawn-080","unique-weapon-071","random-event-289","random-event-290","easter-egg-014","random-event-291","random-event-292","random-event-293","random-event-294","random-event-295","easter-egg-015","random-event-296","random-event-298","random-event-299","random-event-300","random-event-301","random-event-302","random-event-303","random-event-304","random-event-305","random-event-306","random-event-307","card-legends-of-ratface-024","random-event-308","vehicle-spawn-085","easter-egg-016","random-event-309","random-event-310","vehicle-spawn-087","random-event-311","random-event-312","random-event-313","random-event-314","unique-weapon-074","random-event-317","random-event-318","card-legends-of-ratface-025","easter-egg-017","easter-egg-018","random-event-316","random-event-320","random-event-321","random-event-322","easter-egg-019","random-event-323","random-event-324","random-event-325","random-event-326","random-event-327","random-event-328","random-event-329","random-event-330","random-event-332","random-event-333","easter-egg-020","random-event-334","random-event-335","random-event-336","random-event-337","random-event-338","easter-egg-021","easter-egg-022","easter-egg-023","random-event-339","random-event-340","easter-egg-024","random-event-341","random-event-342","random-event-343","random-event-344","random-event-345","random-event-346","random-event-351","easter-egg-025","random-event-347","random-event-348","random-event-349","random-event-350","easter-egg-026","random-event-352","easter-egg-027","easter-egg-028","easter-egg-029","random-event-353","random-event-354","random-event-355","random-event-356","easter-egg-030","random-event-357","random-event-358","vehicle-request-019","treasure-026","random-event-359","easter-egg-031","random-event-360","random-event-361","random-event-362","easter-egg-032","random-event-363","random-event-364","random-event-365","random-event-366","random-event-367","random-event-368","easter-egg-033","random-event-369","random-event-370","random-event-371","random-event-372","random-event-373","random-event-374","random-event-375","easter-egg-034","random-event-376","random-event-377","easter-egg-035","random-event-379","random-event-381","random-event-382","random-event-383","unique-weapon-073","easter-egg-036","random-event-385","easter-egg-037","easter-egg-038","random-event-386","random-event-388","random-event-390","random-event-391","random-event-392","random-event-395","easter-egg-041","random-event-399","random-event-400","random-event-402","easter-egg-044","random-event-405","random-event-408","random-event-407","easter-egg-045","random-event-406","random-event-404","random-event-403","easter-egg-043","random-event-401","easter-egg-042","random-event-398","random-event-397","random-event-396","easter-egg-040","random-event-394","random-event-393","hidden-package-192","random-event-389","easter-egg-039","random-event-387","random-event-384","random-event-380","random-event-378","easter-egg-046","easter-egg-047","random-event-410","unique-weapon-076","random-event-412","easter-egg-048","random-event-415","random-event-420","random-event-422","random-event-423","random-event-425","random-event-426","random-event-428","random-event-429","random-event-319","unique-weapon-078","weapon-spawn-129","random-event-431","random-event-432","random-event-433","random-event-434","random-event-436","random-event-435","easter-egg-050","standout-vehicle-296","random-event-430","random-event-427","random-event-424","easter-egg-049","random-event-421","random-event-419","random-event-418","random-event-417","random-event-416","random-event-414","random-event-413","random-event-411","random-event-409","random-event-331","unique-weapon-083","random-event-440","easter-egg-054","random-event-442","easter-egg-056","random-event-446","random-event-448","random-event-449","easter-egg-057","random-event-451","easter-egg-058","random-event-452","random-event-450","random-event-447","random-event-445","random-event-444","easter-egg-055","random-event-443","easter-egg-053","easter-egg-052","random-event-439","random-event-438","easter-egg-051","random-event-437","random-event-441","easter-egg-060","random-event-453","easter-egg-061","easter-egg-062","random-event-454","random-event-455","ahol-street-art-087","easter-egg-063","easter-egg-064","random-event-456","random-event-457","random-event-458","easter-egg-065","easter-egg-066","weapon-spawn-140","random-event-459","random-event-460","easter-egg-067","random-event-461","easter-egg-059","easter-egg-068","random-event-462","random-event-463","easter-egg-069","random-event-464","easter-egg-070","easter-egg-071","easter-egg-072","random-event-465","random-event-466","vehicle-spawn-153","random-event-467","random-event-468","random-event-469","random-event-470","easter-egg-073","easter-egg-074","random-event-471","easter-egg-075","easter-egg-076","random-event-472","random-event-473","random-event-474","random-event-475","random-event-476","random-event-477","random-event-478","random-event-479","random-event-480","easter-egg-077","easter-egg-078","random-event-481","random-event-482","random-event-483","random-event-484","random-event-485","random-event-486","random-event-487","easter-egg-079","underwater-001","underwater-002","underwater-003","underwater-004","underwater-005","underwater-006","underwater-007","underwater-008","underwater-009","underwater-010","underwater-011","underwater-012","underwater-013","underwater-014","underwater-015","underwater-016","underwater-017","underwater-018","underwater-019","underwater-020","underwater-021","underwater-022","underwater-023","underwater-024","underwater-025","easter-egg-080","random-event-488","easter-egg-081","easter-egg-082","easter-egg-083","easter-egg-084","easter-egg-085","easter-egg-086","random-event-489","random-event-490","easter-egg-087","random-event-491","random-event-493","random-event-494","random-event-495","random-event-496","random-event-497","random-event-498","easter-egg-088","random-event-499","random-event-500","random-event-501","easter-egg-089","easter-egg-090","random-event-502","random-event-503","easter-egg-091","easter-egg-092","random-event-504","random-event-505","random-event-506","easter-egg-093","random-event-507","easter-egg-094","random-event-508","random-event-509","random-event-510","random-event-492","unique-weapon-084","unique-weapon-085","easter-egg-095","random-event-511","easter-egg-096","random-event-512","easter-egg-097","easter-egg-098","easter-egg-099","random-event-513","random-event-514","easter-egg-100","random-event-515","easter-egg-101","random-event-516","easter-egg-102","random-event-517","random-event-518","random-event-519","easter-egg-103","random-event-544","random-event-520","random-event-521","random-event-522","random-event-523","random-event-524","random-event-525","random-event-526","random-event-527","random-event-558","easter-egg-104","random-event-528","random-event-529","random-event-530","random-event-531","random-event-532","random-event-533","random-event-534","easter-egg-105","vehicle-spawn-180","random-event-633","random-event-535","random-event-536","random-event-537","easter-egg-106","random-event-538","random-event-559","random-event-539","random-event-540","random-event-541","easter-egg-107","easter-egg-108","unique-weapon-087","easter-egg-109","random-event-542","random-event-545","easter-egg-110","random-event-543","random-event-546","easter-egg-111","easter-egg-112","easter-egg-113","random-event-547","random-event-548","random-event-549","random-event-550","random-event-551","random-event-552","easter-egg-114","easter-egg-115","easter-egg-116","random-event-553","random-event-554","easter-egg-117","easter-egg-118","random-event-555","easter-egg-119","random-event-556","yellow-loot-box-565","random-event-557","unique-weapon-088","random-event-560","random-event-561","easter-egg-120","random-event-562","random-event-563","random-event-564","random-event-566","random-event-565","easter-egg-121","random-event-567","random-event-569","random-event-570","safe-308","random-event-571","random-event-572","random-event-573","random-event-574","random-event-575","random-event-576","random-event-577","random-event-578","random-event-579","random-event-580","random-event-581","random-event-582","random-event-583","random-event-584","random-event-585","random-event-586","easter-egg-122","random-event-587","random-event-588","random-event-589","random-event-590","random-event-591","random-event-592","random-event-593","random-event-594","unique-weapon-086","hidden-package-273","random-event-595","random-event-596","random-event-597","random-event-598","random-event-599","random-event-600","random-event-601","easter-egg-123","easter-egg-124","easter-egg-125","easter-egg-126","easter-egg-127","random-event-602","easter-egg-128","random-event-603","random-event-604","random-event-605","easter-egg-129","random-event-606","random-event-607","easter-egg-130","random-event-608","easter-egg-131","random-event-609","random-event-610","random-event-611","easter-egg-132","easter-egg-133","random-event-612","easter-egg-134","random-event-613","random-event-614","random-event-615","random-event-616","random-event-617","random-event-618","random-event-619","random-event-620","random-event-621","random-event-622","random-event-623","random-event-624","easter-egg-135","easter-egg-136","safe-310","random-event-625","easter-egg-137","random-event-626","random-event-627","random-event-628","easter-egg-138","easter-egg-139","easter-egg-140","random-event-629","random-event-630","random-event-631","easter-egg-141","random-event-632","unique-weapon-091","unique-weapon-092","easter-egg-142","random-event-634","random-event-635","random-event-649","random-event-650","random-event-651","random-event-636","random-event-637","easter-egg-143","random-event-638","random-event-639","random-event-640","random-event-641","random-event-642","random-event-643","easter-egg-144","random-event-644","random-event-645","random-event-646","random-event-647","random-event-648","easter-egg-146","random-event-652","random-event-653","easter-egg-147","random-event-654","easter-egg-148","random-event-655","random-event-656","random-event-657","random-event-658","random-event-659","easter-egg-149","easter-egg-150","random-event-660","easter-egg-151","random-event-661","easter-egg-152","random-event-662","random-event-663","random-event-664","random-event-665","random-event-666","easter-egg-153","random-event-667","vehicle-request-020","vehicle-request-021","unique-weapon-093","unique-weapon-094","random-event-668","random-event-682","random-event-670","random-event-669","random-event-671","random-event-681","vehicle-request-022","random-event-672","random-event-673","random-event-674","random-event-675","random-event-676","easter-egg-154","easter-egg-155","easter-egg-156","random-event-677","random-event-678","random-event-679","random-event-680","easter-egg-157","easter-egg-158","random-event-685","random-event-686","vehicle-request-023","random-event-687","easter-egg-159","random-event-693","random-event-694","random-event-695","easter-egg-160","random-event-696","easter-egg-161","easter-egg-162","safe-316","random-event-684","random-event-688","random-event-689","random-event-690","random-event-691","random-event-692","easter-egg-165","random-event-697","random-event-698","vehicle-spawn-281","random-event-701","random-event-702","easter-egg-167","easter-egg-168","random-event-705","easter-egg-169","easter-egg-171","random-event-711","easter-egg-172","random-event-712","random-event-713","random-event-714","random-event-715","easter-egg-174","easter-egg-164","random-event-699","random-event-700","easter-egg-166","random-event-703","random-event-704","random-event-706","easter-egg-163","random-event-707","easter-egg-170","random-event-708","random-event-709","random-event-710","easter-egg-173","random-event-718","random-event-719","easter-egg-175","random-event-722","vehicle-spawn-294","random-event-717","random-event-720","random-event-716","random-event-721","yellow-loot-box-772","random-event-723","random-event-725","random-event-726","random-event-728","random-event-724","random-event-727","easter-egg-176","random-event-729","random-event-730","random-event-731","easter-egg-178","easter-egg-177","random-event-732","easter-egg-179","random-event-733","easter-egg-180","random-event-734","random-event-735","random-event-737","easter-egg-182","random-event-736","random-event-738","easter-egg-181","random-event-739","easter-egg-183","random-event-740","random-event-741","random-event-742","random-event-743","random-event-744","random-event-745","easter-egg-184","random-event-750","random-event-751","easter-egg-185","random-event-756","random-event-746","standout-vehicle-307","random-event-747","random-event-748","random-event-749","random-event-752","random-event-753","random-event-754","random-event-755","easter-egg-187","random-event-757","easter-egg-188","random-event-758","easter-egg-189","random-event-759","random-event-760","random-event-761","random-event-762","random-event-763","random-event-764","random-event-765","random-event-766","easter-egg-190","easter-egg-191","random-event-767","easter-egg-186","random-event-768","random-event-769","random-event-770","random-event-771","random-event-772","random-event-773","random-event-774","easter-egg-192","random-event-775","random-event-776","random-event-777","random-event-778","random-event-780","random-event-781","random-event-782","random-event-783","easter-egg-193","easter-egg-194","random-event-784","random-event-785","random-event-786","random-event-787","random-event-788","random-event-789","random-event-790","random-event-791","vehicle-spawn-343","random-event-779","random-event-792","easter-egg-195","random-event-794","random-event-795","random-event-796","easter-egg-196","random-event-798","random-event-797","easter-egg-197","easter-egg-198","random-event-799","random-event-800","random-event-801","easter-egg-199","random-event-802","easter-egg-200","random-event-803","random-event-804","random-event-806","random-event-805","random-event-793","random-event-807","random-event-808","random-event-809","easter-egg-201","random-event-810","random-event-812","random-event-811","random-event-813","easter-egg-202","random-event-814","easter-egg-203","random-event-815","random-event-816","random-event-817","random-event-818","random-event-819","random-event-820","easter-egg-204","easter-egg-205","random-event-821","easter-egg-206","random-event-822","random-event-823","easter-egg-207","easter-egg-208","easter-egg-209","random-event-826","random-event-827","random-event-828","random-event-829","easter-egg-211","random-event-830","easter-egg-212","random-event-831","random-event-832","vehicle-spawn-379","random-event-833","random-event-834","easter-egg-213","random-event-835","random-event-836","random-event-837","random-event-838","random-event-839","random-event-840","random-event-841","easter-egg-214","random-event-842","easter-egg-210","random-event-843","random-event-844","random-event-845","easter-egg-215","random-event-846","random-event-847","easter-egg-216","random-event-849","standout-vehicle-314","unique-weapon-096","unique-weapon-097","easter-egg-217","random-event-882","easter-egg-218","random-event-850","random-event-851","easter-egg-219","safe-320","easter-egg-220","random-event-852","random-event-853","easter-egg-221","easter-egg-222","random-event-854","easter-egg-223","vehicle-spawn-396","easter-egg-224","random-event-855","easter-egg-225","random-event-856","random-event-857","random-event-858","random-event-859","easter-egg-226","yellow-loot-box-883","random-event-860","random-event-861","easter-egg-227","vehicle-spawn-406","random-event-862","random-event-863","random-event-864","easter-egg-228","random-event-865","random-event-867","random-event-868","random-event-869","random-event-866","random-event-870","random-event-871","random-event-872","random-event-873","random-event-874","easter-egg-229","random-event-875","random-event-876","easter-egg-230","unique-weapon-098","random-event-877","random-event-878","random-event-879","easter-egg-231","random-event-880","random-event-881","vehicle-spawn-418","random-event-883","random-event-884","random-event-885","random-event-886","random-event-9001","unique-weapon-099","easter-egg-232","hidden-package-380","easter-egg-233","easter-egg-234","vehicle-request-024","vehicle-request-025","vehicle-request-026","vehicle-request-027","vehicle-request-028","random-event-889","random-event-890","random-event-891","random-event-892","random-event-893","easter-egg-235","random-event-894","random-event-895","vehicle-spawn-433","random-event-896","random-event-897","random-event-898","random-event-899","easter-egg-236","random-event-900","random-event-901","standout-vehicle-318","random-event-902","random-event-887","random-event-903","easter-egg-237","random-event-904","random-event-905","random-event-906","random-event-907","random-event-888","random-event-908","random-event-909","random-event-910","random-event-911","easter-egg-239","random-event-912","easter-egg-240","random-event-913","random-event-914","random-event-915","easter-egg-241","random-event-917","random-event-918","random-event-919","easter-egg-242","random-event-920","random-event-921","random-event-922","random-event-923","random-event-924","easter-egg-243","easter-egg-244","random-event-925","random-event-926","random-event-927","easter-egg-245","random-event-928","random-event-929","random-event-930","vehicle-spawn-453","easter-egg-246","random-event-931","random-event-932","random-event-933","vehicle-spawn-454","random-event-934","random-event-935","easter-egg-247","random-event-936","random-event-916","easter-egg-248","random-event-937","random-event-938","random-event-939","random-event-940","random-event-941","random-event-942","random-event-943","safe-333","easter-egg-249","random-event-944","random-event-945","random-event-946","random-event-947","random-event-948","random-event-949","random-event-950","random-event-970","random-event-951","random-event-952","random-event-953","random-event-954","random-event-955","random-event-956","random-event-957","random-event-958","random-event-959","random-event-960","random-event-961","random-event-962","easter-egg-250","easter-egg-251","random-event-963","random-event-964","random-event-965","random-event-966","random-event-967","random-event-968","random-event-969","easter-egg-252","easter-egg-253","random-event-972","easter-egg-254","random-event-971","random-event-973","random-event-974","random-event-975","random-event-976","random-event-977","easter-egg-255","random-event-978","easter-egg-256","hidden-package-425","random-event-979","random-event-980","random-event-981","random-event-982","random-event-983","random-event-984","random-event-985","easter-egg-257","random-event-986","random-event-987","random-event-988","random-event-989","random-event-990","random-event-991","random-event-992","standout-vehicle-322","random-event-993","random-event-994","random-event-995","easter-egg-258","random-event-996","easter-egg-259","random-event-997","easter-egg-260","easter-egg-261","random-event-998","easter-egg-262","easter-egg-263","random-event-999","random-event-1000","hidden-package-430","random-event-1001","random-event-1002","random-event-1003","easter-egg-264","easter-egg-265","random-event-1004","easter-egg-266","easter-egg-267","random-event-1005","easter-egg-268","random-event-1006","random-event-1007","random-event-1008","random-event-1009","easter-egg-273","easter-egg-269","random-event-1010","random-event-1011","random-event-1012","random-event-1013","easter-egg-270","random-event-1014","random-event-1015","random-event-1016","easter-egg-271","random-event-1017","random-event-1018","random-event-1019","random-event-1020","random-event-1021","easter-egg-272","random-event-1022","random-event-1023","random-event-1024","random-event-1025","random-event-1026","random-event-1027","random-event-1028","random-event-1029","random-event-1030","random-event-1031","easter-egg-274","random-event-1032","cocaine-flamingo-075","random-event-1033","random-event-1034","easter-egg-275","random-event-1035","random-event-9002","random-event-1037","random-event-1038","random-event-1036","standout-vehicle-323","vehicle-spawn-524","random-event-1039","random-event-1118","random-event-1040","random-event-1041","random-event-1042","random-event-1043","random-event-1044","random-event-1045","random-event-1046","random-event-1047","random-event-1048","random-event-1049","random-event-1050","random-event-1051","random-event-1052","random-event-1053","random-event-1119","random-event-1120","random-event-1054","random-event-1055","random-event-1056","random-event-1057","random-event-1058","random-event-1059","random-event-1060","random-event-1061","random-event-1062","random-event-1063","random-event-1121","random-event-1064","random-event-1065","random-event-1066","random-event-1067","random-event-1068","random-event-1069","random-event-1070","random-event-1071","random-event-1072","random-event-1073","random-event-1074","random-event-1075","random-event-1076","random-event-1077","random-event-1078","random-event-1079","random-event-1080","random-event-1081","random-event-1082","random-event-1083","random-event-1084","random-event-1085","random-event-1086","random-event-1087","random-event-1088","random-event-1089","random-event-1090","random-event-1091","random-event-1092","random-event-1093","random-event-1094","random-event-1095","random-event-1096","random-event-1097","random-event-1098","random-event-1099","random-event-1100","random-event-1101","random-event-1102","random-event-1103","random-event-1104","random-event-1105","random-event-1106","random-event-1107","random-event-1108","random-event-1109","random-event-1110","random-event-1111","random-event-1112","random-event-1113","random-event-1114","random-event-1115","random-event-1116","random-event-1117","random-event-1122","random-event-1123","easter-egg-276","easter-egg-317","vehicle-spawn-529","vehicle-spawn-553","easter-egg-278","random-event-1124","easter-egg-279","yellow-loot-box-1097","easter-egg-280","easter-egg-281","easter-egg-282","easter-egg-283","easter-egg-284","easter-egg-285","vehicle-spawn-571","easter-egg-286","easter-egg-287","easter-egg-288","easter-egg-289","easter-egg-290","random-event-1125","easter-egg-291","yellow-loot-box-1102","easter-egg-292","easter-egg-293","easter-egg-294","easter-egg-295","easter-egg-296","easter-egg-297","easter-egg-298","weapon-spawn-282","vehicle-spawn-592","easter-egg-299","easter-egg-300","random-event-1126","random-event-1127","easter-egg-301","random-event-1128","vehicle-spawn-604","easter-egg-277","easter-egg-302","random-event-1129","easter-egg-303","easter-egg-304","easter-egg-305","easter-egg-306","easter-egg-307","random-event-1130","easter-egg-308","easter-egg-309","easter-egg-310","easter-egg-311","easter-egg-312","vehicle-spawn-624","easter-egg-313","random-event-1131","easter-egg-314","random-event-1132","random-event-1133","hidden-package-501","easter-egg-315","easter-egg-316","easter-egg-318","random-event-1134","unique-weapon-101","unique-weapon-102","random-event-1154","random-event-1153","random-event-1140","random-event-1187","random-event-1176","random-event-1151","random-event-1200","random-event-1158","random-event-1177","random-event-1152","random-event-1185","unique-weapon-100","random-event-1150","random-event-1184","random-event-1155","random-event-1192","random-event-1186","random-event-1159","random-event-1148","random-event-1161","random-event-1181","random-event-1174","random-event-1183","random-event-1196","random-event-1166","easter-egg-319","random-event-1180","random-event-1199","random-event-1198","random-event-1149","random-event-1179","random-event-1147","random-event-1136","random-event-1188","random-event-1189","random-event-1168","random-event-1175","random-event-1191","random-event-1173","random-event-1195","random-event-1170","random-event-1197","random-event-1178","random-event-1193","random-event-1141","random-event-1194","random-event-1182","random-event-1143","random-event-1156","random-event-1145","random-event-1142","random-event-1137","random-event-1167","random-event-1135","random-event-1190","random-event-1163","random-event-1144","random-event-1165","random-event-1169","random-event-1171","random-event-1157","random-event-1138","random-event-1160","random-event-1139","random-event-1172","random-event-1162","random-event-1146","random-event-1164","vehicle-spawn-657","random-event-1201","random-event-1202","easter-egg-320","easter-egg-321","easter-egg-322","random-event-1204","easter-egg-323","random-event-1205","random-event-1206","easter-egg-324","random-event-1207","random-event-1208","random-event-1209","easter-egg-325","random-event-1210","random-event-1211","random-event-1212","random-event-1213","random-event-1214","random-event-1215","easter-egg-329","easter-egg-326","easter-egg-327","random-event-1220","easter-egg-328","random-event-1219","random-event-1216","random-event-1224","random-event-1221","random-event-1217","random-event-1222","random-event-1218","vehicle-spawn-671","random-event-1223"]);
const directory6=[
["clothing-001",26,501.5,456.8,"Stock 305","Vice City","ultimate"],
["haircut-001",28,431.9,618.3,"Sara's Unisex Salon","Hamlet","ultimate"],
["tattoo-001",29,500.2,454.5,"Electric Fang Tattoo","Vice City","ultimate"],
["food-and-drink-001",34,318.7,370.7,"Hank's Waffles","Port Gellhorn",""],
["landmark-001",66,419.4,364.4,"Ambrosia Raceway Park","Ambrosia",""],
["landmark-003",66,461.8,479.6,"Fleeca Field","Vice City",""],
["landmark-004",66,301,440.2,"Gellhorn International Raceway","Port Gellhorn",""],
["landmark-005",66,450.3,364.1,"Lake Leonida","ambrosia",""],
["landmark-007",66,573.3,492,"Ocean View Hotel","Vice Beach",""],
["landmark-008",66,404.8,312.9,"Mount Kalaga National Park","kalaga",""],
["landmark-010",66,502.5,498.6,"Sahara Arena","Vice City",""],
["landmark-011",66,444.8,534.8,"Vice City International Airport","Vice City",""],
["nightclub-001",38,491,496.9,"NINE1NINE","Vice City",""],
["food-and-drink-002",34,441.6,676.8,"The Rusty Anchor","Key Lento",""],
["nightclub-002",38,312.8,400.1,"Delights","Port Gellhorn",""],
["landmark-013",66,494.7,384.8,"Evergreen Shopping Mall","Waning Sands",""],
["nightclub-003",38,491,474.2,"Jack of Hearts","Vice City",""],
["landmark-016",66,512.6,508.4,"Vice City Ferris Wheel","Vice City",""],
["landmark-017",66,501.6,455.8,"Stockyard Walls","Vice City",""],
["landmark-018",66,294.5,712.6,"Naval Air Station","hamlet",""],
["landmark-020",66,380.8,715.1,"Leonida Keys","keys",""],
["landmark-021",66,514.5,566.7,"Vice City Oceanarium","vice",""],
["landmark-022",66,381.2,371,"Thrillbilly Mud Club","Ambrosia",""],
["vehicle-mod-shop-001",14,484.9,481.9,"Rideout Customs","Vice City","ultimate"],
["ammu-nation-001",31,456.2,589.3,"Phil's Ammu-Nation","Vice City",""],
["public-transport-001",20,494.5,488.1,"Vice City Arts Center Metro Station","Vice City",""],
["landmark-023",66,394.2,526.3,"Vice City Sign","Vice City",""],
["landmark-024",66,499.6,601.1,"Catalan Key Lighthouse","keys",""],
["nightclub-004",38,558.1,470.2,"Effluvia","Vice Beach",""],
["marina-001",22,431.3,692.7,"Key Lento Marina Club","Key Lento",""],
["golf-001",42,535,439.5,"Leaf Links Golf Club","Vice Beach",""],
["bar-001",37,491.8,475.3,"Hoodwinks Bar","Vice City",""],
["police-station-001",1,558.7,499.5,"Vice Beach Police Department","Vice Beach",""],
["police-station-002",1,423.3,378.7,"Ambrosia Police Department","Ambrosia",""],
["fire-station-001",2,463.8,508.5,"City of Vice Fire Rescue Station","Vice City",""],
["bank-001",4,559.2,455.3,"Fleeca - Washington Beach","Vice Beach",""],
["bank-002",4,565,510.4,"Fleeca - Ocean Beach","Vice Beach",""],
["food-and-drink-003",34,482.5,463.4,"Conch King","Vice City",""],
["food-and-drink-004",34,347.8,617.9,"Bite House","Watson Bay",""],
["food-and-drink-005",34,309.4,375.6,"Mason's Shrimp Shack","Port Gellhorn",""],
["food-and-drink-006",34,313.2,404.5,"Lucky Plucker","Port Gellhorn",""],
["food-and-drink-007",34,575.4,480.4,"The Amalfi","Vice Beach",""],
["food-and-drink-008",34,572.7,493.6,"Seven Seas Seafood","Vice Beach",""],
["food-and-drink-009",34,572.1,499.6,"Bobby Hurricane's","Vice Beach",""],
["food-and-drink-010",34,500.1,463.9,"Perkins Deli","Vice City",""],
["convenience-store-002",6,449.5,679,"247 - Key Lento","Key Lento",""],
["convenience-store-003",6,459.9,580.5,"Xero Food Mart - Southside","Vice City",""],
["landmark-026",66,500.1,459.8,"Vice Vinyl","Vice City",""],
["ammu-nation-002",31,313.8,406.8,"Pawn & Gun - Port Gellhorn","Port Gellhorn",""],
["convenience-store-004",7,313.1,391.2,"Uncle Jack’s Liquor - Port Gellhorn","Port Gellhorn",""],
["convenience-store-005",6,480.5,464,"Vetiver Minimarket","Vice City",""],
["phone-store-002",9,313.1,390.6,"Game Horde","Port Gellhorn",""],
["landmark-027",66,420.3,712.6,"Wonder Whale","Key Lento",""],
["gas-station-001",11,346.6,400.5,"Alpha Gas Station","Port Gellhorn",""],
["gas-station-002",11,428.7,382.2,"Xero Gas Station","Ambrosia",""],
["gas-station-003",11,487.7,423.5,"Arrow Gas Station","vice",""],
["landmark-028",66,497.9,490.8,"Palaestra Tower","Vice City",""],
["landmark-029",66,486.8,525.8,"Heath Tower","Vice City",""],
["landmark-030",66,496.7,526.8,"Piker Financial Center","Vice City",""],
["landmark-031",66,499.7,527.5,"ShoreFront","Vice City",""],
["landmark-032",66,496.1,489.3,"Galina Ballet Opera House","Vice City",""],
["landmark-033",66,476.6,513.2,"El Gabeto Center","Vice City",""],
["public-transport-002",20,305.9,399.5,"Port Gellhorn Train Station","Port Gellhorn",""],
["landmark-035",66,301.7,369.4,"Bocamar Bridge","Port Gellhorn",""],
["landmark-036",66,533.2,506.2,"Star Island Bridge","Vice City",""],
["landmark-037",66,508.7,478.7,"Rivo Bridge","Vice City",""],
["landmark-038",66,496.4,533.3,"Catalan Boulevard Bridge","Vice City",""],
["landmark-039",66,315.5,389.4,"Gellhorn Roadhouse Sign","Port Gellhorn",""],
["marina-002",22,565.3,453,"Washington Beach Marina","Vice Beach",""],
["fire-station-002",2,487.4,457.7,"La Perle Fire Station","Vice City",""],
["hospital-001",0,544.4,446.2,"Vice Beach Hospital","Vice Beach",""],
["safehouse-004",66,573.2,462.3,"Y Vice City Hotel","Vice Beach",""],
["marina-003",22,554.4,515.5,"Vice Beach Marina (Ocean Beach)","Vice Beach",""],
["gas-station-004",11,502.9,380.4,"Waning Sands Gas Station","Waning Sands",""],
["public-transport-003",20,464.2,474.9,"Fleeca Field Metro Station","Vice City",""],
["public-transport-004",20,463.4,521.1,"VCIA Metromover Station","Vice City",""],
["vehicle-mod-shop-004",14,311.3,430.6,"Whisler Motorsport","Port Gellhorn",""],
["police-station-003",1,317.9,416.5,"Port Gellhorn Police Station","Port Gellhorn",""],
["marina-005",22,408.2,719.8,"Key Lento Marina","Key Lento",""],
["public-transport-005",24,437.8,536.2,"Vice City International Airport","vice",""],
["haircut-002",28,431.6,623,"Kurt's Barber Shop","Hamlet",""],
["fence-001",8,491.3,475.4,"Vice City Pawn","Vice City",""],
["gas-station-006",11,490,476.2,"Xero Gas Station (Crosstown)","Vice City",""],
["nightclub-005",38,488,497.3,"The Vault","Vice City",""],
["marina-006",22,507.9,507.2,"Shoreline Marina","Vice City",""],
["public-transport-006",20,440.6,395.9,"Ambrosia Station","Ambrosia",""],
["gas-station-007",11,471.4,480.9,"Xero Gas Station (Rockridge)","Vice City",""],
["public-transport-007",20,495.7,511.9,"Downtown Metromover Station","Vice City",""],
["public-transport-008",20,499.4,519.4,"Catalan Blvd Metromover Station","Vice City",""],
["convenience-store-007",6,424.5,708.7,"Leonida Key Lento Mini Mart","Key Lento",""],
["fence-002",8,492.7,460.3,"La Perle Pawn Shop","Vice City",""],
["fence-003",8,466.8,530.9,"Salton Pawn Shop","Vice City",""],
["ammu-nation-003",31,473,491.8,"Vice City Gun & Pawn","Vice City",""],
["fence-004",8,432.4,625.4,"Hamlet Pawn","Hamlet",""],
["marina-007",22,505.9,482.8,"Bayside Marina","Vice City",""],
["gas-station-008",11,384.4,586.2,"Mariana County Gas Station","Watson Bay",""],
["public-transport-009",20,445.1,536.2,"Vice City International Airport Metromover Station","Vice City",""],
["public-transport-010",20,486.3,509.9,"Downtown Metro Station (North)","Vice City",""],
["vehicle-mod-shop-005",14,476,516.2,"Euroform Automotive","Vice City",""],
["food-and-drink-011",34,460.6,585.8,"Peewees - Southside","Vice City",""],
["public-transport-011",24,379.6,384.8,"Ambrosia Airfield","Ambrosia",""],
["gas-station-009",11,313.7,402,"Port Gellhorn Gas Station","Port Gellhorn",""],
["public-transport-012",24,379,338.5,"Kelly County Airfield","mariana",""],
["public-transport-013",24,282.8,410.4,"Port Gellhorn Airfield","Port Gellhorn",""],
["public-transport-014",24,399.3,267.5,"Lummox County Airfield","mariana",""],
["public-transport-015",24,327.3,589.3,"Watson Bay Airport","Watson Bay",""],
["public-transport-016",24,425.3,650.2,"LTF Airfield","mariana",""],
["public-transport-017",24,462.8,407.7,"Leonard County Airfield","Ambrosia",""],
["public-transport-018",24,486.5,375.8,"Sundown Private Airfield","Waning Sands",""],
["public-transport-019",24,383.7,603.2,"Mariana County Airfield","Watson Bay",""],
["convenience-store-008",6,425.9,616.7,"Hamlet Convenience Store","Hamlet",""],
["hospital-002",0,458.3,583.5,"Southside Hospital","Vice City",""],
["gas-station-010",11,459.7,580.4,"Southside Gas Station (South)","Vice City",""],
["gas-station-011",11,317.3,535.8,"Xero Gas Station (Capri South)","Capri",""],
["clothing-005",26,316.6,533.6,"Lost Mines Souvenirs","Capri",""],
["gas-station-012",11,307.9,518.2,"Xero Gas Station (Capri North)","Capri",""],
["marina-008",22,380.9,483.3,"Buckskin Marina","keys",""],
["gym-001",44,556.4,456.8,"Ajax Gym","Vice Beach",""],
["public-transport-020",20,308.1,496.1,"Capri Train Station","Capri",""],
["public-transport-021",20,511.2,389.4,"Waning Sands Train Station","Waning Sands",""],
["public-transport-022",20,488.7,318.1,"Millport Train Station","gellhorn",""],
["public-transport-023",20,391.3,284.7,"Redhill Train Station","redhill",""],
["police-station-004",1,472.8,556.8,"Tequesta Police Station","Vice City",""],
["public-transport-024",20,500.6,418.1,"Belville Train Station","vice",""],
["public-transport-025",20,437,465.6,"Vice-Dale County Train Station","vice",""],
["public-transport-026",20,344,296.5,"Lummox County Train Station","lummox",""],
["cinema-001",39,325.8,369.6,"Port Gellhorn Cinema","Port Gellhorn",""],
["bar-003",37,455.9,527.8,"Gator's Piano Bar","Vice City",""],
["marina-009",22,483.2,585.7,"Peacock Bay Marina","Vice City",""],
["hospital-003",0,479.3,483.6,"Rockridge Hospital","Vice City",""],
["marina-010",22,316.4,717,"Goose Key Marina","keys",""],
["public-transport-027",20,485.3,524.4,"Downtown Metro Station (South)","Vice City",""],
["marina-011",22,542,457.8,"Vice Beach Marina","Vice Beach",""],
["gas-station-014",11,517.3,386.2,"Xero Gas Station (Waning Sands)","Waning Sands",""],
["police-station-005",1,516.5,383.6,"Waning Sands Police Department","Waning Sands",""],
["public-transport-028",20,472.4,558.7,"Peacock Bay Metro Station","Vice City",""],
["public-transport-029",20,464.9,519,"VCIA Train Station","Vice City",""],
["public-transport-030",20,464.2,519.5,"VCIA Metro Station","Vice City",""],
["public-transport-031",20,438,506.5,"Salton Metromover Station","Vice City",""],
["public-transport-032",20,281.4,352.2,"Draper Island Train Station","Port Gellhorn",""],
["public-transport-033",20,491.8,480.7,"Crosstown Metromover Station","Vice City",""],
["food-and-drink-012",34,495.9,526.7,"Mammacita's","Vice City",""],
["tattoo-002",29,446,683.4,"The Inked Mermaid","Key Lento",""],
["food-and-drink-013",34,449.5,678.8,"Marbles - Key Lento","Key Lento",""],
["food-and-drink-014",34,456.9,590,"Chacey’s - Southside","Vice City",""],
["gas-station-016",11,458.9,566.9,"Southside Gas Station (North)","Vice City",""],
["convenience-store-009",6,477,309.8,"Trotman's Super Market","vice",""],
["bar-004",37,477.6,309.4,"Jacob's Tavern Bar","vice",""],
["convenience-store-010",6,502.7,379.6,"247 - Waning Sands","Waning Sands",""],
["gym-002",44,575.3,499.4,"Vice Beach Outdoor Gym","Vice Beach",""],
["ammu-nation-004",31,504,454.3,"Iron & Oak","Vice City",""],
["food-and-drink-015",34,457.2,590.3,"Cluckin' Bell","Vice City",""],
["food-and-drink-016",34,557.8,455.2,"Bayshore Burger Shot","Vice Beach",""],
["gas-station-017",11,509.3,451.9,"Ron Gas","Vice City",""],
["convenience-store-011",6,509.9,451.5,"RON Stop'N'Snack - Bayside","Vice City",""],
["car-wash-008",13,510.3,451.5,"RON Car Wash - Bayside","Vice City",""],
["ammu-nation-005",31,311.3,710.4,"Barrage Gun Supply","hamlet",""],
["ammu-nation-006",31,445.4,685.1,"Chuck’s Tackle & Shot","Key Lento",""],
["ammu-nation-007",31,360.9,617.4,"Guns Aplenty!","Watson Bay",""],
["ammu-nation-008",31,338.1,557.1,"Richardson Hunting Supplies","hamlet",""],
["ammu-nation-009",31,300.6,515.2,"Woodhatch","Capri",""],
["ammu-nation-010",31,439.8,618.3,"Big Shots","Hamlet",""],
["ammu-nation-011",31,431.6,607.3,"Hamlet Traders","Hamlet",""],
["ammu-nation-012",31,475.3,549.4,"Tequesta Guns & Ammo","Vice City",""],
["ammu-nation-013",31,469.7,530.6,"Vice City Firearms","Vice City",""],
["ammu-nation-014",31,474.3,507.8,"Martez Empenos","Vice City",""],
["ammu-nation-015",31,458.6,498.8,"Jackson Firearms","Vice City",""],
["ammu-nation-016",31,488.6,491.5,"Pawn & Gun - Crosstown","Vice City",""],
["ammu-nation-017",31,491.6,505.2,"Quickscope","Vice City",""],
["ammu-nation-018",31,431.9,469,"Black Eagle","vice",""],
["ammu-nation-019",31,477.1,470.8,"Zenon’s Pawn Shop","Vice City",""],
["ammu-nation-021",31,564.6,468.9,"Prestige Firearms","Vice Beach",""],
["ammu-nation-022",31,449.1,424.1,"Tactical Outlet Guns","Ambrosia",""],
["ammu-nation-023",31,301.1,385.7,"Gellhorn Outfitters","Port Gellhorn",""],
["ammu-nation-024",31,409,379.3,"Biff’s Gun Supply","Ambrosia",""],
["ammu-nation-025",31,413.4,294.4,"Rusty Willis Jr. Hunting Supplies","vice",""],
["bank-006",4,428.1,704.3,"Fleeca - Key Lento","Key Lento",""],
["bank-007",4,353.9,614.3,"Shorefront - Watson Bay","Watson Bay",""],
["bank-008",4,295.3,503.5,"Gibson Brothers Bank","Capri",""],
["bank-009",4,471,568.3,"Lombank - Peacock Bay","Vice City",""],
["bank-010",4,472.6,565.1,"Fleeca - Peacock Bay","Vice City",""],
["bank-011",4,488.4,519.1,"Shorefront - Downtown","Vice City",""],
["bank-012",4,469.8,486.9,"Shorefront - Rockridge","Vice City",""],
["bank-013",4,501.2,461.5,"Lombank - Bayside","Vice City",""],
["bank-014",4,567,470.8,"Lombank - Ocean Beach","Vice Beach",""],
["bank-015",4,568.5,496.1,"Fleeca - Ocean Beach","Vice Beach",""],
["bank-016",4,562.8,504.7,"Shorefront - Ocean Beach","Vice Beach",""],
["bank-017",4,468.6,424.3,"Druthers State Bank","vice",""],
["bank-018",4,425.8,375.2,"Shorefront - Ambrosia","Ambrosia",""],
["bank-019",4,458.2,527.3,"Fleeca - VCIA","Vice City",""],
["bank-020",4,482.7,546.4,"Fleeca - Tequesta","Vice City",""],
["bank-021",4,493.9,521.8,"Lombank - Downtown","Vice City",""],
["bank-022",4,489.6,517.5,"Fleeca - Downtown","Vice City",""],
["bank-023",4,563.9,511,"Lombank - Ocean Beach","Vice Beach",""],
["bank-024",4,556.3,500.9,"Lombank - Ocean Beach","Vice Beach",""],
["bank-025",4,567.5,476.2,"Shorefront - Ocean Beach","Vice Beach",""],
["car-wash-002",13,450,505.8,"RON Car Wash - Salton","Vice City",""],
["car-wash-003",13,456.5,514.6,"Park N Glow","Vice City",""],
["car-wash-004",13,448.6,476.1,"RON Car Wash - Balsero","Vice City",""],
["car-wash-005",13,459,579.7,"Xero Car Wash - Southside","Vice City",""],
["car-wash-006",13,493.6,453,"Xero Car Wash - La Perle","Vice City",""],
["clothing-006",26,457.1,587.8,"Slinger - Southside","Vice City",""],
["clothing-007",26,471.6,563.3,"Slinger - Peacock Bay","Vice City",""],
["clothing-008",26,484.3,544.3,"Slinger - Tequesta","Vice City",""],
["clothing-009",26,488.3,520.8,"Slinger - Downtown","Vice City",""],
["clothing-010",26,495.1,513.3,"Suburban","Vice City",""],
["clothing-011",26,492.1,475.3,"Urban Legendz","Vice City",""],
["clothing-012",26,480.6,465.3,"Drip Drops","Vice City",""],
["clothing-013",26,501.5,446.4,"Slinger - Decor District","Vice City",""],
["clothing-014",26,504.9,439.4,"This / That - Decor District","Vice City",""],
["clothing-015",26,564.6,470,"Slinger - Ocean Beach","Vice Beach",""],
["clothing-016",26,568,469.8,"Mid - Ocean Beach 1","Vice Beach",""],
["clothing-017",26,566.5,493.9,"This / That - Ocean Beach 1","Vice Beach",""],
["clothing-018",26,563.2,505,"Mid - Ocean Beach 2","Vice Beach",""],
["clothing-019",26,565.3,516.7,"This / That - Ocean Beach 2","Vice Beach",""],
["clothing-020",26,504.7,388.3,"This / That - Waning Sands","Waning Sands",""],
["clothing-021",26,507.4,386,"Mid - Waning Sands","Waning Sands",""],
["clothing-022",26,491.4,520.8,"Alpha Sports - Downtown","Vice City",""],
["clothing-023",26,506.9,515.1,"Endzone - Downtown","Vice City",""],
["clothing-024",26,506.4,499.2,"Eris","Vice City",""],
["clothing-025",26,566.1,516.7,"Alpha Sports - Ocean Beach 1","Vice Beach",""],
["clothing-026",26,561.5,505.2,"Endzone - Ocean Beach 1","Vice Beach",""],
["clothing-027",26,561.9,504.5,"Alpha Sports - Ocean Beach 2","Vice Beach",""],
["clothing-028",26,566.5,498.4,"Endzone - Ocean Beach 2","Vice Beach",""],
["clothing-029",26,566.3,475.1,"Alpha Sports - Ocean Beach 3","Vice Beach",""],
["clothing-030",26,569.1,470.9,"Alpha Sports - Ocean Beach 4","Vice Beach",""],
["clothing-031",26,571,469.1,"Endzone - Washington Beach","Vice Beach",""],
["clothing-032",26,507.4,388.3,"Alpha Sports - Waning Sands","Waning Sands",""],
["clothing-033",26,296.6,503.4,"Nola - Capri","Capri",""],
["clothing-034",26,295.3,500.4,"Ferruccio Tucci - Capri","Capri",""],
["clothing-035",26,471.3,563.1,"Nola - Peacock Bay","Vice City",""],
["clothing-036",26,567.1,516.6,"Nola - Ocean Beach 1","Vice Beach",""],
["clothing-037",26,570.3,490.4,"Ferruccio Tucci - Ocean Beach 1","Vice Beach",""],
["clothing-038",26,564.4,470.8,"Nola - Ocean Beach 2","Vice Beach",""],
["clothing-039",26,561.9,471.1,"Ferruccio Tucci - Ocean Beach 2","Vice Beach",""],
["clothing-040",26,504.6,444,"Nola - Decor District","Vice City",""],
["clothing-041",26,504.4,442.8,"Ferruccio Tucci - Decor District","Vice City",""],
["clothing-042",26,506.5,385.4,"Ferruccio Tucci - Waning Sands","Waning Sands",""],
["clothing-043",26,413,720.1,"Leroy’s","Key Lento",""],
["clothing-044",26,420.3,712.3,"The Wonder Whale","Key Lento",""],
["clothing-045",26,437.6,695.2,"Billie’s Key Lento Gift Shop","Key Lento",""],
["clothing-046",26,444.3,692.3,"Key Lento Kahuna","Key Lento",""],
["clothing-047",26,425.2,487.5,"Souvenir Shop","Vice City",""],
["clothing-048",26,425.2,489.1,"Dollar Domain","Vice City",""],
["clothing-049",26,474.3,511.4,"Little Cuba Souvenir Store","Vice City",""],
["clothing-050",26,502.3,507.1,"Telegraphe","Vice City",""],
["clothing-051",26,502.5,511,"Sea Swell Gifts","Vice City",""],
["clothing-052",26,502.5,512,"Starboard Souvenirs","Vice City",""],
["clothing-054",26,502.6,512.4,"Sunshine Sally’s","Vice City",""],
["clothing-056",26,503.5,513.3,"Coquina Box","Vice City",""],
["clothing-057",26,503.8,513.6,"Knick Knack Paddle Shack","Vice City",""],
["clothing-059",26,505.6,514.1,"Washed Ashore Souvenirs","Vice City",""],
["clothing-053",26,502.7,512.0,"Vice Style","Downtown, Vice City",""],
["clothing-055",26,502.7,512.6,"Dock Ring Souvenirs","Downtown, Vice City",""],
["clothing-058",26,504.0,513.6,"Island Gifts","Downtown, Vice City",""],
["clothing-060",26,568.8,496.1,"Coastal Souvenirs","Vice Beach",""],
["clothing-061",26,570.9,485.2,"De’luge Swimwear","Vice Beach",""],
["clothing-062",26,569.9,471.1,"Larry’s Lagoon","Vice Beach",""],
["clothing-063",26,569.9,469.8,"Waves","Vice Beach",""],
["clothing-064",26,565,473.2,"Gifts A GoGo","Vice Beach",""],
["clothing-065",26,561.4,471.2,"Beach Please","Vice Beach",""],
["clothing-066",26,428.5,703.2,"Nifty Threads Island Wear","Key Lento",""],
["clothing-067",26,430.7,624.3,"Hamlet Thrift","Hamlet",""],
["clothing-068",26,480.4,467.3,"Aline’s Thrift Store","Vice City",""],
["clothing-069",26,500.3,455.4,"Dr Froogal","Vice City",""],
["clothing-070",26,313.3,425.1,"Bargain World","Port Gellhorn",""],
["electronics-001",9,431,611.1,"Zekes Gadgets","Hamlet",""],
["electronics-002",9,490.7,538.2,"Tech Point - Tequesta","Vice City",""],
["electronics-003",9,488.1,520.7,"Electronick","Vice City",""],
["electronics-004",9,485.4,508.9,"Simply Sound","Vice City",""],
["electronics-005",9,473.4,503,"Super Friki Inc.","Vice City",""],
["electronics-006",9,489.2,484.1,"Cell Phone Zone","Vice City",""],
["electronics-007",9,500.5,463.1,"Electric Boulevard","Vice City",""],
["electronics-008",9,482.9,460.6,"Best Priced Electrical Supplies","Vice City",""],
["electronics-009",9,557.7,470.9,"Tech Point - Ocean Beach","Vice Beach",""],
["electronics-010",9,568.2,470.9,"Beta Audio and Electronics","Vice Beach",""],
["electronics-011",9,569.8,474.3,"Easy Electronics","Vice Beach",""],
["electronics-012",9,567.6,483.7,"ACPC","Vice Beach",""],
["electronics-013",9,561.6,495.9,"Aural Expert","Vice Beach",""],
["electronics-014",9,471.2,421.4,"Empowered Electronics","vice",""],
["food-and-drink-017",34,438.5,613.8,"Pollo Diablo - Hamlet","Hamlet",""],
["food-and-drink-018",34,474.3,550.4,"Frank’s Waffles","Vice City",""],
["food-and-drink-019",34,471.8,537.3,"Marbles - Salton","Vice City",""],
["food-and-drink-020",34,461.5,527.1,"Pollo Diablo - VCIA","Vice City",""],
["food-and-drink-021",34,439.7,506.7,"Chacey’s - Salton","Vice City",""],
["food-and-drink-022",34,374,504.3,"Marbles - West Vice-Dale County","keys",""],
["food-and-drink-023",34,470.3,495.2,"Peewees - Rockridge","Vice City",""],
["food-and-drink-024",34,565.8,506.4,"Burger Shot - Ocean Beach","Vice Beach",""],
["food-and-drink-025",34,563.5,502.9,"Pollo Diablo - Ocean Beach","Vice Beach",""],
["food-and-drink-026",34,471.4,432.6,"Taco Bomb - Belville","vice",""],
["food-and-drink-027",34,468.8,422.2,"Peewees - Belville","vice",""],
["food-and-drink-028",34,511.3,380.2,"Taco Bomb - Waning Sands","Waning Sands",""],
["food-and-drink-029",34,492.9,360.4,"Pollo Diablo - Waning Sands","Waning Sands",""],
["food-and-drink-030",34,348,402,"Taco Bomb - Gellhorn","Port Gellhorn",""],
["food-and-drink-031",34,415.7,377.1,"Marbles - Ambrosia","Ambrosia",""],
["food-and-drink-032",34,378.9,287.9,"Taco Bomb - West Kalaga","kalaga",""],
["food-and-drink-033",34,468.8,310.8,"Pollo Diablo - Millport","gellhorn",""],
["fence-006",8,428.2,701.2,"Donnie","Key Lento",""],
["fence-007",8,310.6,409.4,"Moses","Port Gellhorn",""],
["fence-008",8,311,396.5,"Dunk's Trailer","Port Gellhorn",""],
["fence-009",8,429.7,485.3,"Randy","Vice City",""],
["public-transport-034",23,569.1,540.8,"Dalton Island Ferry Terminal","vice",""],
["footwear-001",27,436.4,696.1,"Flip Flop House","Key Lento",""],
["footwear-002",27,295.2,501.7,"Callus - Capri","Capri",""],
["footwear-003",27,494.6,514.2,"WHS - Downtown 1","Vice City",""],
["footwear-004",27,502.2,508.3,"Podium Sports - Downtown","Vice City",""],
["footwear-005",27,502.3,504.4,"WHS - Downtown 2","Vice City",""],
["footwear-006",27,505.6,441.9,"Callus - Decor District","Vice City",""],
["footwear-007",27,557.1,471.7,"Callus - Ocean Beach 1","Vice Beach",""],
["footwear-008",27,557.8,471.6,"Podium Sports - Ocean Beach 1","Vice Beach",""],
["footwear-009",27,561.5,473.7,"WHS - Ocean Beach","Vice Beach",""],
["footwear-010",27,567.5,492.2,"Callus - Ocean Beach 2","Vice Beach",""],
["footwear-011",27,563,505.3,"Podium Sports - Ocean Beach 2","Vice Beach",""],
["footwear-012",27,503.4,388.1,"Podium Sports - Waning Sands","Waning Sands",""],
["footwear-013",27,504.8,385.8,"Callus - Waning Sands","Waning Sands",""],
["footwear-014",27,313.1,390.4,"WHS - Port Gellhorn","Port Gellhorn",""],
["haircut-004",28,411.9,721,"Barnacle Beauties","Key Lento",""],
["haircut-005",28,357.2,616.9,"Lori Scott Hair & Beauty","Watson Bay",""],
["haircut-006",28,295.2,506.4,"Hair By Clair","Capri",""],
["haircut-007",28,474.5,566.7,"AU Courant","Vice City",""],
["haircut-008",28,479.1,507.3,"Salon Pérez","Vice City",""],
["haircut-009",28,424.3,488.4,"Bellissima Hair Salon","Vice City",""],
["haircut-010",28,471.4,486.5,"Salon Belle","Vice City",""],
["haircut-011",28,474.3,476.7,"Fabiola’s Unisex Salon","Vice City",""],
["haircut-012",28,492.5,474.8,"Crosstown Cutz","Vice City",""],
["haircut-013",28,502.9,455.5,"Clip & Fade","Vice City",""],
["haircut-014",28,571.7,461.4,"Oomph!","Vice Beach",""],
["haircut-015",28,569.9,493.3,"Gabriel Wexler","Vice Beach",""],
["haircut-016",28,473.5,421.4,"A Better You","vice",""],
["haircut-017",28,314.3,409.2,"Pearl House Hair Salon","Port Gellhorn",""],
["haircut-018",28,425.3,376.4,"Captain Starlings Barber Shop","Ambrosia",""],
["liquor-store-001",7,415.4,715.8,"One Stop Liquor - Key Lento","Key Lento",""],
["liquor-store-002",7,434.6,698.7,"Three Sheets Liquor","Key Lento",""],
["liquor-store-003",7,450.1,579.5,"Discount Liquors","Vice City",""],
["liquor-store-004",7,486.6,542.3,"Uncle Jack’s Liquor - Tequesta","Vice City",""],
["liquor-store-005",7,471.5,524.4,"Liquor Store","Vice City",""],
["liquor-store-006",7,478.7,472.3,"Palmis Liquor","Vice City",""],
["liquor-store-007",7,491.8,474,"Dutch Courage","Vice City",""],
["liquor-store-008",7,499.8,472.7,"Uncle Jack’s Liquor - Bayside","Vice City",""],
["liquor-store-009",7,488.6,456.1,"Zak’s Liquor","Vice City",""],
["liquor-store-010",7,567.9,468.4,"One Stop Liquor - Ocean Beach","Vice Beach",""],
["liquor-store-011",7,566.5,480.3,"Corked Wine Bank","Vice Beach",""],
["liquor-store-012",7,565,499.8,"Ocean Beach Liquor","Vice Beach",""],
["liquor-store-013",7,411.4,378.9,"Ambrosia Liquors","Ambrosia",""],
["vehicle-mod-shop-006",14,415.6,718.6,"Coastal Auto Care","Key Lento",""],
["vehicle-mod-shop-007",14,305,515.9,"Capri Classic","Capri",""],
["vehicle-mod-shop-008",14,447.7,577.8,"Two Wheel Fury Motorsports","Vice City",""],
["vehicle-mod-shop-009",14,461.8,499.8,"Vice Auto Customs","Vice City",""],
["vehicle-mod-shop-010",14,441.8,502.8,"Lowballers Customs","Vice City",""],
["vehicle-mod-shop-012",14,504.3,451.1,"Stockyard Speedshop","Vice City",""],
["vehicle-mod-shop-013",14,311.8,424.8,"Dirt Merchants","Port Gellhorn",""],
["vehicle-mod-shop-014",14,315,379.9,"Wasteland Off-Road","Port Gellhorn",""],
["vehicle-mod-shop-015",14,454.3,335.2,"One-Eyed Willie’s Auto Shop","vice","ultimate"],
["vehicle-mod-shop-016",14,339.6,294.8,"Ledford Motorcycle Workshop","hamlet",""],
["pay-n-spray-001",15,311,708.3,"Pay 'n' Spray - Southwind","hamlet",""],
["pay-n-spray-002",15,434.5,700.9,"Pay 'n' Spray - Key Lento","Key Lento",""],
["pay-n-spray-003",15,356.4,619.6,"Pay 'n' Spray - Watson Bay","Watson Bay",""],
["pay-n-spray-004",15,315,532.8,"Pay 'n' Spray - Grassrivers","Capri",""],
["pay-n-spray-005",15,419.6,619.6,"Pay 'n' Spray - Hamlet","Hamlet",""],
["pay-n-spray-006",15,462.9,563,"Pay 'n' Spray - Salton","Vice City",""],
["pay-n-spray-007",15,380.6,520.2,"Pay 'n' Spray - West Vice-Dale County","Vice City",""],
["pay-n-spray-008",15,492.4,519.9,"Pay 'n' Spray - Downtown","Vice City",""],
["pay-n-spray-009",15,455,500.8,"Pay 'n' Spray - Balsero","Vice City",""],
["pay-n-spray-010",15,476.8,474.2,"Pay 'n' Spray - La Perle","Vice City",""],
["pay-n-spray-011",15,498.4,457.4,"Pay 'n' Spray - Stockyard","Vice City",""],
["pay-n-spray-012",15,516.3,502.9,"Pay 'n' Spray - Waxman Island","Vice City",""],
["pay-n-spray-013",15,569.4,483.3,"Pay 'n' Spray - Ocean Beach","Vice Beach",""],
["pay-n-spray-014",15,558.7,444.9,"Pay 'n' Spray - Washington Beach","Vice Beach",""],
["pay-n-spray-015",15,522,394.6,"Pay 'n' Spray - Waning Sands","Waning Sands",""],
["pay-n-spray-016",15,306.3,389.9,"Pay 'n' Spray - Port Gellhorn","Port Gellhorn",""],
["pay-n-spray-017",15,427.6,386.5,"Pay 'n' Spray - Ambrosia","Ambrosia",""],
["pay-n-spray-018",15,332.4,304.5,"Pay 'n' Spray - Grayson","hamlet",""],
["pay-n-spray-019",15,478.2,308.2,"Pay 'n' Spray - Millport","gellhorn",""],
["payday-loan-001",5,432.6,625.9,"Quick Buck - Hamlet","Hamlet",""],
["payday-loan-002",5,442.2,613.9,"Payline Loans 247","Hamlet",""],
["payday-loan-003",5,460.3,576,"Payday Loans Store - Southside","Vice City",""],
["payday-loan-004",5,471.6,498.2,"Payday Loans Store - Little Cuba","Vice City",""],
["payday-loan-005",5,476,480.4,"Payday Loans Store - Rockridge","Vice City",""],
["payday-loan-006",5,492.9,460.5,"Quick Buck - La Perle","Vice City",""],
["payday-loan-007",5,311.6,389.7,"Cash Flow","Port Gellhorn",""],
["tattoo-003",29,432.2,619.8,"Layin’ Ink","Hamlet",""],
["tattoo-004",29,487.2,521.3,"Dominion Ink","Vice City",""],
["tattoo-005",29,469.4,499.4,"Hyper Ink","Vice City",""],
["tattoo-006",29,488.9,482.6,"Cross My Heart Tattoos","Vice City",""],
["tattoo-007",29,475.2,476.7,"Inkomplete Tattoo Co.","Vice City",""],
["tattoo-008",29,479.3,468.4,"Twa Ponya Tattoo","Vice City",""],
["tattoo-009",29,568.4,481.7,"Black Spot Tattoo","Vice Beach",""],
["tattoo-010",29,426.4,375.6,"Blood Sugar Tattoo","Ambrosia",""],
["tattoo-011",29,312.1,398.6,"Freedom Tattoo","Port Gellhorn",""],
["public-transport-035",20,375.4,571.1,"Amloco Railway","keys",""],
["public-transport-036",20,483.7,550.2,"Tequesta Station","Vice City",""],
["public-transport-037",20,486.3,537.3,"Mule City Line 2","Vice City",""],
["public-transport-038",20,492.4,500.5,"Courthouse Station","Vice City",""],
["public-transport-039",20,443,507.3,"Vice City Airport Village Station","Vice City",""],
["public-transport-040",20,283.7,360,"Draper Island Station","Port Gellhorn",""],
["public-transport-041",20,340.5,300.3,"Grayson Station","keys",""],
["bar-005",37,471.7,572.6,"The Fitz-Gerald Rooftop Bar","Vice City",""],
["bar-006",37,476.6,576.4,"Peacock Bay South Tower Rooftop Bar","Vice City",""],
["bar-007",37,476.9,578.8,"Bar","Vice City",""],
["bar-008",37,384.2,608.6,"Paradise RV Park Bar","Watson Bay",""],
["bar-009",37,431.8,615.9,"Bar","Hamlet",""],
["bar-010",37,432.1,617.3,"Maximo Grill","Hamlet",""],
["bar-011",37,356.1,624.4,"Nate's Bar","Watson Bay",""],
["bar-012",37,430.8,633.5,"Skeeter's","Hamlet",""],
["bar-013",37,452.7,684,"Manatee's Rest","Key Lento",""],
["bar-014",37,433,690.7,"The Cheeky Mutineer","Key Lento",""],
["bar-015",37,421.4,711.7,"The Wonder Whale Picnic Area","Key Lento",""],
["bar-016",37,426.4,712.5,"Crastenburg Hotel Poolside Bar","Key Lento",""],
["bar-017",37,408.6,718.1,"La Medusa","Key Lento",""],
["bar-018",37,314.1,716.4,"Chicky's Tiki Bar","hamlet",""],
["bar-019",37,343.4,475.7,"The Hog House Bar","keys",""],
["bar-020",37,422.6,484.5,"Bar","Vice City",""],
["bar-021",37,423.3,485.7,"Zotico's","Vice City",""],
["bar-022",37,426.2,490.1,"Mariposa Bar","Vice City",""],
["bar-023",37,474.3,511.2,"La Vaca Sabrosa","Vice City",""],
["bar-024",37,474.1,515.9,"Riverbank Waterside Bar","Vice City",""],
["bar-025",37,475.8,505.2,"Trouble & Strife","Vice City",""],
["bar-026",37,475.3,511.4,"El Rincon Notorio Restaurant","Vice City",""],
["bar-027",37,289,514.8,"Bar","Capri",""],
["bar-028",37,289.8,511.2,"Bar","Capri",""],
["bar-029",37,322,531.2,"Bar","Capri",""],
["bar-030",37,322.2,529.1,"Bar","Capri",""],
["bar-031",37,475.3,566.2,"Bodega De Mora","Vice City",""],
["bar-032",37,472.2,562.9,"Bonds Bistro","Vice City",""],
["bar-033",37,475.3,578.3,"Bar","Vice City",""],
["bar-034",37,573.6,456.4,"Albany Hotel Poolside Bar","Vice Beach",""],
["bar-035",37,573.5,453.4,"High Tide Hotel Rooftop Bar","Vice Beach",""],
["bar-036",37,569.9,446.3,"Zaffre Poolside Bar","Vice Beach",""],
["bar-037",37,571.4,452.4,"La Villette Rooftop Bar","Vice Beach",""],
["bar-038",37,575.2,456.2,"Albany Hotel Outdoor Bar","Vice Beach",""],
["bar-039",37,574.9,453.1,"High Tide Hotel Poolside Bar","Vice Beach",""],
["bar-040",37,500.9,457.6,"Courtyard Bar","Vice City",""],
["bar-041",37,498.1,456.7,"Tamarro Bar","Vice City",""],
["bar-042",37,497.2,455.9,"Lot6","Vice City",""],
["bar-043",37,498.2,459.8,"Bar","Vice City",""],
["bar-044",37,564.5,454.1,"Hotel Sapphire Lounge Bar","Vice Beach",""],
["bar-045",37,566.7,454.7,"Hotel Sapphire Poolside Bar","Vice Beach",""],
["bar-046",37,576.5,461.8,"Y Hotel Outdoor Bar","Vice Beach",""],
["bar-047",37,574.5,462.5,"Y Hotel Indoor Bar","Vice Beach",""],
["bar-048",37,568.9,469.8,"Bar","Vice Beach",""],
["bar-049",37,569.2,462.4,"Hotel Valetta Poolside Bar","Vice Beach",""],
["bar-050",37,481.8,463.2,"Conch King Outdoor Bar","Vice City",""],
["bar-051",37,576.4,474.5,"Bar","Vice Beach",""],
["bar-052",37,571.8,486.6,"Calique Rooftop Bar","Vice Beach",""],
["bar-053",37,572.9,496.7,"The Banana Hole Main Bar","Vice Beach",""],
["bar-054",37,577,481.8,"Ocean Bay Apartments Rooftop Bar","Vice Beach",""],
["bar-055",37,573,492,"Ocean View Poolside Bar","Vice Beach",""],
["bar-056",37,573.7,484.7,"The Shores Poolside Bar","Vice Beach",""],
["bar-057",37,573.4,491.1,"Ocean View Rooftop Bar","Vice Beach",""],
["bar-058",37,573.2,489.5,"Glamis Hotel Rooftop Bar","Vice Beach",""],
["bar-059",37,573.9,478.2,"Eden Grove","Vice Beach",""],
["bar-061",37,565.2,479.1,"The Emerald Rooftop Bar","Vice Beach",""],
["bar-062",37,548.7,480.8,"Beach Rose Apartments Poolside Bar","Vice Beach",""],
["bar-063",37,501.9,485,"Igigi Food & Wine","Vice City",""],
["bar-064",37,553.7,488.9,"Beach Rose Apartments Poolside Bar","Vice Beach",""],
["bar-065",37,505.7,498.7,"Dunk's Bar","Vice City",""],
["bar-066",37,506.9,492.6,"Future Leonida Art Museum Bar","Vice City",""],
["bar-067",37,505.7,498,"Jagua Club Lounge","Vice City",""],
["bar-068",37,515.7,494,"Wildland Zoo Beach Bar","Vice City",""],
["bar-069",37,550.8,497.7,"Ocean West Poolside Bar","Vice Beach",""],
["bar-070",37,563,502.6,"Bar","Vice Beach",""],
["bar-071",37,526.8,505.1,"The Savannah Restaurant & Bar","Vice City",""],
["bar-072",37,555.4,504.5,"Harrison Harbor Rooftop Bar","Vice Beach",""],
["bar-073",37,491.8,508.4,"Arcadian Bar","Vice City",""],
["bar-074",37,568.9,510.1,"Básica Living Bar","Vice Beach",""],
["bar-075",37,574.7,521.8,"Acai Dreams Balcony VIP Bar","Vice Beach",""],
["bar-076",37,571.5,516.6,"Bar","Vice Beach",""],
["bar-077",37,573.7,521.9,"Acai Dreams Indoor Bar","Vice Beach",""],
["bar-078",37,576.4,520.2,"Barra Rosa Drinks Stand","Vice Beach",""],
["bar-079",37,573.7,522.4,"Acai Dreams Rooftop Bar","Vice Beach",""],
["bar-080",37,575.3,513.8,"Romeo Cole Beachside Bar","Vice Beach",""],
["bar-081",37,496.1,516.4,"Flavors Bar","Vice City",""],
["bar-082",37,497.3,518.6,"Spicy Mermaid Outdoor Bar","Vice City",""],
["bar-083",37,560.8,517.7,"Lucciano's","Vice Beach",""],
["bar-084",37,500.1,529.6,"La Terraza Bar","Vice City",""],
["bar-085",37,494,530.5,"Rico Huxley Hotels Rooftop Bar","Vice City",""],
["bar-086",37,503.9,528.3,"El Jardin","Vice City",""],
["bar-087",37,496,530.3,"Rico Huxley Hotels Poolside Bar","Vice City",""],
["bar-088",37,479.9,543.7,"Vice Seven Condominiums Bar","Vice City",""],
["bar-089",37,484.2,536.8,"Neo Paloma Rooftop Bar","Vice City",""],
["bar-090",37,496.4,537.4,"Tides Bar","Vice City",""],
["bar-091",37,488.5,545.3,"Vesper Rooftop Bar","Vice City",""],
["bar-092",37,500.1,551.3,"Akio Hotel Poolside Bar","Vice City",""],
["bar-093",37,478.1,555.3,"Full Plate Brasserie Bar","Vice City",""],
["bar-094",37,478.7,553.3,"Grand Majestic Lobby Bar","Vice City",""],
["bar-095",37,486.2,556.6,"Tequesta East Bar","Vice City",""],
["bar-096",37,564.1,563.6,"Beach Club Cafe","vice",""],
["bar-097",37,534.2,568,"Vice Rowing Club Bar","Gloriana Key",""],
["bar-098",37,524.8,572.6,"Mojito Mae's","Gloriana Key",""],
["bar-099",37,530.6,578,"Tipsy Palms Beach Bar","Gloriana Key",""],
["bar-100",37,561.4,431,"Brandy Carmine Hotel Bar","Vice Beach",""],
["bar-101",37,577.2,469.1,"Crystal Beach Club Outdoor Bar","Vice Beach",""],
["bar-102",37,577.6,476,"The Atoll","Vice Beach",""],
["bar-103",37,568.4,527.2,"Fin & Farm Bar","Vice Beach",""],
["bar-104",37,506.5,514,"Bar","Vice City",""],
["bar-105",37,481.1,542.9,"Bar","Vice City",""],
["bar-107",37,419.4,367.1,"Ambrosia Raceway Park Bar","Ambrosia",""],
["bar-108",37,506.3,386.7,"Bar","Waning Sands",""],
["bar-109",37,412.9,388.3,"Bar","Ambrosia",""],
["bar-110",37,449,390,"The Thirsty Wolf","Ambrosia",""],
["bar-111",37,577.7,479.5,"Golden Sands Poolside Bar","Vice Beach",""],
["bar-112",37,407.5,345,"Paradise Wines Vineyard Bar","vice",""],
["bar-113",37,394.3,358.4,"Thrillbilly Mud Club Drinks Tent","keys",""],
["bar-114",37,391.6,356.5,"Thrillbilly Mud Club Bar","keys",""],
["bar-115",37,448.5,388.3,"Bar","Ambrosia",""],
["cafe-takeout-001",35,473.2,562.6,"Blend Coffee House","Vice City",""],
["cafe-takeout-002",35,474,568.7,"Los Bollos - Peacock Bay","Vice City",""],
["cafe-takeout-003",35,450.4,574.5,"Reggie's Family Soul Food","Vice City",""],
["cafe-takeout-004",35,384.7,590.7,"The Cherry Popper","Watson Bay",""],
["cafe-takeout-005",35,431.1,611.4,"Mariana's Caféteria","Hamlet",""],
["cafe-takeout-006",35,359.8,619.1,"Carla's Pantry","Watson Bay",""],
["cafe-takeout-007",35,432.6,619.8,"Valentín's Cuban Cuisine","Hamlet",""],
["cafe-takeout-008",35,348.4,622.4,"Cafe","Watson Bay",""],
["cafe-takeout-009",35,428.8,659.6,"Grassrivers Cafe & Deli","Key Lento",""],
["cafe-takeout-010",35,428.7,705.4,"Cafe","Key Lento",""],
["cafe-takeout-011",35,424.2,709.6,"Shrimp & Save","Key Lento",""],
["cafe-takeout-012",35,479.6,462.2,"Calypso's Crab House","Vice City",""],
["cafe-takeout-013",35,409.1,466.4,"The Chomp Stop","vice",""],
["cafe-takeout-014",35,382.8,480.6,"Kowaachobee Cafe & Bar","keys",""],
["cafe-takeout-015",35,496.7,490.4,"Galina Ballet Opera House Deli","Vice City",""],
["cafe-takeout-016",35,493.4,490.8,"Pizza Pete","Vice City",""],
["cafe-takeout-017",35,495.8,484,"Cafe","Vice City",""],
["cafe-takeout-018",35,469.1,487,"Bump & Grind Coffee","Vice City",""],
["cafe-takeout-019",35,474.3,490.4,"La Madre Cafeteria","Vice City",""],
["cafe-takeout-020",35,423.4,488.1,"Aletha's Panaderia Y Cafeteria","Vice City",""],
["cafe-takeout-021",35,424.9,489,"Cuban Food Counter","Vice City",""],
["cafe-takeout-022",35,391,489.9,"Adventure Golf Desk Deli","keys",""],
["cafe-takeout-023",35,296.8,506.3,"VIVI's Vegan Deli & Bakery","Capri",""],
["cafe-takeout-024",35,294.4,497.4,"Volcano Coffee Co. - Capri","Capri",""],
["cafe-takeout-025",35,299.6,500.2,"Mezzasega Espresso - Capri","Capri",""],
["cafe-takeout-026",35,297.5,509,"Cafe","Capri",""],
["cafe-takeout-027",35,299.2,505.8,"Brewtiful Coffee Co. - Capri","Capri",""],
["cafe-takeout-028",35,473.7,505.2,"Aleja's Cafe","Vice City",""],
["cafe-takeout-030",35,471.9,499.5,"Rosita's Cuban Cafe","Vice City",""],
["cafe-takeout-031",35,479.1,507.5,"Safia Restaurant","Vice City",""],
["cafe-takeout-032",35,477.8,507.3,"Cafe","Vice City",""],
["cafe-takeout-033",35,487.2,511.8,"Cafe","Vice City",""],
["cafe-takeout-034",35,494.1,505.7,"Cafe","Vice City",""],
["cafe-takeout-035",35,493.6,514.7,"Cafe","Vice City",""],
["cafe-takeout-036",35,486.8,519.5,"Down Time Café","Vice City",""],
["cafe-takeout-037",35,302.5,515.7,"Chang Thai & Sushi","Capri",""],
["cafe-takeout-038",35,496.6,518.5,"Volcano Coffee Co. - Downtown","Vice City",""],
["cafe-takeout-039",35,487.9,529.7,"Bimyou","Vice City",""],
["cafe-takeout-040",35,322.3,530.3,"Cafe","Capri",""],
["cafe-takeout-041",35,482.8,542.9,"Mamma Cita's Cafe - Tequesta","Vice City",""],
["cafe-takeout-042",35,483.6,545.6,"Tasty Temaki - Tequesta","Vice City",""],
["cafe-takeout-043",35,478.9,550.8,"Spin-Itch! - Tequesta","Vice City",""],
["cafe-takeout-044",35,475.8,549.3,"Los Bollos - Tequesta","Vice City",""],
["cafe-takeout-045",35,338.4,557.3,"Gator Shack","hamlet",""],
["cafe-takeout-046",35,502.9,440.1,"Robinsons Bakery","Vice City",""],
["cafe-takeout-047",35,501.8,439.7,"Sipster","Vice City",""],
["cafe-takeout-048",35,501.6,446.8,"Mezzasega Espresso - Decor District","Vice City",""],
["cafe-takeout-049",35,504.5,455.8,"Pith Heads","Vice City",""],
["cafe-takeout-050",35,501.7,458,"Fresco","Vice City",""],
["cafe-takeout-051",35,557.1,460.3,"Cafe","Vice Beach",""],
["cafe-takeout-052",35,560.7,472.4,"Lickety Split","Vice Beach",""],
["cafe-takeout-053",35,566.4,478.9,"Taco Jonudo","Vice Beach",""],
["cafe-takeout-054",35,556.6,472.6,"Homeslice - Ocean Beach","Vice Beach",""],
["cafe-takeout-055",35,559.1,469.9,"Urban Edge Food Counter","Vice Beach",""],
["cafe-takeout-056",35,569.3,469.8,"Milk King - Ocean Beach","Vice Beach",""],
["cafe-takeout-057",35,565.6,473.1,"Craw Mama!","Vice Beach",""],
["cafe-takeout-058",35,563.8,470.1,"Chido! - Ocean Beach","Vice Beach",""],
["cafe-takeout-059",35,482.8,471.1,"Aunt Zola's Soul Food","Vice City",""],
["cafe-takeout-060",35,473.1,475,"Chez Lovelie Restaurant","Vice City",""],
["cafe-takeout-061",35,498.9,484.9,"Alderney Joe's - Bayside","Vice City",""],
["cafe-takeout-062",35,566.6,494.9,"Promenade Bistro","Vice Beach",""],
["cafe-takeout-063",35,568.2,497.2,"Robusta Coffee House","Vice Beach",""],
["cafe-takeout-064",35,567.2,488.4,"Yuma Taco","Vice Beach",""],
["cafe-takeout-065",35,502.8,507.1,"Brewtiful Coffee Co. - Downtown","Vice City",""],
["cafe-takeout-066",35,501.7,504.7,"Torreri Bread - Downtown","Vice City",""],
["cafe-takeout-067",35,505.9,514.7,"Milk King - Downtown","Vice City",""],
["cafe-takeout-068",35,566.4,516.6,"Fate's Brew","Vice Beach",""],
["cafe-takeout-069",35,572.4,517.4,"Milk King - Ocean Beach","Vice Beach",""],
["cafe-takeout-070",35,548.8,561.9,"Cafe","Gloriana Key",""],
["cafe-takeout-071",35,426.5,374.9,"The Sweetie Pie Cafe","Ambrosia",""],
["cafe-takeout-072",35,412.1,378.4,"Lola's Cantina","Ambrosia",""],
["cafe-takeout-073",35,505.8,387.1,"Tasty Temaki - Waning Sands","Waning Sands",""],
["cafe-takeout-074",35,501.3,397.5,"Cafe","Waning Sands",""],
["cafe-takeout-075",35,470.9,421.5,"Health, Self & Happiness","vice",""],
["cafe-takeout-076",35,494.9,488.6,"Cafe","Vice City",""],
["cafe-takeout-077",35,471.5,487,"Cafe","Vice City",""],
["cafe-takeout-078",35,314.3,408.9,"Asian Fusion","Port Gellhorn",""],
["cafe-takeout-079",35,395,422.5,"Cafe","keys",""],
["cafe-takeout-080",35,383.7,424.3,"Black Bear Cafe","keys",""],
["convenience-store-012",6,458.8,567.4,"RON Stop'N'Snack - Southside","Vice City",""],
["convenience-store-013",6,472.5,567.2,"Wells Rosa","Vice City",""],
["convenience-store-014",6,384,586.1,"Xero Food Mart - Grassrivers","Watson Bay",""],
["convenience-store-015",6,409.7,604.4,"Leonida Truck Stop","Hamlet",""],
["convenience-store-016",6,431.4,607.3,"LTD Food Mart - Hamlet","Hamlet",""],
["convenience-store-017",6,351.4,611.5,"Jim's Mini Mart","Watson Bay",""],
["convenience-store-018",6,442.4,611.5,"247 - Hamlet","Hamlet",""],
["convenience-store-019",6,431.4,614.9,"Ramon's Groceries","Hamlet",""],
["convenience-store-020",6,424.1,619,"Globe Oil Food Center - Hamlet","Hamlet",""],
["convenience-store-021",6,358,619,"Poppers Convenience Store","Watson Bay",""],
["convenience-store-022",6,360.7,617.7,"Randy's Big Gas Mart","Watson Bay",""],
["convenience-store-023",6,312.5,712.3,"Xero Food Mart - Southwind","hamlet",""],
["convenience-store-024",6,498.8,461,"247 - Bayside","Vice City",""],
["convenience-store-025",6,447.5,476.2,"RON Stop'N'Snack - Balsero","Vice City",""],
["convenience-store-026",6,346,477.6,"Xero Food Mart - South Kelly County","kelly",""],
["convenience-store-027",6,426,483.2,"RON Stop'N'Snack - Balsero","Vice City",""],
["convenience-store-028",6,398.7,489,"Xero Food Mart - Buckskin Swamp 1","grassrivers",""],
["convenience-store-029",6,297.9,495,"LTD Food Mart - Capri","Capri",""],
["convenience-store-030",6,454.8,500.2,"Delgado & Sons","Vice City",""],
["convenience-store-031",6,371.9,504.8,"247 - West Vice-Dale County","keys",""],
["convenience-store-032",6,483.9,508.8,"247 - Downtown","Vice City",""],
["convenience-store-033",6,479.2,505.4,"RON Stop'N'Snack - Little Cuba","Vice City",""],
["convenience-store-034",6,450.3,506.5,"RON Stop'N'Snack - Salton","Vice City",""],
["convenience-store-035",6,463.2,514.7,"Xero Food Mart - Salton","Vice City",""],
["convenience-store-036",6,307.8,517.9,"Xero Food Mart - Capri","Capri",""],
["convenience-store-037",6,487.3,520.4,"Quick Picks Mini Mart","Vice City",""],
["convenience-store-039",6,317.2,536.4,"Xero Food Mart - Grassrivers","Capri",""],
["convenience-store-040",6,477.6,539.8,"Xero Food Mart - Tequesta","Vice City",""],
["convenience-store-041",6,492.6,452.1,"Xero Food Mart - La Perle","Vice City",""],
["convenience-store-042",6,563.7,457.8,"RON Stop'N'Snack - Washington Beach","Vice Beach",""],
["convenience-store-043",6,572.9,471,"A&L Surf Mart","Vice Beach",""],
["convenience-store-044",6,484.6,484.1,"Hugo's Quick-Mart","Vice City",""],
["convenience-store-045",6,487.7,481,"XYZ Market","Vice City",""],
["convenience-store-046",6,471.8,480.7,"Xero Food Mart - Rockridge","Vice City",""],
["convenience-store-047",6,472,486.7,"Rico's Convenience Store","Vice City",""],
["convenience-store-048",6,478,489.1,"Emilio's Auto Center Food Store","Vice City",""],
["convenience-store-049",6,488.2,491.4,"Globe Oil Food Center - Crosstown","Vice City",""],
["convenience-store-050",6,568.8,502.2,"247 - Ocean Beach","Vice Beach",""],
["convenience-store-051",6,562.7,508.2,"LTD Food Mart - Ocean Beach","Vice Beach",""],
["convenience-store-052",6,568.3,510.6,"¡Superprecios! Market","Vice Beach",""],
["convenience-store-053",6,517.3,385.9,"Xero Food Mart - Waning Sands","Waning Sands",""],
["convenience-store-054",6,487.4,420.2,"Alpha Convenience Store - Belville","vice",""],
["convenience-store-055",6,541.6,421.1,"247 - Washington Beach","Vice Beach",""],
["convenience-store-056",6,456,427.5,"247 - Belville","vice",""],
["convenience-store-057",6,467.7,433.3,"Xero Food Mart - Belville","vice",""],
["convenience-store-058",6,467.6,313.1,"247 - Millport","gellhorn",""],
["convenience-store-059",6,472.3,313.5,"Xero Food Mart - Millport","gellhorn",""],
["convenience-store-060",6,424.7,375.3,"Cane Grocery","Ambrosia",""],
["convenience-store-061",6,429,382.1,"Xero Food Mart - Ambrosia","Ambrosia",""],
["convenience-store-062",6,406.7,424,"247 - Emerald Springs","vice",""],
["convenience-store-063",6,387,333.3,"Bunch Farms Country Store","keys",""],
["convenience-store-064",6,347,400.1,"Alpha Convenience Store - Gellhorn","Port Gellhorn",""],
["convenience-store-065",6,307.6,399.3,"Sarena's Bargain Store","Port Gellhorn",""],
["convenience-store-066",6,313.3,401.6,"247 - Port Gellhorn","Port Gellhorn",""],
["convenience-store-067",6,314.3,408.8,"Dale's Shopwell","Port Gellhorn",""],
["convenience-store-068",6,394.7,419.9,"Tucker's Citrus Farms","keys",""],
["convenience-store-069",6,314.1,426.1,"Eager Beaver Express","Port Gellhorn",""],
["convenience-store-070",6,413.4,294,"Redshaw's General Store","vice",""],
["convenience-store-071",6,332.1,305.1,"Huck's Pump N Go","hamlet",""],
["gas-station-018",11,410.4,604.4,"Xero Gas - Hamlet","Hamlet",""],
["gas-station-019",11,431.4,607,"LTD Gas - Hamlet","Hamlet",""],
["gas-station-020",11,361.2,618.1,"Globe Oil Gas - Watson Bay","Watson Bay",""],
["gas-station-021",11,424.4,619.1,"Globe Oil Gas - Hamlet","Hamlet",""],
["gas-station-022",11,438.7,620.9,"Arrow Gas - Hamlet","Hamlet",""],
["gas-station-023",11,449.1,679.2,"247 Gas - Key Lento","Key Lento",""],
["gas-station-024",11,312.1,712.2,"Xero Gas - Southwind","hamlet",""],
["gas-station-025",11,345.7,477.1,"Xero Gas - South Kelly County","kelly",""],
["gas-station-027",11,398.5,488.6,"Xero Gas - Buckskin Swamp 1","grassrivers",""],
["gas-station-028",11,297.6,495,"LTD Gas - Capri","Capri",""],
["gas-station-029",11,371.9,504.5,"247 Gas - West Vice-Dale County","keys",""],
["gas-station-030",11,449.7,506.5,"RON Gas - Salton","Vice City",""],
["gas-station-031",11,463.4,513.9,"Xero Gas - Salton","Vice City",""],
["gas-station-032",11,462.3,532.9,"Arrow Gas - VCIA","Vice City",""],
["gas-station-033",11,511.5,442.6,"Arrow Gas - Decor District","Vice City",""],
["gas-station-034",11,492,452.2,"Xero Gas - La Perle","Vice City",""],
["gas-station-035",11,563.8,457.5,"RON Gas - Washington Beach","Vice Beach",""],
["gas-station-036",11,481.4,462.1,"Arrow Gas - La Perle","Vice City",""],
["gas-station-037",11,447.8,476.6,"RON Gas - Balsero","Vice City",""],
["gas-station-038",11,484.6,484.4,"Vargo's Gas","Vice City",""],
["gas-station-039",11,478.1,489.5,"Emilio's Auto Center Gas","Vice City",""],
["gas-station-040",11,488.6,491.1,"Globe Oil Gas - Crosstown","Vice City",""],
["gas-station-041",11,479.2,505.7,"Ron Gas - Little Cuba","Vice City",""],
["gas-station-042",11,563.1,507.9,"LTD Gas - Ocean Beach","Vice Beach",""],
["gas-station-043",11,478.4,540.1,"Xero Gas - Tequesta","Vice City",""],
["gas-station-045",11,487.9,420.5,"Alpha Gas - Belville","vice",""],
["gas-station-046",11,541.5,421.4,"Xero Gas - Washington Beach","Vice Beach",""],
["gas-station-047",11,455.1,427.4,"247 Gas - Belville","Ambrosia",""],
["gas-station-048",11,467.6,434,"Xero Gas - Belville","vice",""],
["gas-station-049",11,426.3,483.3,"RON Gas - Balsero","Vice City",""],
["gas-station-050",11,424.1,371.8,"Jackson's Tire Co.","Ambrosia",""],
["gas-station-051",11,410,379.2,"Vortex & Percy's General Store","Ambrosia",""],
["gas-station-052",11,307.4,414.4,"Oyster Point Gas Stop","Port Gellhorn",""],
["gas-station-053",11,407.1,424.5,"247 Gas - Emerald Springs","vice",""],
["gas-station-054",11,314.1,425.3,"Eager Beaver Gas","Port Gellhorn",""],
["gas-station-055",11,471.7,313.2,"Xero Gas - Millport","gellhorn",""],
["gas-station-056",11,468.3,313.6,"247 Gas - Millport","gellhorn",""],
["gas-station-057",11,408.7,261.9,"Buck Creek Country Store","vice",""],
["gas-station-058",11,413.8,293.8,"Redshaw's Gasoline","vice",""],
["gas-station-059",11,331.8,305.1,"Globe Oil Gas - Grayson","hamlet",""],
["street-food-001",36,462,572.9,"Chihuahua Hotdogs - Southside","Vice City",""],
["street-food-002",36,401,605.5,"Chihuahua Hotdogs - Grassrivers","Hamlet",""],
["street-food-003",36,400.8,608.4,"Street Food Vendor","Hamlet",""],
["street-food-004",36,400,603,"Marshland Burger Shack","Hamlet",""],
["street-food-005",36,349.3,616.2,"Street Food Vendor","Watson Bay",""],
["street-food-006",36,420.2,613.8,"LaDonna's Soul Food","Hamlet",""],
["street-food-007",36,360.5,619.8,"Street Food Vendor","Watson Bay",""],
["street-food-008",36,430.2,658.7,"Kiosk","Key Lento",""],
["street-food-009",36,444.1,691.8,"Chihuahua Hotdogs - Key Lento","Key Lento",""],
["street-food-010",36,423.6,489.9,"Chihuahua Hotdogs - Balsero","Vice City",""],
["street-food-011",36,422.8,497.3,"Street Food Vendor","Vice City",""],
["street-food-012",36,422.1,488.4,"Elena's Fruit Market","Vice City",""],
["street-food-013",36,424.6,490.3,"Flea Market BBQ Stand","Vice City",""],
["street-food-014",36,423.1,490.1,"J'American Roots","Vice City",""],
["street-food-015",36,425.6,490.5,"Tisha-Wocka Soul Food","Vice City",""],
["street-food-016",36,307.7,500.9,"Street Food Vendor","Capri",""],
["street-food-017",36,311.3,503.1,"Street Food Vendor","Capri",""],
["street-food-018",36,298.7,507.7,"Street Food Vendor","Capri",""],
["street-food-019",36,295.8,506,"Street Food Vendor","Capri",""],
["street-food-020",36,293.1,506,"Street Food Vendor","Capri",""],
["street-food-021",36,298.3,505,"Street Food Vendor","Capri",""],
["street-food-022",36,297,510.3,"Street Food Vendor","Capri",""],
["street-food-023",36,305.6,505.8,"Street Food Vendor","Capri",""],
["street-food-024",36,450.2,509.9,"Street Food Vendor","Vice City",""],
["street-food-025",36,479.2,509.1,"Street Food Vendor","Vice City",""],
["street-food-026",36,371.9,508.6,"Watering Hole Coffee","keys",""],
["street-food-027",36,326.8,514.9,"Street Food Vendor","Capri",""],
["street-food-028",36,464.7,518,"Volcano Coffee Co. - Salton","Vice City",""],
["street-food-029",36,378.2,522.6,"The Best Burgers","Vice City",""],
["street-food-030",36,322.3,529.2,"Street Food Vendor","Capri",""],
["street-food-031",36,321.9,531.4,"Street Food Vendor","Capri",""],
["street-food-032",36,464.5,533.7,"Street Food Vendor","Vice City",""],
["street-food-033",36,336.8,559.6,"Street Food Vendor","hamlet",""],
["street-food-034",36,467.4,558,"Chihuahua Hotdogs - Salton","Vice City",""],
["street-food-035",36,471.1,565.4,"Street Food Vendor","Vice City",""],
["street-food-036",36,459.4,567.9,"Lucky Longhorn","Vice City",""],
["street-food-037",36,502.7,444.7,"Wine Stall","Vice City",""],
["street-food-038",36,502.2,444.8,"Juice Stall","Vice City",""],
["street-food-039",36,501.8,448.5,"Street Food Vendor","Vice City",""],
["street-food-040",36,578.7,457,"Street Food Vendor","Vice Beach",""],
["street-food-041",36,579.1,452.5,"La Sombrilla - Washington Beach","Vice Beach",""],
["street-food-042",36,579.1,454.6,"Basic Beach - Washington Beach","Vice Beach",""],
["street-food-043",36,502.4,458.8,"Street Food Vendor","Vice City",""],
["street-food-044",36,504.4,454.9,"Crust Fund - Stockyard","Vice City",""],
["street-food-045",36,482.6,466.3,"Street Food Vendor","Vice City",""],
["street-food-046",36,579.9,488.3,"Juice Hut - Ocean Beach","Vice Beach",""],
["street-food-047",36,580.7,482.6,"Street Food Vendor","Vice Beach",""],
["street-food-048",36,580.8,484.9,"Basic Beach - Ocean Beach","Vice Beach",""],
["street-food-049",36,579.4,493.7,"Refreshments Stand","Vice Beach",""],
["street-food-050",36,581.1,481,"Juice Hut - Ocean Beach","Vice Beach",""],
["street-food-051",36,578.3,505,"Street Food Vendor","Vice Beach",""],
["street-food-052",36,579.3,497.1,"Ice City Creamery","Vice Beach",""],
["street-food-053",36,578.7,502.2,"La Sombrilla - Ocean Beach","Vice Beach",""],
["street-food-054",36,579,499.2,"Basic Beach - Ocean Beach","Vice Beach",""],
["street-food-055",36,520.5,496.2,"Chihuahua Hotdogs - Waxman Island","Vice City",""],
["street-food-056",36,520.3,499.3,"Street Food Vendor","Vice City",""],
["street-food-057",36,505.2,500.8,"Street Food Vendor","Vice City",""],
["street-food-058",36,502.6,506.8,"Slushsquatch","Vice City",""],
["street-food-059",36,501,516.9,"Chihuahua Hotdogs - Downtown","Vice City",""],
["street-food-060",36,506.3,516.4,"Street Food Vendor","Vice City",""],
["street-food-061",36,502.6,511.5,"Brodies Snack Bar - Downtown","Vice City",""],
["street-food-062",36,502.5,508.8,"Cup & Squeeze","Vice City",""],
["street-food-063",36,500,501.9,"Crust Fund - Downtown","Vice City",""],
["street-food-064",36,501.5,511.1,"Claws N' All","Vice City",""],
["street-food-065",36,561.7,505.7,"Street Food Vendor","Vice Beach",""],
["street-food-066",36,511.4,509.7,"Blazed Burgers","Vice City",""],
["street-food-067",36,510.8,512.7,"Street Food Vendor","Vice City",""],
["street-food-068",36,579.1,513.2,"Juice Hut - Ocean Beach","Vice Beach",""],
["street-food-069",36,579.3,518,"Street Food Vendor","Vice Beach",""],
["street-food-070",36,579.4,515.1,"Tamarro - Ocean Beach","Vice Beach",""],
["street-food-071",36,500.7,519.8,"Street Food Vendor","Vice City",""],
["street-food-072",36,494.1,519.4,"Señorite Co.","Vice City",""],
["street-food-073",36,514.1,565,"Slushsquatch","vice",""],
["street-food-074",36,513.9,568.1,"Street Food Vendor","Gloriana Key",""],
["street-food-075",36,371.1,627.6,"Street Food Vendor","Watson Bay",""],
["street-food-076",36,370.4,413.3,"Home Grown Produce","keys",""],
["street-food-077",36,407.9,423.8,"Street Food Vendor","vice",""],
["street-food-078",36,383.7,432.8,"Orange Juice Stall","keys",""],
["street-food-079",36,383.3,435.6,"Street Food Vendor","keys",""],
["street-food-080",36,380.6,431.5,"Street Food Vendor","keys",""],
["street-food-081",36,566.2,435.9,"Street Food Vendor","Vice Beach",""],
["street-food-082",36,566.3,433.1,"Tamarro - Washington Beach","Vice Beach",""],
["street-food-083",36,580.1,470.7,"Street Food Vendor","Vice Beach",""],
["street-food-084",36,503.4,477.5,"Déjà Brew Coffee","Vice City",""],
["street-food-085",36,493,504.3,"Street Food Vendor","Vice City",""],
["street-food-086",36,504.1,504.6,"Street Food Vendor","Vice City",""],
["street-food-087",36,497.2,505.1,"Street Food Vendor","Vice City",""],
["street-food-088",36,495.2,503,"Street Food Vendor","Vice City",""],
["street-food-089",36,494.5,506.8,"Street Food Vendor","Vice City",""],
["street-food-090",36,579.6,523.3,"Ice City Creamery","Vice Beach",""],
["street-food-091",36,471.4,314.7,"Street Food Vendor","vice",""],
["street-food-092",36,410.3,378.5,"Street Food Vendor","Ambrosia",""],
["street-food-093",36,425.2,385.8,"Street Food Vendor","Ambrosia",""],
["street-food-094",36,508.7,390,"Street Food Vendor","Waning Sands",""],
["street-food-095",36,500.9,389.5,"Street Food Vendor","Waning Sands",""],
["street-food-096",36,505.4,389.2,"Street Food Vendor","Waning Sands",""],
["street-food-097",36,439.2,396.2,"Street Food Vendor","Ambrosia",""],
["street-food-098",36,561.1,426.1,"Refreshments Stand","Vice Beach",""],
["street-food-099",36,580.3,467.8,"Ice City Creamery","Vice Beach",""],
["street-food-100",36,330.1,347,"Produce Stall","Port Gellhorn",""],
["street-food-101",36,384.2,364.8,"Thrillbilly Mud Club BBQ Tent","keys",""],
["street-food-102",36,333.7,379.3,"Dicken Buns","Port Gellhorn",""],
["street-food-103",36,332.5,379.2,"Wine Stand","Port Gellhorn",""],
["street-food-104",36,306.6,394.5,"Grill Seekers Bar & Grill","Port Gellhorn",""],
["street-food-105",36,314.1,402.9,"Po' Co Po'Boys","Port Gellhorn",""],
["street-food-106",36,381,429.1,"Chihuahua Hotdogs - Emerald Springs","keys",""],
["street-food-107",36,281,443.2,"Cody's Famous Fresh Road Grill - Gellhorn","gellhorn",""],
["street-food-108",36,360.9,452.6,"Boiled Peanuts Stand","keys",""],
["street-food-109",36,350.3,299.1,"Street Food Vendor","keys",""],
["street-food-110",36,358.9,306.9,"Street Food Vendor","keys",""],
["street-food-111",36,362.5,375.9,"Street Food Vendor","keys",""],
["landmark-041",66,395.3,731.3,"Seven Mile Bridge","Key Lento",""],
["race-001",46,409.2,311,"Mount Kalaga - Cycling Trial","kalaga",""],
["pool-001",41,434.4,688.9,"Tiki Touchdown","Key Lento",""],
["fire-station-003",2,473.2,560.9,"Vice Dade Fire Rescue Station","Vice City",""],
["golf-002",42,509.5,512.1,"King Gator Adventure Golf","Vice City",""],
["hidden-package-017",30,327.6,705.2,"Scuba Gear","hamlet",""],
["police-station-006",1,425.1,708,"Key Lento Police Station","Key Lento",""],
["meteorite-001",54,422.9,731.8,"Meteorite Fragment","Key Lento",""],
["meteorite-002",54,421,736.7,"Meteorite Fragment","Key Lento",""],
["meteorite-003",54,422.2,733.4,"Meteorite Fragment","Key Lento",""],
["meteorite-004",54,433.2,719.2,"Meteorite Fragment","Key Lento",""],
["meteorite-005",54,455.7,694.7,"Meteorite Fragment","Key Lento",""],
["arcade-001",40,453.4,262.3,"Bang For Your Buck","vice",""],
["arcade-002",40,351.2,296.5,"Bang For Your Buck","keys",""],
["arcade-003",40,477.6,309.1,"Bang For Your Buck","vice",""],
["arcade-004",40,424.9,371,"Street Trash 3: Dezombifier","Ambrosia",""],
["arcade-005",40,448.8,390.2,"Bang For Your Buck","Ambrosia",""],
["arcade-007",40,313,390.8,"Bang For Your Buck","Port Gellhorn",""],
["arcade-009",40,313.4,425.5,"Bang For Your Buck","Port Gellhorn",""],
["arcade-010",40,569.9,453.3,"Street Trash 3: Dezombifier","Vice Beach",""],
["arcade-011",40,500.2,455.3,"Street Trash 3: Dezombifier","Vice City",""],
["arcade-012",40,499.9,463,"Bang For Your Buck","Vice City",""],
["arcade-013",40,345.8,478.1,"Bang For Your Buck","keys",""],
["arcade-014",40,477.7,489.1,"Street Trash 3: Dezombifier","Vice City",""],
["arcade-015",40,426,490,"Street Trash 3: Dezombifier","Vice City",""],
["arcade-016",40,520.9,495.6,"Street Trash 3: Dezombifier","Vice City",""],
["arcade-017",40,562,502.6,"Street Trash 3: Dezombifier","Vice Beach",""],
["arcade-019",40,503.3,513.4,"Bang For Your Buck","Vice City",""],
["arcade-021",40,490.8,515.2,"Bang For Your Buck","Vice City",""],
["arcade-023",40,527.9,527.5,"Street Trash 3: Dezombifier","vice",""],
["arcade-024",40,458,587.9,"Bang For Your Buck","Vice City",""],
["arcade-026",40,387.8,607.5,"Bang For Your Buck","keys",""],
["arcade-027",40,431.4,614.9,"Street Trash 3: Dezombifier","Hamlet",""],
["arcade-028",40,348.9,619.9,"Street Trash 3: Dezombifier","Watson Bay",""],
["arcade-029",40,431.3,632.5,"Bang For Your Buck","Hamlet",""],
["arcade-030",40,441.8,676.7,"Bang For Your Buck","Key Lento",""],
["arcade-031",40,311.2,710.4,"Street Trash 3: Dezombifier","hamlet",""],
["atm-001",3,325.6,369.9,"ATM","Port Gellhorn",""],
["atm-002",3,311.8,389.6,"ATM","Port Gellhorn",""],
["atm-003",3,312.6,391,"ATM","Port Gellhorn",""],
["atm-004",3,313,399.7,"ATM","Port Gellhorn",""],
["atm-005",3,346.8,399.9,"ATM","Port Gellhorn",""],
["atm-007",3,313,401.6,"ATM","Port Gellhorn",""],
["atm-008",3,314.3,408.6,"ATM","Port Gellhorn",""],
["atm-010",3,506.5,415.6,"ATM","Waning Sands",""],
["atm-011",3,508.1,416,"ATM","Waning Sands",""],
["atm-013",3,504.6,416.6,"ATM","Waning Sands",""],
["atm-015",3,509.7,416.8,"ATM","Waning Sands",""],
["atm-017",3,394.6,419.8,"ATM","keys",""],
["atm-018",3,487.4,420.1,"ATM","vice",""],
["atm-019",3,541.4,421.1,"ATM","Vice Beach",""],
["atm-020",3,313.7,426.4,"ATM","Port Gellhorn",""],
["atm-021",3,563.5,431.5,"ATM","Vice Beach",""],
["atm-022",3,564,436.8,"ATM","Vice Beach",""],
["atm-023",3,505.5,444.2,"ATM","Vice City",""],
["atm-024",3,387.1,445.6,"ATM","keys",""],
["atm-025",3,544.8,446.5,"ATM","Vice Beach",""],
["atm-026",3,547.3,451,"ATM","Vice Beach",""],
["atm-027",3,510.1,451.4,"ATM","Vice City",""],
["atm-029",3,492.9,452.2,"ATM","Vice City",""],
["atm-030",3,559.2,454.7,"ATM","Vice Beach",""],
["atm-031",3,563.6,458,"ATM","Vice Beach",""],
["atm-032",3,492.6,460.8,"ATM","Vice City",""],
["atm-033",3,498.7,461.2,"ATM","Vice City",""],
["atm-034",3,500.9,461.8,"ATM","Vice City",""],
["atm-035",3,480.5,463.9,"ATM","Vice City",""],
["atm-036",3,567.8,468.8,"ATM","Vice Beach",""],
["atm-037",3,482.6,471.1,"ATM","Vice City",""],
["atm-038",3,567.1,471.5,"ATM","Vice Beach",""],
["atm-039",3,499.2,472.5,"ATM","Vice City",""],
["atm-040",3,478.5,472.5,"ATM","Vice City",""],
["atm-042",3,490.9,473.5,"ATM","Vice City",""],
["atm-044",3,478,474.4,"ATM","Vice City",""],
["atm-045",3,490.5,474.6,"ATM","Vice City",""],
["atm-047",3,473.1,474.9,"ATM","Vice City",""],
["atm-048",3,490.2,475.9,"ATM","Vice City",""],
["atm-049",3,498.1,476,"ATM","Vice City",""],
["atm-050",3,567.4,476,"ATM","Vice Beach",""],
["atm-051",3,447.7,476,"ATM","Vice City",""],
["atm-053",3,346,477.8,"ATM","keys",""],
["atm-055",3,566.3,480.3,"ATM","Vice Beach",""],
["atm-056",3,476.2,480.5,"ATM","Vice City",""],
["atm-057",3,487.8,481,"ATM","Vice City",""],
["atm-058",3,471.7,481.1,"ATM","Vice City",""],
["atm-059",3,574.9,481.4,"ATM","Vice Beach",""],
["atm-060",3,425.9,483.1,"ATM","Vice City",""],
["atm-061",3,484.5,484.2,"ATM","Vice City",""],
["atm-062",3,469.9,486.9,"ATM","Vice City",""],
["atm-063",3,471.9,486.9,"ATM","Vice City",""],
["atm-064",3,424.7,488.6,"ATM","Vice City",""],
["atm-065",3,398.6,489,"ATM","keys",""],
["atm-066",3,477.9,489.1,"ATM","Vice City",""],
["atm-067",3,426.1,489.9,"ATM","Vice City",""],
["atm-068",3,496.5,490.1,"ATM","Vice City",""],
["atm-069",3,570.1,490.7,"ATM","Vice Beach",""],
["atm-070",3,488.3,491.3,"ATM","Vice City",""],
["atm-071",3,295.9,492.1,"ATM","Capri",""],
["atm-072",3,557.3,495.1,"ATM","Vice Beach",""],
["atm-073",3,567.2,496.8,"ATM","Vice Beach",""],
["atm-074",3,487.6,496.9,"ATM","Vice City",""],
["atm-075",3,490.7,496.9,"ATM","Vice City",""],
["atm-081",3,471.5,498,"ATM","Vice City",""],
["atm-082",3,458.4,499,"ATM","Vice City",""],
["atm-083",3,470.9,499.5,"ATM","Vice City",""],
["atm-084",3,564.8,499.7,"ATM","Vice Beach",""],
["atm-085",3,523.8,500.3,"ATM","Vice City",""],
["atm-086",3,454.9,500.5,"ATM","Vice City",""],
["atm-087",3,555.7,500.8,"ATM","Vice Beach",""],
["atm-088",3,570.2,500.9,"ATM","Vice Beach",""],
["atm-089",3,563.5,502,"ATM","Vice Beach",""],
["atm-090",3,568.7,502.1,"ATM","Vice Beach",""],
["atm-091",3,522.9,503.6,"ATM","Vice City",""],
["atm-092",3,502.4,503.8,"ATM","Vice City",""],
["atm-093",3,562.7,504.7,"ATM","Vice Beach",""],
["atm-094",3,569.3,504.7,"ATM","Vice Beach",""],
["atm-095",3,502.5,504.9,"ATM","Vice City",""],
["atm-096",3,555.1,505,"ATM","Vice Beach",""],
["atm-097",3,479.4,505.2,"ATM","Vice City",""],
["atm-099",3,450.3,506.4,"ATM","Vice City",""],
["atm-100",3,502.1,507.2,"ATM","Vice City",""],
["atm-101",3,562.5,508.2,"ATM","Vice Beach",""],
["atm-102",3,484.7,508.8,"ATM","Vice City",""],
["atm-105",3,485.8,509.6,"ATM","Vice City",""],
["atm-107",3,565,510.1,"ATM","Vice Beach",""],
["atm-108",3,568.5,510.7,"ATM","Vice Beach",""],
["atm-109",3,563.7,510.8,"ATM","Vice Beach",""],
["atm-110",3,505.8,514.1,"ATM","Vice City",""],
["atm-111",3,463,514.8,"ATM","Vice City",""],
["atm-112",3,462.1,516.6,"ATM","Vice City",""],
["atm-113",3,489.3,517.4,"ATM","Vice City",""],
["atm-114",3,464.8,517.6,"ATM","Vice City",""],
["atm-115",3,488.3,519.4,"ATM","Vice City",""],
["atm-116",3,461.9,520.4,"ATM","Vice City",""],
["atm-117",3,487.3,520.7,"ATM","Vice City",""],
["atm-118",3,495.2,520.9,"ATM","Vice City",""],
["atm-119",3,493.8,521,"ATM","Vice City",""],
["atm-123",3,522.8,523.6,"ATM","Vice City",""],
["atm-124",3,471.6,524.6,"ATM","Vice City",""],
["atm-125",3,486.7,525.5,"ATM","Vice City",""],
["atm-127",3,496.3,526.6,"ATM","Vice City",""],
["atm-128",3,458.2,527.4,"ATM","Vice City",""],
["atm-129",3,523.4,527.5,"ATM","vice",""],
["atm-130",3,492.1,529.4,"ATM","Vice City",""],
["atm-131",3,452.9,530.7,"ATM","Vice City",""],
["atm-132",3,440.6,533,"ATM","Vice City",""],
["atm-133",3,439.3,534,"ATM","Vice City",""],
["atm-137",3,443.1,535.7,"ATM","Vice City",""],
["atm-139",3,441.2,536.1,"ATM","Vice City",""],
["atm-140",3,435.3,536.3,"ATM","vice",""],
["atm-145",3,497.5,537.1,"ATM","Vice City",""],
["atm-146",3,479,537.3,"ATM","Vice City",""],
["atm-147",3,491.7,537.7,"ATM","Vice City",""],
["atm-148",3,439.6,537.9,"ATM","vice",""],
["atm-150",3,497.7,538.7,"ATM","Vice City",""],
["atm-151",3,440.6,539.3,"ATM","vice",""],
["atm-152",3,477.5,539.7,"ATM","Vice City",""],
["atm-153",3,480.2,540,"ATM","Vice City",""],
["atm-154",3,486.3,542.2,"ATM","Vice City",""],
["atm-155",3,482.8,546.5,"ATM","Vice City",""],
["atm-156",3,477.9,549.8,"ATM","Vice City",""],
["atm-157",3,486.1,550.8,"ATM","Vice City",""],
["atm-158",3,565.8,551,"ATM","vice",""],
["atm-159",3,476.9,551,"ATM","Vice City",""],
["atm-160",3,485.3,551.7,"ATM","Vice City",""],
["atm-161",3,486.9,552.2,"ATM","Vice City",""],
["atm-162",3,484,553.6,"ATM","Vice City",""],
["atm-163",3,481.3,554.6,"ATM","Vice City",""],
["atm-164",3,480.2,557.7,"ATM","Vice City",""],
["atm-165",3,513.6,563,"ATM","Vice City",""],
["atm-166",3,510.9,564.6,"ATM","Vice City",""],
["atm-167",3,472.5,564.9,"ATM","Vice City",""],
["atm-170",3,458.6,567.6,"ATM","Vice City",""],
["atm-171",3,470.8,568.5,"ATM","Vice City",""],
["atm-172",3,376.1,571.8,"ATM","keys",""],
["atm-173",3,460.5,576.1,"ATM","Vice City",""],
["atm-174",3,473.2,578.7,"ATM","Vice City",""],
["atm-175",3,449.9,579.6,"ATM","Vice City",""],
["atm-176",3,460,580.3,"ATM","Vice City",""],
["atm-177",3,462.6,583.3,"ATM","Vice City",""],
["atm-178",3,384,586,"ATM","Watson Bay",""],
["atm-179",3,409.7,604.1,"ATM","Hamlet",""],
["atm-180",3,431.1,607.4,"ATM","Hamlet",""],
["atm-181",3,385.5,609.9,"ATM","Watson Bay",""],
["atm-182",3,442.4,611.8,"ATM","Hamlet",""],
["atm-183",3,442.4,614.1,"ATM","Hamlet",""],
["atm-184",3,431.3,615,"ATM","Hamlet",""],
["atm-185",3,426.2,617,"ATM","Hamlet",""],
["atm-186",3,432.4,626,"ATM","Hamlet",""],
["atm-187",3,429.9,657.3,"ATM","Key Lento",""],
["atm-188",3,441.6,676.5,"ATM","Key Lento",""],
["atm-189",3,449.5,679.3,"ATM","Key Lento",""],
["atm-190",3,445.7,683.1,"ATM","Key Lento",""],
["atm-191",3,424.6,708.9,"ATM","Key Lento",""],
["atm-192",3,312.5,712.1,"ATM","hamlet",""],
["atm-193",3,313,713.9,"ATM","hamlet",""],
["bar-116",37,453.3,262,"The Steel Drop","vice",""],
["bar-117",37,435.4,380.1,"Anakala Sam's","Ambrosia",""],
["bar-118",37,576.1,448.8,"La Cabine","Vice Beach",""],
["bar-119",37,573.1,448.9,"La Villette Poolside Bar","Vice Beach",""],
["bar-120",37,573.7,453.8,"High Tide Hotel Restaurant","Vice Beach",""],
["bar-121",37,570.9,484.1,"Hamilton Hotel Rooftop Bar","Vice Beach",""],
["bar-122",37,572.7,486,"Calique Rooftop Pool Bar","Vice Beach",""],
["bar-123",37,574.1,486.7,"Cirque de Cuisine","Vice Beach",""],
["bar-124",37,490.9,497.1,"Pink Deck Bar","Vice City",""],
["bar-125",37,484,509.2,"Poppin' Caps","Vice City",""],
["bar-126",37,575.3,511.2,"The Sumerian Poolside Bar","Vice Beach",""],
["bar-127",37,575.4,514.3,"Romeo Cole Cocktail Hut","Vice Beach",""],
["bar-128",37,575.2,514.6,"Romeo Cole Restaurant Bar","Vice Beach",""],
["bar-129",37,572.8,520.4,"Janus Bar","Vice Beach",""],
["bar-130",37,576.7,520.7,"Barra Rosa Pool Bar","Vice Beach",""],
["bar-131",37,573.9,521.6,"Acai Dreams Rooftop Pool Bar","Vice Beach",""],
["bar-132",37,574.4,522.2,"Acai Dreams VIP Bar","Vice Beach",""],
["bar-134",37,506.4,550,"Monezza Heights Deck Bar","Vice City",""],
["bar-135",37,476,574.3,"Peacock Bay North Rooftop Bar","Vice City",""],
["bar-136",37,441.2,676.8,"The Rusty Anchor Outdoor Bar","Key Lento",""],
["basketball-001",45,473.2,273.8,"Hoop 98 - Lummox County","lummox",""],
["basketball-002",45,475.2,289,"Hoop 99 - Lummox County","lummox",""],
["basketball-003",45,394.9,290.9,"Hoop 97 - Lummox County","lummox",""],
["basketball-004",45,385.1,296.1,"Hoop 96 - Lummox County","lummox",""],
["basketball-005",45,482,317.1,"Hoop 100 - Lummox County","lummox",""],
["basketball-006",45,376.4,337.1,"Hoop 95 - Kelly County","kelly",""],
["basketball-007",45,501.6,373.2,"Hoop 74 - Leonard County","Waning Sands",""],
["basketball-008",45,420.1,375.6,"Hoop 85 - Kelly County","Ambrosia",""],
["basketball-009",45,419.3,376,"Hoop 86 - Kelly County","Ambrosia",""],
["basketball-010",45,311.3,379.3,"Hoop 92 - Kelly County","Port Gellhorn",""],
["basketball-011",45,498.4,379.7,"Hoop 73 - Leonard County","Waning Sands",""],
["basketball-012",45,431.4,379.8,"Hoop 84 - Kelly County","Ambrosia",""],
["basketball-013",45,311.9,379.8,"Hoop 89 - Kelly County","Port Gellhorn",""],
["basketball-014",45,310.9,379.9,"Hoop 91 - Kelly County","Port Gellhorn",""],
["basketball-015",45,311.6,380.3,"Hoop 90 - Kelly County","Port Gellhorn",""],
["basketball-016",45,405.3,381.3,"Hoop 88 - Kelly County","Ambrosia",""],
["basketball-017",45,431.1,383.1,"Hoop 83 - Kelly County","Ambrosia",""],
["basketball-018",45,411.9,385.1,"Hoop 87 - Kelly County","Ambrosia",""],
["basketball-019",45,510.8,386.6,"Hoop 72 - Leonard County","Waning Sands",""],
["basketball-020",45,520.2,389.4,"Hoop 71 - Leonard County","Waning Sands",""],
["basketball-021",45,307.2,395.8,"Hoop 93 - Kelly County","Port Gellhorn",""],
["basketball-022",45,513.2,396.2,"Hoop 70 - Leonard County","Waning Sands",""],
["basketball-023",45,460.7,402.1,"Hoop 82 - Leonard County","Ambrosia",""],
["basketball-024",45,537.5,402.7,"Hoop 75 - Leonard County","leonard",""],
["basketball-025",45,515.6,403.8,"Hoop 69 - Leonard County","Waning Sands",""],
["basketball-026",45,472,412.5,"Hoop 77 - Leonard County","leonard",""],
["basketball-027",45,472.6,412.5,"Hoop 76 - Leonard County","leonard",""],
["basketball-028",45,472,413.4,"Hoop 78 - Leonard County","leonard",""],
["basketball-029",45,472.6,413.4,"Hoop 79 - Leonard County","leonard",""],
["basketball-030",45,470.8,419.8,"Hoop 80 - Leonard County","leonard",""],
["basketball-031",45,308.3,420.6,"Hoop 94 - Kelly County","Port Gellhorn",""],
["basketball-032",45,465.1,425.7,"Hoop 81 - Leonard County","leonard",""],
["basketball-033",45,522.7,428.5,"Hoop 68 - Vice-Dale County","Vice Beach",""],
["basketball-034",45,538.9,437,"Hoop 67 - Vice-Dale County","Vice Beach",""],
["basketball-035",45,539.4,437.2,"Hoop 66 - Vice-Dale County","Vice Beach",""],
["basketball-036",45,576.5,453.3,"Hoop 65 - Vice-Dale County","Vice Beach",""],
["basketball-037",45,349.8,458.4,"Hoop 48 - Kelly County","kelly",""],
["basketball-038",45,572.3,461.4,"Hoop 63 - Vice-Dale County","Vice Beach",""],
["basketball-040",45,529.7,468.1,"Hoop 55 - Vice-Dale County","Vice Beach",""],
["basketball-041",45,528.2,469.9,"Hoop 54 - Vice-Dale County","vice",""],
["basketball-042",45,515.5,474.1,"Hoop 53 - Vice-Dale County","Vice City",""],
["basketball-043",45,551.3,478.8,"Hoop 56 - Vice-Dale County","Vice Beach",""],
["basketball-044",45,552.1,478.8,"Hoop 57 - Vice-Dale County","Vice Beach",""],
["basketball-045",45,552.6,478.8,"Hoop 58 - Vice-Dale County","Vice Beach",""],
["basketball-046",45,558.6,485.9,"Hoop 59 - Vice-Dale County","Vice Beach",""],
["basketball-047",45,449.5,487,"Hoop 46 - Vice-Dale County","Vice City",""],
["basketball-048",45,475.7,490,"Hoop 45 - Vice-Dale County","Vice City",""],
["basketball-049",45,536.5,494.6,"Hoop 60 - Vice-Dale County","vice",""],
["basketball-050",45,282.6,495.6,"Hoop 51 - Mariana County","Capri",""],
["basketball-051",45,533,496.3,"Hoop 61 - Vice-Dale County","Vice City",""],
["basketball-052",45,471.5,496.6,"Hoop 42 - Vice-Dale County","Vice City",""],
["basketball-053",45,290.9,496.8,"Hoop 50 - Mariana County","Capri",""],
["basketball-054",45,470.6,496.9,"Hoop 43 - Vice-Dale County","Vice City",""],
["basketball-055",45,471.8,497.2,"Hoop 41 - Vice-Dale County","Vice City",""],
["basketball-056",45,470.8,497.5,"Hoop 44 - Vice-Dale County","Vice City",""],
["basketball-057",45,427,498.6,"Hoop 47 - Vice-Dale County","Vice City",""],
["basketball-058",45,505.3,499.2,"Hoop 39 - Vice-Dale County","Vice City",""],
["basketball-059",45,485.3,500,"Hoop 40 - Vice-Dale County","Vice City",""],
["basketball-060",45,532.1,501.6,"Hoop 62 - Vice-Dale County","Vice City",""],
["basketball-061",45,284.2,504.4,"Hoop 52 - Mariana County","Capri",""],
["basketball-062",45,471.4,508.1,"Hoop 33 - Vice-Dale County","Vice City",""],
["basketball-063",45,472,513.7,"Hoop 32 - Vice-Dale County","Vice City",""],
["basketball-064",45,310.4,516.3,"Hoop 49 - Mariana County","Capri",""],
["basketball-065",45,472.1,527.1,"Hoop 31 - Vice-Dale County","Vice City",""],
["basketball-066",45,527.5,529.2,"Hoop 35 - Vice-Dale County","vice",""],
["basketball-067",45,526.7,529.4,"Hoop 34 - Vice-Dale County","vice",""],
["basketball-068",45,529.7,529.5,"Hoop 36 - Vice-Dale County","vice",""],
["basketball-069",45,470,534.7,"Hoop 26 - Vice-Dale County","Vice City",""],
["basketball-070",45,476.4,535.6,"Hoop 28 - Vice-Dale County","Vice City",""],
["basketball-071",45,477.1,535.9,"Hoop 29 - Vice-Dale County","Vice City",""],
["basketball-072",45,476.2,536.2,"Hoop 27 - Vice-Dale County","Vice City",""],
["basketball-073",45,476.8,536.5,"Hoop 30 - Vice-Dale County","Vice City",""],
["basketball-074",45,467.5,554,"Hoop 25 - Vice-Dale County","Vice City",""],
["basketball-075",45,472.9,560.3,"Hoop 24 - Vice-Dale County","Vice City",""],
["basketball-076",45,511.5,566.8,"Hoop 38 - Vice-Dale County","vice",""],
["basketball-077",45,534.3,569.1,"Hoop 37 - Vice-Dale County","Gloriana Key",""],
["basketball-078",45,458.7,573.1,"Hoop 23 - Vice-Dale County","Vice City",""],
["basketball-079",45,469.1,589.5,"Hoop 20 - Vice-Dale County","Vice City",""],
["basketball-080",45,474.9,594.9,"Hoop 21 - Vice-Dale County","Vice City",""],
["basketball-081",45,477.7,600.3,"Hoop 22 - Vice-Dale County","Vice City",""],
["basketball-082",45,418.2,600.3,"Hoop 16 - Vice-Dale County","Hamlet",""],
["basketball-083",45,417.8,601.2,"Hoop 15 - Vice-Dale County","Hamlet",""],
["basketball-084",45,425.3,602.1,"Hoop 17 - Vice-Dale County","Hamlet",""],
["basketball-085",45,426,602.2,"Hoop 18 - Vice-Dale County","Hamlet",""],
["basketball-086",45,389.8,607,"Hoop 14 - Mariana County","mariana",""],
["basketball-087",45,362.2,610.7,"Hoop 12 - Mariana County","Watson Bay",""],
["basketball-088",45,371.5,614.6,"Hoop 13 - Mariana County","Watson Bay",""],
["basketball-089",45,427.9,619.6,"Hoop 19 - Vice-Dale County","Hamlet",""],
["basketball-090",45,453.3,677,"Hoop 9 - Mariana County","Key Lento",""],
["basketball-091",45,451.8,682.5,"Hoop 8 - Mariana County","Key Lento",""],
["basketball-092",45,438.8,684.8,"Hoop 6 - Mariana County","Key Lento",""],
["basketball-093",45,450.4,686.9,"Hoop 7 - Mariana County","Key Lento",""],
["basketball-094",45,437.5,688.1,"Hoop 5 - Mariana County","Key Lento",""],
["basketball-095",45,429.4,696.5,"Hoop 3 - Mariana County","Key Lento",""],
["basketball-096",45,439.4,697.4,"Hoop 4 - Mariana County","Key Lento",""],
["basketball-097",45,313.4,710.3,"Hoop 11 - Mariana County","mariana",""],
["basketball-098",45,315.2,712.4,"Hoop 10 - Mariana County","mariana",""],
["basketball-099",45,425.5,713.6,"Hoop 2 - Mariana County","Key Lento",""],
["basketball-100",45,411.3,722.6,"Hoop 1 - Mariana County","Key Lento",""],
["book-swap-001",61,428.3,374.5,"Book Swap 7","Ambrosia",""],
["book-swap-002",61,514.2,396.7,"Book Swap 6","Waning Sands",""],
["book-swap-003",61,530.1,472.9,"Book Swap 5","vice",""],
["book-swap-004",61,303.9,510.3,"Book Swap 4","Capri",""],
["book-swap-005",61,450.6,575.1,"Book Swap 2","Vice City",""],
["book-swap-006",61,354.8,610.7,"Book Swap 3","Watson Bay",""],
["bus-stop-001",21,305.3,399.4,"US-9 - B","Port Gellhorn",""],
["bus-stop-002",21,305.3,400.7,"US-9 - A","Port Gellhorn",""],
["bus-stop-003",21,477.6,423.5,"Discovery St - B","vice",""],
["bus-stop-004",21,556.5,430.1,"Northside Ave - B","Vice Beach",""],
["bus-stop-005",21,560.9,434.8,"Northside Ave - A","Vice Beach",""],
["bus-stop-006",21,556.1,436.9,"Atlantic Ave - S","Vice Beach",""],
["bus-stop-007",21,560.1,440.3,"Atlantic Ave - R","Vice Beach",""],
["bus-stop-008",21,504.7,441.5,"NE 19th St","Vice City",""],
["bus-stop-009",21,501.2,443.9,"Crockett Ter","Vice City",""],
["bus-stop-010",21,565.3,445.4,"Atlantic Ave - Q","Vice Beach",""],
["bus-stop-011",21,510.2,445.4,"Catalan Blvd - U","Vice City",""],
["bus-stop-012",21,507.9,445.6,"NE 6th Ave - C","Vice City",""],
["bus-stop-013",21,565.1,446.6,"Atlantic Ave - P","Vice Beach",""],
["bus-stop-014",21,507.4,446.7,"NE 6th Ave - B","Vice City",""],
["bus-stop-015",21,559.6,447,"Vineyard Dr - C","Vice Beach",""],
["bus-stop-016",21,546,447.3,"Vineyard Dr - A","Vice Beach",""],
["bus-stop-017",21,504,448.1,"NE 17th St","Vice City",""],
["bus-stop-018",21,509.2,448.9,"Catalan Blvd - T","Vice City",""],
["bus-stop-019",21,502.1,450.9,"NE 5th Ave - F","Vice City",""],
["bus-stop-020",21,507.4,451.2,"NE 6th Ave - A","Vice City",""],
["bus-stop-021",21,571.2,452.8,"Shorebeach Rd - C","Vice Beach",""],
["bus-stop-022",21,502.2,453.1,"NE 5th Ave - E","Vice City",""],
["bus-stop-023",21,570.9,453.3,"Shorebeach Rd - B","Vice Beach",""],
["bus-stop-024",21,568.3,453.7,"Atlantic Ave - O","Vice Beach",""],
["bus-stop-025",21,498.6,453.8,"Coral Ave - B","Vice City",""],
["bus-stop-026",21,494.1,453.9,"Coral Ave - A","Vice City",""],
["bus-stop-027",21,497.3,454.3,"NW 4th St - B","Vice City",""],
["bus-stop-028",21,569.2,454.4,"Atlantic Ave - N","Vice Beach",""],
["bus-stop-029",21,489.2,455.2,"Del Rio Blvd - M","Vice City",""],
["bus-stop-030",21,500.8,455.4,"NE 5th Ave - D","Vice City",""],
["bus-stop-031",21,505.4,456.3,"Catalan Blvd - S","Vice City",""],
["bus-stop-032",21,485.8,456.7,"Del Rio Blvd - L","Vice City",""],
["bus-stop-033",21,500.2,457.5,"NE 5th Ave - C","Vice City",""],
["bus-stop-034",21,503.8,457.6,"Catalan Blvd - R","Vice City",""],
["bus-stop-035",21,571.5,458.5,"Shorebeach Rd - A","Vice Beach",""],
["bus-stop-036",21,492.4,458.9,"NE 14th St","Vice City",""],
["bus-stop-037",21,489.9,458.9,"NW 13th St","Vice City",""],
["bus-stop-038",21,569.7,459.2,"Atlantic Ave - M","Vice Beach",""],
["bus-stop-039",21,483.7,459.8,"Del Rio Blvd - K","Vice City",""],
["bus-stop-040",21,569.7,460.8,"Atlantic Ave - L","Vice Beach",""],
["bus-stop-041",21,497.6,462,"NE 5th Ave - A","Vice City",""],
["bus-stop-042",21,479.8,462.2,"Del Rio Blvd - I","Vice City",""],
["bus-stop-043",21,482.6,462.5,"NW 12th St - A","Vice City",""],
["bus-stop-044",21,501,462.6,"Catalan Blvd - Q","Vice City",""],
["bus-stop-045",21,568.6,463.5,"Azelia St - B","Vice Beach",""],
["bus-stop-046",21,484,463.6,"NW 12th St - B","Vice City",""],
["bus-stop-047",21,501,463.9,"Catalan Blvd - P","Vice City",""],
["bus-stop-048",21,564.7,464.2,"Azelia St - A","Vice Beach",""],
["bus-stop-049",21,556.3,464.6,"Rialto Cswy - S","Vice Beach",""],
["bus-stop-050",21,570.8,464.6,"Atlantic Ave - K","Vice Beach",""],
["bus-stop-051",21,558.1,464.7,"Rialto Cswy - T","Vice Beach",""],
["bus-stop-052",21,566.8,465.5,"Thompson Ave - P","Vice Beach",""],
["bus-stop-053",21,570.2,466.9,"Atlantic Ave - J","Vice Beach",""],
["bus-stop-054",21,498.8,467.8,"Catalan Blvd - O","Vice City",""],
["bus-stop-055",21,495,468,"NE 4th Ave - B","Vice City",""],
["bus-stop-056",21,540.9,468.9,"Rialto Cswy - R","Vice Beach",""],
["bus-stop-057",21,483.8,469,"NW 9th Ave - E","Vice City",""],
["bus-stop-058",21,480.1,469.5,"Del Rio Blvd - J","Vice City",""],
["bus-stop-059",21,566.3,469.7,"Thompson Ave - O","Vice Beach",""],
["bus-stop-060",21,479.3,470,"Del Rio Blvd - G","Vice City",""],
["bus-stop-061",21,491.5,470.6,"NE 4th Ave - A","Vice City",""],
["bus-stop-062",21,498.9,471.1,"Catalan Blvd - N","Vice City",""],
["bus-stop-063",21,537,471.3,"Rialto Cswy - Q","Vice Beach",""],
["bus-stop-064",21,570.2,471.7,"Atlantic Ave - I","Vice Beach",""],
["bus-stop-065",21,529.2,472.4,"Rialto Cswy - P","vice",""],
["bus-stop-066",21,491.6,472.9,"Mirimar Dr - A","Vice City",""],
["bus-stop-067",21,479.7,473.3,"Del Rio Blvd - H","Vice City",""],
["bus-stop-068",21,527.3,473.5,"Rialto Cswy - O","vice",""],
["bus-stop-069",21,482.8,474.1,"NW 9th Ave - D","Vice City",""],
["bus-stop-070",21,567,474.1,"Thompson Ave - N","Vice Beach",""],
["bus-stop-071",21,492.4,474.4,"Mirimar Dr - B","Vice City",""],
["bus-stop-072",21,520.1,474.7,"Rialto Cswy - N","Vice City",""],
["bus-stop-073",21,494,475.2,"Mirimar Dr - C","Vice City",""],
["bus-stop-074",21,463.7,475.4,"Del Rio Blvd - C","Vice City",""],
["bus-stop-075",21,566.4,475.4,"Thompson Ave - M","Vice Beach",""],
["bus-stop-076",21,468.7,475.5,"Del Rio Blvd - E","Vice City",""],
["bus-stop-077",21,460.1,475.7,"Del Rio Blvd - B","Vice City",""],
["bus-stop-078",21,519.4,475.8,"Rialto Cswy - M","Vice City",""],
["bus-stop-079",21,465.4,476.2,"Del Rio Blvd - D","Vice City",""],
["bus-stop-080",21,459.1,477.5,"Del Rio Blvd - A","Vice City",""],
["bus-stop-081",21,476,477.6,"NW 8th Ave - B","Vice City",""],
["bus-stop-082",21,567.5,477.9,"Thompson Ave - L","Vice Beach",""],
["bus-stop-083",21,476.6,478.1,"NW 8th Ave - A","Vice City",""],
["bus-stop-084",21,483,478.3,"NW 9th Ave - B","Vice City",""],
["bus-stop-085",21,500.5,478.5,"Delphino Cir - C","Vice City",""],
["bus-stop-086",21,489.3,480,"Rialto Cswy - G","Vice City",""],
["bus-stop-087",21,498.7,480,"Rialto Cswy - K","Vice City",""],
["bus-stop-088",21,480.9,480.3,"Rialto Cswy - E","Vice City",""],
["bus-stop-089",21,493.2,480.6,"Rialto Cswy - I","Vice City",""],
["bus-stop-090",21,470.7,480.8,"Northbrook Dr - E","Vice City",""],
["bus-stop-091",21,501.8,480.9,"Rialto Cswy - L","Vice City",""],
["bus-stop-092",21,497.9,480.9,"Rialto Cswy - J","Vice City",""],
["bus-stop-093",21,486.5,480.9,"Rialto Cswy - F","Vice City",""],
["bus-stop-094",21,470.1,481.2,"Northbrook Dr - D","Vice City",""],
["bus-stop-095",21,479.4,481.3,"Rialto Cswy - D","Vice City",""],
["bus-stop-096",21,571.5,481.8,"Atlantic Ave - F","Vice Beach",""],
["bus-stop-097",21,474.4,481.9,"Rialto Cswy - C","Vice City",""],
["bus-stop-098",21,463.7,482,"Rialto Cswy - A","Vice City",""],
["bus-stop-099",21,501.1,482.1,"Delphino Cir - B","Vice City",""],
["bus-stop-100",21,494.9,482.3,"Catalan Blvd - M","Vice City",""],
["bus-stop-101",21,566.6,482.6,"Thompson Ave - K","Vice Beach",""],
["bus-stop-102",21,472.1,482.7,"Rialto Cswy - B","Vice City",""],
["bus-stop-103",21,495.6,483,"Catalan Blvd - L","Vice City",""],
["bus-stop-104",21,477.2,483.5,"NW 6th Ave","Vice City",""],
["bus-stop-105",21,441.1,484,"Omega Pkwy","Vice City",""],
["bus-stop-106",21,488.4,484.5,"North Vice Ave - K","Vice City",""],
["bus-stop-107",21,567.4,484.6,"Thompson Ave - J","Vice Beach",""],
["bus-stop-108",21,471.7,484.8,"NW 9th St - A","Vice City",""],
["bus-stop-109",21,481.9,484.8,"NW 9th Ave - A","Vice City",""],
["bus-stop-110",21,498.9,485.5,"Delphino Cir - A","Vice City",""],
["bus-stop-111",21,476.3,485.8,"NW 9th St - B","Vice City",""],
["bus-stop-112",21,427.2,486.2,"SR-25 - A","Vice City",""],
["bus-stop-113",21,476.7,486.4,"NW 9th St - C","Vice City",""],
["bus-stop-114",21,470.7,486.8,"Northbrook Dr - C","Vice City",""],
["bus-stop-115",21,493.8,488,"NE 1st Ave - E","Vice City",""],
["bus-stop-116",21,493.8,488.5,"NE 1st Ave - D","Vice City",""],
["bus-stop-117",21,494.6,489.3,"NE 1st Ave - B","Vice City",""],
["bus-stop-118",21,470.1,489.5,"Northbrook Dr - B","Vice City",""],
["bus-stop-119",21,489.8,489.5,"North Vice Ave - I","Vice City",""],
["bus-stop-120",21,469.3,489.8,"Northbrook Dr - A","Vice City",""],
["bus-stop-121",21,498.9,489.8,"Catalan Blvd - K","Vice City",""],
["bus-stop-122",21,565.8,490,"Thompson Ave - I","Vice Beach",""],
["bus-stop-123",21,478.5,490.2,"NW 8th St - B","Vice City",""],
["bus-stop-124",21,498.1,490.2,"Catalan Blvd - J","Vice City",""],
["bus-stop-125",21,570.5,490.4,"Atlantic Ave - E","Vice Beach",""],
["bus-stop-126",21,566.4,492.9,"Thompson Ave - H","Vice Beach",""],
["bus-stop-127",21,473.3,494.5,"NW 8th St - A","Vice City",""],
["bus-stop-128",21,494.7,494.7,"NE 1st Ave - A","Vice City",""],
["bus-stop-129",21,565.4,495.4,"Thompson Ave - G","Vice Beach",""],
["bus-stop-130",21,499.2,496.1,"Catalan Blvd - I","Vice City",""],
["bus-stop-131",21,489.9,497.5,"North Vice Ave - G","Vice City",""],
["bus-stop-132",21,569.3,498.4,"Atlantic Ave - D","Vice Beach",""],
["bus-stop-133",21,462.6,498.6,"NW 17th St - D","Vice City",""],
["bus-stop-134",21,460.2,498.8,"NW 17th St - C","Vice City",""],
["bus-stop-135",21,448.1,499,"SR-25 - B","Vice City",""],
["bus-stop-136",21,437.6,499.1,"NW 15th Ave - A","Vice City",""],
["bus-stop-137",21,473.5,499.4,"NW 4th Ave - I","Vice City",""],
["bus-stop-138",21,566.2,499.5,"Thompson Ave - F","Vice Beach",""],
["bus-stop-139",21,450.2,499.8,"NW 17th St - B","Vice City",""],
["bus-stop-140",21,446.5,500.1,"NW 17th St - A","Vice City",""],
["bus-stop-141",21,565.1,500.2,"Thompson Ave - E","Vice Beach",""],
["bus-stop-142",21,520.3,500.5,"Admiral Dr - A","Vice City",""],
["bus-stop-143",21,443.6,501.1,"NW 15th Ave - B","Vice City",""],
["bus-stop-144",21,490.9,502.6,"North Vice Ave - F","Vice City",""],
["bus-stop-145",21,525.8,503.4,"Admiral Dr - B","Vice City",""],
["bus-stop-146",21,564.6,503.4,"Thompson Ave - D","Vice Beach",""],
["bus-stop-147",21,474.6,503.7,"NW 4th Ave - G","Vice City",""],
["bus-stop-148",21,499.2,504.1,"Catalan Blvd - H","Vice City",""],
["bus-stop-149",21,569.1,504.7,"Atlantic Ave - B","Vice Beach",""],
["bus-stop-150",21,568.6,505.2,"Atlantic Ave - A","Vice Beach",""],
["bus-stop-151",21,564.9,505.4,"Thompson Ave - C","Vice Beach",""],
["bus-stop-152",21,463.3,505.4,"Westbrook Dr - I","Vice City",""],
["bus-stop-153",21,490.9,505.9,"North Vice Ave - E","Vice City",""],
["bus-stop-154",21,563.3,506.3,"Seaview Blvd","Vice Beach",""],
["bus-stop-155",21,481.2,506.8,"NW 3rd St - C","Vice City",""],
["bus-stop-156",21,462.9,506.9,"NW 19th St - C","Vice City",""],
["bus-stop-157",21,476,506.9,"NW 3rd St - B","Vice City",""],
["bus-stop-158",21,487.5,507.4,"NW 1st Ave - B","Vice City",""],
["bus-stop-159",21,560.5,507.6,"Koko Blvd - B","Vice Beach",""],
["bus-stop-160",21,491.5,507.8,"North Vice Ave - D","Vice City",""],
["bus-stop-161",21,531.8,508.8,"Admiral Cswy - A","Vice City",""],
["bus-stop-162",21,465.3,510.6,"Westbrook Dr - H","Vice City",""],
["bus-stop-163",21,534.5,510.7,"Admiral Cswy - B","Vice City",""],
["bus-stop-164",21,474.4,510.7,"NW 4th Ave - F","Vice City",""],
["bus-stop-165",21,487.6,510.8,"NW 1st Ave - A","Vice City",""],
["bus-stop-166",21,458.5,510.9,"NW 19th St - B","Vice City",""],
["bus-stop-167",21,572.1,511.3,"Shore Dr - B","Vice Beach",""],
["bus-stop-168",21,491,511.4,"North Vice Ave - C","Vice City",""],
["bus-stop-169",21,457.5,511.5,"NW 19th St - A","Vice City",""],
["bus-stop-170",21,497,511.9,"Catalan Blvd - G","Vice City",""],
["bus-stop-171",21,491.7,512.6,"North Vice Ave - B","Vice City",""],
["bus-stop-172",21,560.6,513.1,"Koko Blvd - A","Vice Beach",""],
["bus-stop-173",21,460.4,513.4,"SR-25 - C","Vice City",""],
["bus-stop-174",21,475.3,513.4,"NW 4th Ave - E","Vice City",""],
["bus-stop-175",21,463.2,513.4,"SR-25 - E","Vice City",""],
["bus-stop-176",21,496.2,513.4,"NE 1st St - B","Vice City",""],
["bus-stop-177",21,465.7,513.6,"NW 20th St - B","Vice City",""],
["bus-stop-178",21,499.9,513.6,"Catalan Blvd - F","Vice City",""],
["bus-stop-179",21,492.8,513.7,"NE 1st St - A","Vice City",""],
["bus-stop-180",21,465.6,514,"NW 20th St - A","Vice City",""],
["bus-stop-181",21,467,514.8,"Westbrook Dr - G","Vice City",""],
["bus-stop-182",21,571.6,515.3,"Shore Dr - A","Vice Beach",""],
["bus-stop-183",21,465.4,516.9,"NW 16th Ave - A","Vice City",""],
["bus-stop-184",21,461.9,517.4,"NW 18th Ave - B","Vice City",""],
["bus-stop-185",21,465.9,517.4,"NW 16th Ave - B","Vice City",""],
["bus-stop-186",21,491.1,517.4,"North Vice Ave - A","Vice City",""],
["bus-stop-187",21,488.5,517.8,"West Royale St - F","Vice City",""],
["bus-stop-188",21,497.5,518.2,"East Royale St","Vice City",""],
["bus-stop-189",21,467.3,518.3,"NW 16th Ave - C","Vice City",""],
["bus-stop-190",21,489.5,518.3,"West Royale St - G","Vice City",""],
["bus-stop-191",21,474.9,518.4,"NW 4th Ave - D","Vice City",""],
["bus-stop-192",21,481.7,518.4,"I-97 - B","Vice City",""],
["bus-stop-193",21,500.2,518.6,"Catalan Blvd - E","Vice City",""],
["bus-stop-194",21,475.6,519.6,"NW 4th Ave - C","Vice City",""],
["bus-stop-195",21,491.3,520.5,"South Vice Ave - J","Vice City",""],
["bus-stop-196",21,469.2,520.6,"Westbrook Dr - F","Vice City",""],
["bus-stop-197",21,568.4,520.8,"Thompson Ave - B","Vice Beach",""],
["bus-stop-198",21,571.1,521.3,"Thompson Ave - A","Vice Beach",""],
["bus-stop-199",21,466.1,522.6,"NW 18th Ave - A","Vice City",""],
["bus-stop-200",21,490.2,523.7,"Mariner's Hwy - A","Vice City",""],
["bus-stop-201",21,490.7,523.8,"Mariner's Hwy - B","Vice City",""],
["bus-stop-202",21,465.3,523.9,"West Royale St - C","Vice City",""],
["bus-stop-203",21,521.6,524.3,"Gulf St","Vice City",""],
["bus-stop-204",21,493.9,524.4,"NE Vice Ct","Vice City",""],
["bus-stop-205",21,466,524.5,"West Royale St - D","Vice City",""],
["bus-stop-206",21,477.8,525.4,"NW 4th Ave - B","Vice City",""],
["bus-stop-207",21,472.4,526,"Westbrook Dr - E","Vice City",""],
["bus-stop-208",21,478,526.4,"NW 4th Ave - A","Vice City",""],
["bus-stop-209",21,498.5,526.6,"Catalan Blvd - D","Vice City",""],
["bus-stop-210",21,486.9,526.7,"SW 2nd St - A","Vice City",""],
["bus-stop-211",21,497.7,527.1,"Catalan Blvd - C","Vice City",""],
["bus-stop-212",21,460.8,527.2,"West Royale St - B","Vice City",""],
["bus-stop-213",21,519.8,528.5,"Basin Dr","Vice City",""],
["bus-stop-214",21,474.2,529.8,"Westbrook Dr - D","Vice City",""],
["bus-stop-215",21,445.2,532,"VCIA Circular - B","Vice City",""],
["bus-stop-216",21,475.1,532.3,"Westbrook Dr - C","Vice City",""],
["bus-stop-217",21,474.5,533.3,"Westbrook Dr - B","Vice City",""],
["bus-stop-218",21,474.6,534.6,"Westbrook Dr - A","Vice City",""],
["bus-stop-219",21,471.2,536.8,"SW 16th St","Vice City",""],
["bus-stop-220",21,492.9,537.5,"Catalan Blvd - B","Vice City",""],
["bus-stop-221",21,488.8,538,"South Vice Ave - I","Vice City",""],
["bus-stop-222",21,470.2,538.1,"Bayside Dr","Vice City",""],
["bus-stop-223",21,487.7,538.4,"South Vice Ave - H","Vice City",""],
["bus-stop-224",21,492.8,538.5,"Catalan Blvd - A","Vice City",""],
["bus-stop-225",21,479.6,539.1,"SW 4th Ave - B","Vice City",""],
["bus-stop-226",21,483.6,540.1,"SW 3rd St - A","Vice City",""],
["bus-stop-227",21,444.3,540.4,"VCIA Circular - A","Vice City",""],
["bus-stop-228",21,479.1,542.6,"SW 4th Ave - A","Vice City",""],
["bus-stop-229",21,460.2,543,"El Joven Blvd - B","Vice City",""],
["bus-stop-230",21,485.4,545.8,"South Vice Ave - G","Vice City",""],
["bus-stop-231",21,478.7,546.1,"SW 4th St - A","Vice City",""],
["bus-stop-232",21,460.6,546.4,"El Joven Blvd - A","Vice City",""],
["bus-stop-233",21,485.9,547.2,"South Vice Ave - F","Vice City",""],
["bus-stop-234",21,479.6,548.2,"SW 5th Ave - H","Vice City",""],
["bus-stop-235",21,491,550.3,"Harbor Sound Dr - B","Vice City",""],
["bus-stop-236",21,477.5,552.4,"SW 5th Ave - G","Vice City",""],
["bus-stop-237",21,483.6,553.7,"South Vice Ave - E","Vice City",""],
["bus-stop-238",21,476,556.7,"SW 5th Ave - F","Vice City",""],
["bus-stop-239",21,481.2,557.9,"South Vice Ave - D","Vice City",""],
["bus-stop-240",21,487.8,559,"Harbor Sound Dr - A","Vice City",""],
["bus-stop-241",21,481.5,559.2,"South Vice Ave - C","Vice City",""],
["bus-stop-242",21,474.1,563.2,"SW 5th Ave - C","Vice City",""],
["bus-stop-243",21,475.1,563.5,"SW 7th St","Vice City",""],
["bus-stop-244",21,511.1,566,"Barentine Dr","Vice City",""],
["bus-stop-245",21,457.4,567.6,"SW 9th Ave - D","Vice City",""],
["bus-stop-246",21,471.6,567.7,"SW 5th Ave - B","Vice City",""],
["bus-stop-247",21,477.5,568,"South Vice Ave - B","Vice City",""],
["bus-stop-248",21,456.1,568.3,"SW 9th Ave - C","Vice City",""],
["bus-stop-249",21,474.9,568.5,"SW 8th St","Vice City",""],
["bus-stop-250",21,453.2,570.9,"SW 9th Ave - B","Vice City",""],
["bus-stop-251",21,451,573,"SW 9th Ave - A","Vice City",""],
["bus-stop-252",21,373.5,573.6,"US-82 - B","Watson Bay",""],
["bus-stop-253",21,524.9,574.3,"Gloriana Key Rd - A","Gloriana Key",""],
["bus-stop-254",21,474.8,574.9,"South Vice Ave - A","Vice City",""],
["bus-stop-255",21,505.5,575.2,"Ocean Sound Rd - B","vice",""],
["bus-stop-256",21,449.7,575.2,"SW 3rd Ave - A","Vice City",""],
["bus-stop-257",21,526.8,575.7,"Harbor Key Loop","Gloriana Key",""],
["bus-stop-258",21,468,576.3,"SW 5th Ave - A","Vice City",""],
["bus-stop-259",21,530.4,576.7,"Gloriana Key Rd - B","Gloriana Key",""],
["bus-stop-260",21,452.7,577.3,"SW 3rd Ave - B","Vice City",""],
["bus-stop-261",21,453.9,577.4,"SW 3rd Ave - C","Vice City",""],
["bus-stop-262",21,453.4,579.6,"SW 10th Ave - C","Vice City",""],
["bus-stop-263",21,465.4,581.4,"I-97 - A","Vice City",""],
["bus-stop-264",21,452.6,581.6,"SW 10th Ave - B","Vice City",""],
["bus-stop-265",21,469.3,582.1,"SW 3rd Ave - D","Vice City",""],
["bus-stop-266",21,454.7,583.9,"Cicada Ave - B","Vice City",""],
["bus-stop-267",21,456.5,584.2,"Cicada Ave - C","Vice City",""],
["bus-stop-268",21,457.3,586,"Cicada Ave - D","Vice City",""],
["bus-stop-269",21,453.4,586.9,"SW 10th Ave - A","Vice City",""],
["bus-stop-270",21,436.5,595.9,"Cicada Ave - A","Hamlet",""],
["bus-stop-271",21,428.1,621.2,"Palmetto Ave - B","Hamlet",""],
["bus-stop-272",21,428.4,621.7,"Palmetto Ave - A","Hamlet",""],
["bus-stop-273",21,450.4,680.2,"Ocean Sound Rd - A","Key Lento",""],
["bus-stop-274",21,446.9,684.4,"Sunbelt Hwy - B","Key Lento",""],
["bus-stop-275",21,313.1,712.1,"Queen Palm Ave","hamlet",""],
["bus-stop-276",21,418.2,716.1,"Sunbelt Hwy - A","Key Lento",""],
["cafe-takeout-081",35,505.8,386.5,"Alderney Joe's - Waning Sands","Waning Sands",""],
["cafe-takeout-082",35,506.6,386.8,"Milk King - Waning Sands","Waning Sands",""],
["cafe-takeout-083",35,505.8,387.7,"Mezzasega Espresso - Waning Sands","Waning Sands",""],
["cafe-takeout-084",35,504.2,456.2,"Chido! - Stockyard","Vice City",""],
["cafe-takeout-085",35,564.8,470,"Mamma Cita's Cafe - Ocean Beach","Vice Beach",""],
["cafe-takeout-086",35,564.6,470.8,"Marzoli Italian Cafe","Vice Beach",""],
["cafe-takeout-087",35,562.1,471,"Mezzasega Espresso - Ocean Beach","Vice Beach",""],
["cafe-takeout-088",35,556.5,472.2,"Torreri Bread - Ocean Beach","Vice Beach",""],
["cafe-takeout-089",35,565.8,476.9,"Cafe Orquídea","Vice Beach",""],
["cafe-takeout-091",35,563.2,502.6,"Milk King - Ocean Beach","Vice Beach",""],
["cafe-takeout-094",35,502.7,508.3,"Spin-Itch! - Downtown","Vice City",""],
["cafe-takeout-095",35,495.1,510.5,"The Baker's Rack","Vice City",""],
["cafe-takeout-096",35,505.2,514.3,"Lovemunch","Vice City",""],
["cafe-takeout-097",35,566.8,516.6,"Grubbies","Vice Beach",""],
["cafe-takeout-098",35,489.7,518.5,"Mamma Cita's Cafe - Downtown","Vice City",""],
["cafe-takeout-099",35,496.3,526.1,"Mamma Cita's Cafe - Downtown","Vice City",""],
["cafe-takeout-100",35,481.2,543.9,"Gino's Nitrogen Ice Cream","Vice City",""],
["cafe-takeout-101",35,484,546,"Mezzasega Espresso - Tequesta","Vice City",""],
["cafe-takeout-102",35,472.6,563.7,"Milk King - Peacock Bay","Vice City",""],
["cafe-takeout-103",35,383.5,589.4,"Cone Castle","Watson Bay",""],
["convenience-store-072",6,385.8,287.6,"247 - West Kalaga","kalaga",""],
["convenience-store-073",6,387.2,445.6,"Emerald Springs Country Store","keys",""],
["convenience-store-074",6,478,474.5,"Blessed Food Market","Vice City",""],
["convenience-store-075",6,490.1,476,"Xero Food Mart - Crosstown","Vice City",""],
["convenience-store-076",6,400.8,486,"Xero Food Mart - Buckskin Swamp 2","grassrivers",""],
["drone-race-001",47,402,275.7,"Top Fun Drones - Abandoned Mining Pit","vice",""],
["drone-race-004",47,489,319.2,"Top Fun Drones - Tallaloko Lakeside Resort","vice",""],
["drone-race-007",47,280.6,353.4,"Top Fun Drones - Draper Refinery West","Port Gellhorn",""],
["drone-race-009",47,280.2,353.6,"Top Fun Drones - Draper Island Terminal","Port Gellhorn",""],
["drone-race-010",47,336.8,354.3,"Top Fun Drones - Port Gellhorn","Port Gellhorn",""],
["drone-race-013",47,503.3,397.8,"Top Fun Drones - Evergreen Mall","Waning Sands",""],
["drone-race-016",47,428.6,410.4,"Top Fun Drones - Waste Transfer Services","Ambrosia",""],
["drone-race-019",47,554.7,441.8,"Top Fun Drones - St. Vitus Medical Center","Vice Beach",""],
["drone-race-022",47,380.4,483.2,"Top Fun Drones - Camp Moonflower","keys",""],
["drone-race-024",47,380,483.2,"Top Fun Drones - Kowaachobee Village","keys",""],
["drone-race-025",47,422.8,487.5,"Top Fun Drones - Tisha-Wocka Flea Market","Vice City",""],
["drone-race-028",47,309.9,496.7,"Top Fun Drones - Capri Lake","Capri",""],
["drone-race-031",47,513.7,507.5,"Top Fun Drones - Wildland Zoo","Vice City",""],
["drone-race-033",47,513.4,507.8,"Top Fun Drones - Future Leonida Art Museum","Vice City",""],
["drone-race-034",47,567.9,539.7,"Top Fun Drones - Ivory Tower","vice",""],
["drone-race-037",47,385.9,603.3,"Top Fun Drones - Marshland Animal Park","Watson Bay",""],
["drone-race-040",47,442.2,616.2,"Top Fun Drones - Deep Roots","Hamlet",""],
["ev-charger-001",12,406.3,346.1,"Electric Vehicle Charger","vice",""],
["ev-charger-002",12,314,386.5,"Electric Vehicle Charger","Port Gellhorn",""],
["ev-charger-003",12,504.5,390.8,"Electric Vehicle Charger","Waning Sands",""],
["ev-charger-004",12,305.9,400.2,"Electric Vehicle Charger","Port Gellhorn",""],
["ev-charger-005",12,347.6,401.2,"Electric Vehicle Charger","Port Gellhorn",""],
["ev-charger-006",12,491.8,412.1,"Electric Vehicle Charger","vice",""],
["ev-charger-007",12,316.8,416.9,"Electric Vehicle Charger","Port Gellhorn",""],
["ev-charger-008",12,488.1,427.2,"Electric Vehicle Charger","vice",""],
["ev-charger-009",12,304.4,429.2,"Electric Vehicle Charger","Port Gellhorn",""],
["ev-charger-010",12,312.1,431.1,"Electric Vehicle Charger","Port Gellhorn",""],
["ev-charger-011",12,558.9,433.7,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-012",12,536.6,440,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-013",12,507.9,442.5,"Electric Vehicle Charger","Vice City",""],
["ev-charger-014",12,551.6,445.8,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-015",12,505.2,447.5,"Electric Vehicle Charger","Vice City",""],
["ev-charger-016",12,508.3,452.2,"Electric Vehicle Charger","Vice City",""],
["ev-charger-017",12,505.1,453.3,"Electric Vehicle Charger","Vice City",""],
["ev-charger-018",12,357.5,459.4,"Electric Vehicle Charger","keys",""],
["ev-charger-019",12,499.1,462.7,"Electric Vehicle Charger","Vice City",""],
["ev-charger-020",12,574.8,464.6,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-021",12,560.8,467.3,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-022",12,494.3,467.8,"Electric Vehicle Charger","Vice City",""],
["ev-charger-023",12,557.1,471,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-024",12,559.4,472.9,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-025",12,567.2,474,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-026",12,512.7,475.9,"Electric Vehicle Charger","Vice City",""],
["ev-charger-027",12,490.4,476.3,"Electric Vehicle Charger","Vice City",""],
["ev-charger-028",12,346.6,476.8,"Electric Vehicle Charger","keys",""],
["ev-charger-029",12,469.1,477.2,"Electric Vehicle Charger","Vice City",""],
["ev-charger-031",12,556.3,483.2,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-032",12,487.8,484.6,"Electric Vehicle Charger","Vice City",""],
["ev-charger-033",12,497.4,487.8,"Electric Vehicle Charger","Vice City",""],
["ev-charger-034",12,501.8,488.8,"Electric Vehicle Charger","Vice City",""],
["ev-charger-035",12,557.6,488.9,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-036",12,569.3,490.8,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-037",12,557.8,496.2,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-038",12,552.4,498,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-039",12,562.9,498.3,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-040",12,440.3,499.6,"Electric Vehicle Charger","Vice City",""],
["ev-charger-041",12,524.5,501.2,"Electric Vehicle Charger","Vice City",""],
["ev-charger-042",12,555.4,504.2,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-043",12,489.6,509.8,"Electric Vehicle Charger","Vice City",""],
["ev-charger-044",12,574.1,512.2,"Electric Vehicle Charger","Vice Beach",""],
["ev-charger-045",12,427.8,513,"Electric Vehicle Charger","Vice City",""],
["ev-charger-046",12,458.5,526.4,"Electric Vehicle Charger","Vice City",""],
["ev-charger-047",12,518.7,526.7,"Electric Vehicle Charger","Vice City",""],
["ev-charger-048",12,499.4,528.5,"Electric Vehicle Charger","Vice City",""],
["ev-charger-049",12,533.8,529.1,"Electric Vehicle Charger","vice",""],
["ev-charger-050",12,459.1,532.9,"Electric Vehicle Charger","Vice City",""],
["ev-charger-051",12,445.7,533.4,"Electric Vehicle Charger","Vice City",""],
["ev-charger-053",12,446,536.9,"Electric Vehicle Charger","Vice City",""],
["ev-charger-054",12,443.1,538.1,"Electric Vehicle Charger","Vice City",""],
["ev-charger-055",12,458.9,539.4,"Electric Vehicle Charger","Vice City",""],
["ev-charger-056",12,504.3,541.3,"Electric Vehicle Charger","Vice City",""],
["ev-charger-057",12,509.9,544.1,"Electric Vehicle Charger","Vice City",""],
["ev-charger-058",12,482,549.2,"Electric Vehicle Charger","Vice City",""],
["ev-charger-059",12,565.9,549.2,"Electric Vehicle Charger","vice",""],
["ev-charger-060",12,504.6,549.3,"Electric Vehicle Charger","Vice City",""],
["ev-charger-061",12,456.1,549.9,"Electric Vehicle Charger","Vice City",""],
["ev-charger-062",12,490.5,554.4,"Electric Vehicle Charger","Vice City",""],
["ev-charger-063",12,561.7,559.6,"Electric Vehicle Charger","vice",""],
["ev-charger-064",12,570.6,560.9,"Electric Vehicle Charger","",""],
["ev-charger-065",12,509.9,568.2,"Electric Vehicle Charger","vice",""],
["ev-charger-066",12,460.9,568.8,"Electric Vehicle Charger","Vice City",""],
["ev-charger-067",12,506.3,572.7,"Electric Vehicle Charger","Vice City",""],
["ev-charger-068",12,530.2,575.7,"Electric Vehicle Charger","Gloriana Key",""],
["ev-charger-069",12,479.6,578,"Electric Vehicle Charger","Vice City",""],
["ev-charger-070",12,383.8,585.1,"Electric Vehicle Charger","Watson Bay",""],
["ev-charger-071",12,386.2,587.5,"Electric Vehicle Charger","Watson Bay",""],
["ev-charger-072",12,392.7,592.6,"Electric Vehicle Charger","Watson Bay",""],
["ev-charger-073",12,394.3,594.8,"Electric Vehicle Charger","Watson Bay",""],
["ev-charger-074",12,399.7,599.9,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-075",12,430.4,603.2,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-076",12,437.3,621.3,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-077",12,454.3,621.9,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-078",12,455,622.8,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-079",12,458,623.5,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-080",12,453.2,623.8,"Electric Vehicle Charger","Hamlet",""],
["ev-charger-081",12,430.8,655.6,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-082",12,449.2,673.9,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-083",12,449.3,678,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-084",12,435.2,689.7,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-085",12,431.7,692.1,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-086",12,426.7,711.5,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-087",12,312.6,712.5,"Electric Vehicle Charger","hamlet",""],
["ev-charger-088",12,425.4,712.8,"Electric Vehicle Charger","Key Lento",""],
["ev-charger-089",12,349.2,740,"Electric Vehicle Charger","keys",""],
["fence-011",8,287.2,402.5,"Pete","Port Gellhorn",""],
["fence-012",8,486.7,467.6,"Tyrone","Vice City",""],
["fence-013",8,474.2,509.3,"Yasmani","Vice City",""],
["fence-014",8,449.5,690.5,"Kenton","Key Lento",""],
["fishing-001",50,449,235.3,"Hotspot - Tiger Grouper","vice",""],
["fishing-002",50,357.8,254.8,"Hotspot - Black Grouper","keys",""],
["fishing-003",50,500.9,282.9,"Hotspot - Hogfish","vice",""],
["fishing-004",50,459.5,290.8,"Hotspot - Largemouth Bass","vice",""],
["fishing-005",50,546.7,338.5,"Hotspot - Stoplight Parrotfish","vice",""],
["fishing-006",50,305.1,367.5,"Hotspot - Black Drum","Port Gellhorn",""],
["fishing-007",50,442.2,368.1,"Hotspot - Sea Rock Bass","Ambrosia",""],
["fishing-008",50,446.8,370.9,"Hotspot - Channel Catfish","vice",""],
["fishing-009",50,228.9,374.2,"Hotspot - Yellowfin Tuna","",""],
["fishing-010",50,588.4,423.9,"Hotspot - Atlantic Spadefish","",""],
["fishing-011",50,375.3,434.3,"Hotspot - Redfin Pickerel","keys",""],
["fishing-012",50,387.9,463.8,"Hotspot - Cobia","keys",""],
["fishing-013",50,246.6,465.8,"Hotspot - Mahi-Mahi","",""],
["fishing-015",50,526.3,493.5,"Hotspot - Florida Gar","Vice City",""],
["fishing-016",50,407.1,497.5,"Hotspot - Salt Fish","vice",""],
["fishing-017",50,358.4,529,"Hotspot - Candy Fish","keys",""],
["fishing-018",50,245.5,555.2,"Hotspot - Yellowtail Snapper","",""],
["fishing-019",50,286.4,566.2,"Hotspot - Red Northern Snapper","hamlet",""],
["fishing-020",50,592.9,584,"Hotspot - Green Moray Eel","",""],
["fishing-021",50,528.9,588.5,"Hotspot - Red Lionfish","Gloriana Key",""],
["fishing-022",50,403.4,602.2,"Hotspot - Great Barracuda","Hamlet",""],
["fishing-023",50,323.1,611.2,"Hotspot - Spanish Mackerel","hamlet",""],
["fishing-024",50,380.2,630.9,"Hotspot - Littlehead Porgy","keys",""],
["fishing-025",50,289.1,644.1,"Hotspot - Redbreast Sunfish","hamlet",""],
["fishing-026",50,278.2,658.3,"Hotspot - Blue Striped Grunt","",""],
["fishing-027",50,403.2,660.4,"Hotspot - Atlantic Herring","vice",""],
["fishing-028",50,475.6,687.7,"Hotspot - Lake Chubsucker","vice",""],
["fishing-029",50,391.9,693.6,"Hotspot - Striped Bass","keys",""],
["fishing-030",50,458.3,706.2,"Hotspot - Greater Amberjack","vice",""],
["fishing-031",50,433.3,724.6,"Hotspot - Spotted Moray Eel","Key Lento",""],
["fishing-032",50,254,727.8,"Hotspot - Permit","",""],
["fishing-033",50,356.8,741.4,"Hotspot - American Eel","keys",""],
["fishing-034",50,390.3,748.2,"Hotspot - Bluegill","keys",""],
["footwear-015",27,475.2,510.1,"WHS - Little Cuba","Vice City",""],
["footwear-016",27,483.6,543.2,"Podium Sports - Tequesta","Vice City",""],
["footwear-017",27,457.9,587.5,"Podium Sports - Southside","Vice City",""],
["gas-station-060",11,385.7,288.3,"247 Gas - West Kalaga","kalaga",""],
["gas-station-061",11,387.5,445.6,"Emerald Springs Country Store Gas","keys",""],
["gas-station-062",11,400.9,486.4,"Xero Gas - Buckskin Swamp 2","grassrivers",""],
["golf-003",42,477.1,346.8,"Mount Hailes Country Club","vice",""],
["gym-004",44,558.5,429.4,"Aichi Condominiums Outdoor Gym","Vice Beach",""],
["gym-005",44,571.4,461.9,"Y Hotel Fitness Club","Vice Beach",""],
["gym-006",44,500.8,464.8,"Dynamix Fitness","Vice City",""],
["gym-007",44,562.2,500.5,"Venus Fitness","Vice Beach",""],
["gym-008",44,486.6,529.6,"Zenith","Vice City",""],
["gym-009",44,480.4,543.2,"Vice Seven Condominiums Gym","Vice City",""],
["gym-010",44,479.7,551.3,"Grand Majestic Gym","Vice City",""],
["haircut-019",28,507,443.6,"Onyx Salon","Vice City",""],
["knife-flight-001",48,560.3,431.9,"Brandy Carmine Knife Flight","Vice Beach",""],
["knife-flight-002",48,563.9,434.9,"Maison Estaque Knife Flight","Vice Beach",""],
["knife-flight-003",48,564.9,438.9,"The Wash Haus Knife Flight","Vice Beach",""],
["knife-flight-004",48,568.2,444.9,"Jia Luxury Condos Knife Flight","Vice Beach",""],
["knife-flight-005",48,569.3,446.8,"The Zaffre Knife Flight","Vice Beach",""],
["knife-flight-006",48,572.5,451.2,"Lampedusa Knife Flight","Vice Beach",""],
["knife-flight-007",48,500.7,468.2,"Tidemark Knife Flight","Vice City",""],
["knife-flight-008",48,497.9,476.5,"Archipelago Apartments Knife Flight","Vice City",""],
["knife-flight-009",48,575.5,479.8,"The Amalfi Knife Flight","Vice Beach",""],
["knife-flight-010",48,498.2,483.9,"Aida Towers Knife Flight","Vice City",""],
["knife-flight-011",48,497,495.1,"Flora Hotel Knife Flight","Vice City",""],
["knife-flight-012",48,496.7,495.9,"Derwent Towers Knife Flight","Vice City",""],
["knife-flight-013",48,496.7,497.8,"Nauticus Condominiums Knife Flight","Vice City",""],
["knife-flight-014",48,553.8,503,"Harrison Harbor Knife Flight","Vice Beach",""],
["knife-flight-015",48,493.7,508.9,"Arcadia Towers Apartments Knife Flight","Vice City",""],
["knife-flight-016",48,497.4,518,"Leonida Point Apartments Knife Flight","Vice City",""],
["knife-flight-017",48,568,519.3,"Positano Towers Knife Flight","Vice Beach",""],
["knife-flight-018",48,496.5,521.2,"LNB HQ Knife Flight","Vice City",""],
["knife-flight-019",48,492.2,526.2,"PJ Butlin Baron Knife Flight","Vice City",""],
["knife-flight-020",48,486.4,527.2,"Moon Knife Flight","Vice City",""],
["knife-flight-021",48,498,527.4,"Shorefront HQ Knife Flight","Vice City",""],
["knife-flight-022",48,504.4,528.3,"The Clarissa Hotel North Knife Flight","Vice City",""],
["knife-flight-023",48,495.9,528.3,"Rico Huxley Hotels Knife Flight","Vice City",""],
["knife-flight-024",48,500,529.7,"The Clarissa Hotel East Knife Flight","Vice City",""],
["knife-flight-025",48,502.3,530.1,"The Clarissa Hotel South Knife Flight","Vice City",""],
["knife-flight-026",48,492.7,530.1,"Knife Flight: BAM1 Condominiums","Vice City",""],
["knife-flight-027",48,490.2,536.7,"Tequesta on the Water Apartments Knife Flight","Vice City",""],
["knife-flight-028",48,497,536.8,"Tequesta Tides Hotel & Spa North Knife Flight","Vice City",""],
["knife-flight-029",48,483.5,536.8,"Neo Paloma Apartments Knife Flight","Vice City",""],
["knife-flight-030",48,491.8,537.1,"Knife Flight: Aurum Condominums","Vice City",""],
["knife-flight-031",48,496.7,537.8,"Tequesta Tides Hotel & Spa South Knife Flight","Vice City",""],
["knife-flight-032",48,487.2,551.8,"One Stracathro Tower Knife Flight","Vice City",""],
["knife-flight-033",48,492.1,553.6,"Dock of the Bay Condominiums Knife Flights","Vice City",""],
["knife-flight-034",48,479.9,554.1,"Grand Majestic Aparthotel Knife Flight","Vice City",""],
["knife-flight-035",48,474.6,573.7,"The Fitz-Gerald North Knife Flight","Vice City",""],
["knife-flight-036",48,476.4,575.1,"Peacock Bay Luxury Condominiums East Knife Flight","Vice City",""],
["knife-flight-037",48,473,575.1,"The Fitz-Gerald Knife Flight","Vice City",""],
["knife-flight-038",48,469.9,576.3,"Peacock Bay Luxury Condominiums North Knife Flight","Vice City",""],
["knife-flight-039",48,471.6,576.8,"The Fitz-Gerald South Knife Flight","Vice City",""],
["knife-flight-040",48,470,578.6,"Peacock Bay Luxury Condominiums South Knife Flight","Vice City",""],
["magazine-001",58,467.6,299.3,"Trigger Happy 1","vice",""],
["magazine-002",58,430.3,299.8,"11:59 1","vice",""],
["magazine-003",58,329.9,347.7,"Manly Gaze","Port Gellhorn",""],
["magazine-004",58,283.7,349.8,"Drive Shaft 1","Port Gellhorn",""],
["magazine-005",58,312.7,380.6,"Off the Hook 3","Port Gellhorn",""],
["magazine-006",58,297.7,390.7,"Trigger Happy 3","Port Gellhorn",""],
["magazine-007",58,512,402.4,"Endowed 2","Waning Sands",""],
["magazine-009",58,529,422.1,"Endowed 3","Vice Beach",""],
["magazine-010",58,556.7,457.4,"Body Copy 3","Vice Beach",""],
["magazine-011",58,489.4,463.1,"¡Bombazo! 3","Vice City",""],
["magazine-012",58,525.7,467.9,"Endowed 1","vice",""],
["magazine-013",58,531.4,473.8,"Drive Shaft 2","vice",""],
["magazine-014",58,490.4,474.2,"High Rollerz 3","Vice City",""],
["magazine-015",58,488,484.4,"Drive Shaft 3","Vice City",""],
["magazine-016",58,408,485.3,"Pêche 3","Vice City",""],
["magazine-017",58,475.9,518.4,"¡Bombazo! 1","Vice City",""],
["magazine-018",58,523.1,520.6,"High Rollerz 1","Vice City",""],
["magazine-019",58,486.4,529.8,"Body Copy 2","Vice City",""],
["magazine-020",58,503.5,537.2,"High Rollerz 2","Vice City",""],
["magazine-021",58,473.4,593.6,"11:59 2","Vice City",""],
["magazine-022",58,477.8,598.8,"Pêche 1","Vice City",""],
["magazine-023",58,426.9,611.1,"¡Bombazo! 2","Hamlet",""],
["magazine-024",58,379.6,627.6,"Foiled 1","keys",""],
["magazine-025",58,453.9,678.8,"Pêche 2","Key Lento",""],
["magazine-026",58,438.6,684.5,"Body Copy 1","Key Lento",""],
["magazine-028",58,441.3,697,"Off the Hook 2","Key Lento",""],
["magazine-029",58,423.8,706.4,"Trigger Happy 2","Key Lento",""],
["mini-golf-002",43,503.5,395.2,"Frontier Adventure Golf","Waning Sands",""],
["mini-golf-003",43,390.8,489.9,"King Gator Adventure Golf","keys",""],
["pool-002",41,477.6,309,"Opponent Pool - Jacob's Tavern","vice",""],
["pool-003",41,523.1,373.8,"Pool - Sands Of Time","Waning Sands",""],
["pool-004",41,449,389.8,"Opponent Pool - The Thirsty Wolf","Ambrosia",""],
["pool-005",41,312.6,400.4,"Opponent Pool - Delights","Port Gellhorn",""],
["pool-006",41,382.5,480.3,"Opponent Pool - Kowaachobee","keys",""],
["pool-007",41,503.5,484,"Pool - Sumerian Hotel","Vice City",""],
["pool-008",41,423.5,486,"Opponent Pool - Zotico's","Vice City",""],
["pool-009",41,424.7,488.7,"Pool - Tisha-Wocka Flea Market","Vice City",""],
["pool-010",41,512.4,541.3,"Pool - Pegassi Residences","Vice City",""],
["pool-011",41,575.5,551.7,"Pool - Dalton Island","",""],
["pool-012",41,479.6,552.7,"Pool - Grand Majestic","Vice City",""],
["pool-013",41,346.6,604.5,"Pool - The White Clam","Watson Bay",""],
["pool-014",41,431.1,633.8,"Opponent Pool - Skeeter's Bar","Hamlet",""],
["pool-015",41,441.7,677,"Opponent Pool - Rusty Anchor","Key Lento",""],
["pool-016",41,314.3,713.4,"Pool - Riquezas Keys","keys",""],
["pool-017",41,410.8,716,"Pool - Isla Tropical","Key Lento",""],
["public-transport-044",20,486.1,509.1,"Vice Civic Center","Vice City",""],
["public-transport-045",23,532.9,511.6,"Waxman Island","Vice City",""],
["race-002",46,414.3,293.2,"Animal Crackers - Mountainside","kalaga",""],
["race-004",46,331.8,305.7,"Animal Crackers - Red Canyon Run","hamlet",""],
["race-006",46,467.1,308,"Animal Crackers - Log Jam","vice",""],
["race-008",46,498.7,354.6,"Waning Sands - Motocross Stunt Run","vice",""],
["race-009",46,390.7,355.5,"Thrillbilly Mud Club - Oval Trial","keys",""],
["race-010",46,396.3,355.7,"Thrillbilly Mud Club - Drag Trial","keys",""],
["race-011",46,389.3,355.9,"Thrillbilly Mud Club - Skid Loop","keys",""],
["race-013",46,395.6,356.8,"Thrillbilly Mud Club - Swamp Run Trial","grassrivers",""],
["race-014",46,386.9,358.5,"Thrillbilly Mud Club - Air Time Stunt Run","keys",""],
["race-015",46,394.9,359.6,"Thrillbilly Mud Club - Hill Climb Trial","keys",""],
["race-016",46,421.5,361.1,"Ambrosia Raceway - Oval","Ambrosia",""],
["race-018",46,385.9,365,"Thrillbilly Mud Club - Big Mud","keys",""],
["race-022",46,385.7,365.3,"Thrillbilly Mud Club - Sludge Rush","keys",""],
["race-024",46,419.1,366,"Ambrosia Raceway - Raceway Trial","Ambrosia",""],
["race-025",46,379.4,375.9,"Thrillbilly Mud Club - Dirt Track Trial","Ambrosia",""],
["race-026",46,302.7,425.3,"Gellhorn Raceway - Dragway Trial","Port Gellhorn",""],
["race-027",46,301.8,438.6,"Gellhorn Raceway - Long Loop","Port Gellhorn",""],
["race-031",46,302.7,439,"Gellhorn Raceway - Introduction","Port Gellhorn",""],
["race-032",46,299,441.8,"Gellhorn Raceway - Full Loop CCW","Port Gellhorn",""],
["race-034",46,298.8,442.1,"Gellhorn Raceway - Short Loop CCW","Port Gellhorn",""],
["race-035",46,298.1,442.8,"Gellhorn Raceway - Full Loop","Port Gellhorn",""],
["race-036",46,301.8,442.9,"Gellhorn Raceway - Raceway Trial","Port Gellhorn",""],
["race-038",46,297.9,443.1,"Gellhorn Raceway - Basic Loop CCW","Port Gellhorn",""],
["race-039",46,492.2,451.2,"Hit 'N' Run VC - Little Cuba Run","Vice City",""],
["race-041",46,556.7,470.6,"Hit 'N' Run VC - Beach Blast","Vice Beach",""],
["race-043",46,470.9,525.2,"Hit 'N' Run VC - Airport Run","Vice City",""],
["race-046",46,533.3,569.4,"Hit 'N' Run VC - The Tunnel","Gloriana Key",""],
["race-048",46,365.1,588.9,"Animal Crackers - Wetlands Circuit","grassrivers",""],
["race-050",46,431.4,608.8,"Hamlet - BMX Stunt Run","Hamlet",""],
["race-051",46,415.6,617.1,"Boone Speedway - Speedway Trial","Hamlet",""],
["race-052",46,412.2,620.8,"Boone Speedway - Oval","Hamlet",""],
["shooting-range-001",33,326.3,367.9,"Rodgers Ranch Alien Range","Port Gellhorn",""],
["shooting-range-002",33,324.6,369.5,"Rodgers Ranch Market Range","Port Gellhorn",""],
["shooting-range-003",33,326.6,369.6,"Rodgers Ranch Cops & Robbers Range","Port Gellhorn",""],
["shooting-range-004",33,325.6,369.8,"Rodgers Ranch & Shooting Range","Port Gellhorn",""],
["shooting-range-005",33,326.1,370.4,"Rodgers Ranch Zombie Range","Port Gellhorn",""],
["shooting-range-006",33,325.7,371.1,"Rodgers Ranch Hunting Range","Port Gellhorn",""],
["shooting-range-007",33,325,371.9,"Rodgers Ranch Saloon Range","Port Gellhorn",""],
["shooting-range-008",33,433.7,466.4,"Griffin Villa Range","vice",""],
["shooting-range-009",33,436.1,468,"Griffin Compound Range","Vice City",""],
["shooting-range-010",33,437.5,469.3,"Griffin Maze Range","Vice City",""],
["shooting-range-011",33,438.5,470,"Griffin Loop Range","Vice City",""],
["shooting-range-012",33,439.2,470.4,"Griffin Hook Range","Vice City",""],
["shooting-range-013",33,439.1,471.8,"Griffin 3-Point Range","Vice City",""],
["shooting-range-014",33,439.6,473,"Griffin Shooting Range","Vice City",""],
["shooting-range-015",33,440.2,473.2,"Griffin Free Fire Range","Vice City",""],
["street-food-112",36,394.1,358.1,"Buck's Burgers","keys",""],
["street-food-113",36,394.4,358.6,"Boiled Peanuts Stand","keys",""],
["street-food-115",36,333.3,379.4,"Juice Stall","Port Gellhorn",""],
["street-food-117",36,559.4,422.8,"La Sombrilla - Washington Beach","Vice Beach",""],
["street-food-118",36,384.6,428.4,"Refreshments Stall","keys",""],
["street-food-119",36,565.2,431,"Basic Beach - Washington Beach","Vice Beach",""],
["street-food-120",36,502.9,443.2,"The Toss Spot - Decor District","Vice City",""],
["street-food-121",36,501.4,443.3,"Coffee Stall","Vice City",""],
["street-food-122",36,501.4,444,"Produce Stall","Vice City",""],
["street-food-123",36,503.2,444.6,"Bakery Stall","Vice City",""],
["street-food-125",36,578.5,449.9,"Juice Hut - Washington Beach","Vice Beach",""],
["street-food-126",36,504.6,454.5,"Sugar Hook'd","Vice City",""],
["street-food-127",36,580.4,463,"Y Hotel Beach Bar","Vice Beach",""],
["street-food-128",36,580.8,477.5,"Ocean Beach Refreshments","Vice Beach",""],
["street-food-129",36,559,485.2,"Plantfaced Vegan Burgers","Vice Beach",""],
["street-food-130",36,422.1,486.1,"Hernandez Produce","Vice City",""],
["street-food-131",36,426.2,487.4,"Boiled Peanuts Stand","Vice City",""],
["street-food-132",36,425.8,487.9,"Antonio Produce","Vice City",""],
["street-food-133",36,422.1,487.9,"Chicha's Cuban Cafe","Vice City",""],
["street-food-134",36,426.1,489.4,"Flea Market Fruit Stalls","Vice City",""],
["street-food-135",36,520.3,494.8,"Big City Coconuts - Waxman Island","Vice City",""],
["street-food-136",36,512.8,506.9,"Aficiona Dough","Vice City",""],
["street-food-137",36,511.7,508.9,"Lizzy's Glizzies","Vice City",""],
["street-food-138",36,578.9,510.4,"Ocean Beach Refreshments","Vice Beach",""],
["street-food-139",36,502.5,510.4,"Big City Coconuts","Vice City",""],
["street-food-140",36,501.2,510.7,"Bembe's Kitchen","Vice City",""],
["street-food-141",36,485.9,513.9,"Chihuahua Hotdogs - Downtown","Vice City",""],
["street-food-142",36,565.3,563.5,"Towels & Refreshments","vice",""],
["street-food-143",36,513.6,563.9,"Brodies Snack Bar - Catalan Key","Vice City",""],
["street-food-144",36,400.3,600.3,"Snappy's Meat Shack","Hamlet",""],
["street-food-145",36,419.8,613.6,"Tropical Juice Stand","Hamlet",""],
["street-food-148",36,441.2,620.7,"Chumbox Seafood","Hamlet",""],
["street-food-149",36,429.2,657.7,"Déjà Brew Coffee","Key Lento",""],
["street-food-150",36,429.6,658,"Under the Bun","Key Lento",""],
["towable-atm-001",62,312.5,389.8,"Towable ATM","Port Gellhorn",""],
["towable-atm-002",62,313.3,401.9,"Towable ATM","Port Gellhorn",""],
["towable-atm-003",62,486.7,423.3,"Towable ATM","vice",""],
["towable-atm-004",62,314,426.5,"Towable ATM","Port Gellhorn",""],
["towable-atm-005",62,555.2,435,"Towable ATM","Vice Beach",""],
["towable-atm-006",62,508.8,438.9,"Towable ATM","Vice City",""],
["towable-atm-007",62,502.3,439.6,"Towable ATM","Vice City",""],
["towable-atm-008",62,507.3,439.9,"Towable ATM","Vice City",""],
["towable-atm-009",62,559.2,444.1,"Towable ATM","Vice Beach",""],
["towable-atm-010",62,541.2,446.9,"Towable ATM","Vice Beach",""],
["towable-atm-011",62,506.4,447.5,"Towable ATM","Vice City",""],
["towable-atm-012",62,509.9,451.9,"Towable ATM","Vice City",""],
["towable-atm-013",62,559.2,454.9,"Towable ATM","Vice Beach",""],
["towable-atm-014",62,561.8,455.3,"Towable ATM","Vice Beach",""],
["towable-atm-016",62,558.1,457.3,"Towable ATM","Vice Beach",""],
["towable-atm-017",62,492.7,460.5,"Towable ATM","Vice City",""],
["towable-atm-018",62,498.6,461.2,"Towable ATM","Vice City",""],
["towable-atm-019",62,501.2,461.4,"Towable ATM","Vice City",""],
["towable-atm-021",62,481.7,462.5,"Towable ATM","Vice City",""],
["towable-atm-022",62,496.5,464.9,"Towable ATM","Vice City",""],
["towable-atm-023",62,411.4,467.1,"Towable ATM","vice",""],
["towable-atm-024",62,571.5,467.9,"Towable ATM","Vice Beach",""],
["towable-atm-025",62,565.8,469.9,"Towable ATM","Vice Beach",""],
["towable-atm-026",62,566.2,474.5,"Towable ATM","Vice Beach",""],
["towable-atm-027",62,489.9,475.7,"Towable ATM","Vice City",""],
["towable-atm-028",62,448.1,476.2,"Towable ATM","Vice City",""],
["towable-atm-029",62,565.3,477.8,"Towable ATM","Vice Beach",""],
["towable-atm-030",62,475.8,479.8,"Towable ATM","Vice City",""],
["towable-atm-031",62,469.7,480.4,"Towable ATM","Vice City",""],
["towable-atm-032",62,575.3,482.4,"Towable ATM","Vice Beach",""],
["towable-atm-033",62,499.2,484.6,"Towable ATM","Vice City",""],
["towable-atm-034",62,469.4,487,"Towable ATM","Vice City",""],
["towable-atm-035",62,563.8,487,"Towable ATM","Vice Beach",""],
["towable-atm-036",62,493.9,487.5,"Towable ATM","Vice City",""],
["towable-atm-037",62,489.8,488.9,"Towable ATM","Vice City",""],
["towable-atm-038",62,561.6,492.2,"Towable ATM","Vice Beach",""],
["towable-atm-039",62,554.6,496.2,"Towable ATM","Vice Beach",""],
["towable-atm-040",62,436.7,497.7,"Towable ATM","Vice City",""],
["towable-atm-041",62,562.2,499,"Towable ATM","Vice Beach",""],
["towable-atm-042",62,556.4,500.8,"Towable ATM","Vice Beach",""],
["towable-atm-044",62,496.3,501.2,"Towable ATM","Vice City",""],
["towable-atm-045",62,568.5,501.8,"Towable ATM","Vice Beach",""],
["towable-atm-046",62,501.7,504,"Towable ATM","Vice City",""],
["towable-atm-047",62,562.5,505.7,"Towable ATM","Vice Beach",""],
["towable-atm-048",62,494.8,505.8,"Towable ATM","Vice City",""],
["towable-atm-049",62,450.4,506.1,"Towable ATM","Vice City",""],
["towable-atm-050",62,569,506.5,"Towable ATM","Vice Beach",""],
["towable-atm-051",62,474.1,507.2,"Towable ATM","Vice City",""],
["towable-atm-052",62,486,509.8,"Towable ATM","Vice City",""],
["towable-atm-053",62,566.4,510.1,"Towable ATM","Vice Beach",""],
["towable-atm-055",62,564,510.9,"Towable ATM","Vice Beach",""],
["towable-atm-056",62,494.3,511.2,"Towable ATM","Vice City",""],
["towable-atm-057",62,509.7,512.5,"Towable ATM","Vice City",""],
["towable-atm-058",62,495.4,515,"Towable ATM","Vice City",""],
["towable-atm-059",62,483.9,515.4,"Towable ATM","Vice City",""],
["towable-atm-060",62,505.9,515.4,"Towable ATM","Vice City",""],
["towable-atm-061",62,484,516.6,"Towable ATM","Vice City",""],
["towable-atm-062",62,465.8,517,"Towable ATM","Vice City",""],
["towable-atm-063",62,488.6,517.6,"Towable ATM","Vice City",""],
["towable-atm-064",62,490.6,520.3,"Towable ATM","Vice City",""],
["towable-atm-065",62,495.1,522.5,"Towable ATM","Vice City",""],
["towable-atm-066",62,520.9,523.3,"Towable ATM","Vice City",""],
["towable-atm-067",62,525.5,524.6,"Towable ATM","vice",""],
["towable-atm-068",62,533.3,526.9,"Towable ATM","vice",""],
["towable-atm-069",62,494.4,527.4,"Towable ATM","Vice City",""],
["towable-atm-070",62,485.1,528,"Towable ATM","Vice City",""],
["towable-atm-071",62,498.6,528.4,"Towable ATM","Vice City",""],
["towable-atm-072",62,486.7,528.8,"Towable ATM","Vice City",""],
["towable-atm-073",62,498.6,530.8,"Towable ATM","Vice City",""],
["towable-atm-074",62,490.1,531,"Towable ATM","Vice City",""],
["towable-atm-075",62,486.8,532,"Towable ATM","Vice City",""],
["towable-atm-076",62,472.3,533.8,"Towable ATM","Vice City",""],
["towable-atm-077",62,491.5,536.7,"Towable ATM","Vice City",""],
["towable-atm-078",62,471.1,539.1,"Towable ATM","Vice City",""],
["towable-atm-079",62,486.4,542.6,"Towable ATM","Vice City",""],
["towable-atm-081",62,502.4,544.2,"Towable ATM","Vice City",""],
["towable-atm-082",62,482.6,546.4,"Towable ATM","Vice City",""],
["towable-atm-083",62,486.6,551,"Towable ATM","Vice City",""],
["towable-atm-084",62,485.5,553.7,"Towable ATM","Vice City",""],
["towable-atm-085",62,479,558.1,"Towable ATM","Vice City",""],
["towable-atm-087",62,458.8,567.7,"Towable ATM","Vice City",""],
["towable-atm-088",62,471,568.2,"Towable ATM","Vice City",""],
["towable-atm-089",62,473.5,571,"Towable ATM","Vice City",""],
["towable-atm-090",62,460,577,"Towable ATM","Vice City",""],
["towable-atm-091",62,456.8,580.9,"Towable ATM","Vice City",""],
["towable-atm-092",62,451,589,"Towable ATM","Vice City",""],
["towable-atm-093",62,430.9,611.8,"Towable ATM","Hamlet",""],
["towable-atm-094",62,442.7,613.2,"Towable ATM","Hamlet",""],
["towable-atm-095",62,432.6,615.8,"Towable ATM","Hamlet",""],
["towable-atm-096",62,446.2,683,"Towable ATM","Key Lento",""],
["towable-atm-097",62,445.6,684.4,"Towable ATM","Key Lento",""],
["towable-atm-098",62,427.8,704.3,"Towable ATM","Key Lento",""],
["towable-atm-099",62,312.3,711.8,"Towable ATM","hamlet",""],
["under-the-bridge-001",49,449,271,"Under the Bridge: Macalister River North","gellhorn",""],
["under-the-bridge-002",49,462,277.5,"Under the Bridge: Interstate 297 Overpass","vice",""],
["under-the-bridge-003",49,389.1,277.7,"Under the Bridge: West Moreau Overpass","keys",""],
["under-the-bridge-004",49,434.9,278,"Under the Bridge: Macalister River Central","gellhorn",""],
["under-the-bridge-005",49,373.2,280,"Under the Bridge: West Moreau Railroad North","keys",""],
["under-the-bridge-006",49,404.3,280.3,"Under the Bridge: Macalister Gold Mine","gellhorn",""],
["under-the-bridge-007",49,429.4,280.4,"North Kalaga Bridge","kalaga",""],
["under-the-bridge-008",49,473.4,282.8,"Under the Bridge: East Lummox County Overpass","lummox",""],
["under-the-bridge-009",49,374.7,285.7,"Under the Bridge: West Moreau Railroad South","keys",""],
["under-the-bridge-010",49,375,287.4,"Under the Bridge: West Kalaga Overpass North","kalaga",""],
["under-the-bridge-011",49,375.6,289.1,"Under the Bridge: West Kalaga Overpass South","kalaga",""],
["under-the-bridge-012",49,426,292.4,"Under the Bridge: Kalaga River South","kalaga",""],
["under-the-bridge-013",49,473.2,296.1,"Under the Bridge: Tallaloko River","vice",""],
["under-the-bridge-014",49,421.6,299.2,"Under the Bridge: Kalaga Reservoir","kalaga",""],
["under-the-bridge-015",49,478.9,299.8,"Under the Bridge: Millport Overpass","gellhorn",""],
["under-the-bridge-016",49,432.8,303.8,"Under the Bridge: South Kalaga Overpass","kalaga",""],
["under-the-bridge-017",49,468.8,318.6,"Under the Bridge: North Leonard County Overpass","leonard",""],
["under-the-bridge-018",49,457.5,320.4,"Under the Bridge: North Leonard County Railway","leonard",""],
["under-the-bridge-019",49,351.9,323,"Under the Bridge: West Kalaga Overpass West","kalaga",""],
["under-the-bridge-020",49,386.9,328.3,"Under the Bridge: North Kelly County Overpass West","kelly",""],
["under-the-bridge-021",49,497.6,332.4,"Under the Bridge: Richard Barebone Overpass East","vice",""],
["under-the-bridge-022",49,496.7,333.5,"Under the Bridge: Richard Barebone Overpass West","vice",""],
["under-the-bridge-023",49,425.9,334.7,"Under the Bridge: North Leonard County Overpass North","leonard",""],
["under-the-bridge-024",49,426.8,336.2,"Under the Bridge: Kalaga River","kalaga",""],
["under-the-bridge-025",49,310.2,344.7,"Under the Bridge: Draper Island East","Port Gellhorn",""],
["under-the-bridge-026",49,430.5,345,"Under the Bridge: Kalaga River Railroad","Ambrosia",""],
["under-the-bridge-027",49,432.9,346.9,"Under the Bridge: Kalaga River Mouth","Ambrosia",""],
["under-the-bridge-028",49,426.8,350.1,"Under the Bridge: North Kelly County Overpass East","Ambrosia",""],
["under-the-bridge-029",49,397.5,352.1,"Under the Bridge: Saputka River Railroad East","keys",""],
["under-the-bridge-030",49,504.4,352.6,"Under the Bridge: Waning Sands Railroad","vice",""],
["under-the-bridge-031",49,354,352.8,"Under the Bridge: Providence Canyon Railroad","keys",""],
["under-the-bridge-032",49,506.6,353,"Under the Bridge: Waning Sands Overpass","vice",""],
["under-the-bridge-033",49,512.6,353.1,"Under the Bridge: Leith River North","vice",""],
["under-the-bridge-034",49,314.3,355.9,"Under the Bridge: Saputka River Railroad North","Port Gellhorn",""],
["under-the-bridge-035",49,307.9,356.9,"Draper Island Bridge","Port Gellhorn",""],
["under-the-bridge-036",49,403.4,358,"Under the Bridge: North Frogswater Railroad","vice",""],
["under-the-bridge-037",49,321.3,359.6,"Under the Bridge: Saputka River West","Port Gellhorn",""],
["under-the-bridge-038",49,327.8,359.8,"Under the Bridge: Saputka River","Port Gellhorn",""],
["under-the-bridge-039",49,316.5,359.8,"Under the Bridge: Saputka River Railroad West","Port Gellhorn",""],
["under-the-bridge-040",49,426,360.3,"Under the Bridge: Saputka River Mouth","Ambrosia",""],
["under-the-bridge-041",49,472.3,367.7,"Under the Bridge: Tybee Channel North","Waning Sands",""],
["under-the-bridge-042",49,473.5,368,"Under the Bridge: Tybee Channel Railroad North","Waning Sands",""],
["under-the-bridge-043",49,301.6,369.5,"Under the Bridge: Draper Island South","Port Gellhorn",""],
["under-the-bridge-044",49,345.1,370,"Under the Bridge: Saputka River Railroad","keys",""],
["under-the-bridge-045",49,354.5,370,"Under the Bridge: Saputka River East","keys",""],
["under-the-bridge-046",49,290,376.8,"Gowing Railroad Bridge","Port Gellhorn",""],
["under-the-bridge-047",49,348,377.4,"Under the Bridge: Kelly River North","keys",""],
["under-the-bridge-048",49,519,379.5,"Under the Bridge: Leith River Central","Waning Sands",""],
["under-the-bridge-049",49,521.6,385.1,"Under the Bridge: Leith River South","Waning Sands",""],
["under-the-bridge-050",49,491.2,385.3,"Under the Bridge: Tybee Channel Central","Waning Sands",""],
["under-the-bridge-051",49,516.5,387.5,"Under the Bridge: Waning Sands Central","Waning Sands",""],
["under-the-bridge-052",49,353.9,389.4,"Graffiti Bridge","keys",""],
["under-the-bridge-053",49,435.1,391.2,"Under the Bridge: Allied Crystal Pipeline","Ambrosia",""],
["under-the-bridge-054",49,444.2,392.4,"Under the Bridge: Belville Canal North","Ambrosia",""],
["under-the-bridge-055",49,496.9,393.2,"Under the Bridge: West Mall Drive","Waning Sands",""],
["under-the-bridge-056",49,444.1,395.2,"Under the Bridge: Belville Canal Railroad","Ambrosia",""],
["under-the-bridge-057",49,436.1,395.4,"Under the Bridge: Ambrosia East Railroad North","Ambrosia",""],
["under-the-bridge-058",49,370.7,396.9,"Under the Bridge: Kelly River South","Ambrosia",""],
["under-the-bridge-059",49,504.4,402.4,"Under the Bridge: Tybee Channel Railroad South","Waning Sands",""],
["under-the-bridge-060",49,506.4,404.1,"Evergreen Mall Bridge","Waning Sands",""],
["under-the-bridge-061",49,348.4,406.9,"Under the Bridge: North Gellhorn Overpass","gellhorn",""],
["under-the-bridge-062",49,540.3,410.4,"Under the Bridge: Flamingo Parkway North","Vice Beach",""],
["under-the-bridge-063",49,500.9,412.2,"Under the Bridge: Belville North Railroad","Waning Sands",""],
["under-the-bridge-064",49,516.5,413.6,"Under the Bridge: Tybee Channel South","Waning Sands",""],
["under-the-bridge-065",49,518.3,415.2,"Under the Bridge: Tybee Channel Mouth East","Waning Sands",""],
["under-the-bridge-066",49,523.7,418.4,"Under the Bridge: Atlantic Causeway","Vice Beach",""],
["under-the-bridge-067",49,414.9,419.2,"Under the Bridge: Kelly River Railroad West","Ambrosia",""],
["under-the-bridge-068",49,425.6,419.6,"Under the Bridge: Leonida Canal North","Ambrosia",""],
["under-the-bridge-069",49,417.6,419.9,"Under the Bridge: Kelly River Railroad East","Ambrosia",""],
["under-the-bridge-070",49,444.7,420.7,"Under the Bridge: Belville Canal South","Ambrosia",""],
["under-the-bridge-071",49,533.8,421.1,"Delamore Bridge","Vice Beach",""],
["under-the-bridge-072",49,500.9,422.2,"Under the Bridge: Belville East Railroad","Vice City",""],
["under-the-bridge-073",49,545.4,422.6,"Under the Bridge: Tidal Avenue","Vice Beach",""],
["under-the-bridge-074",49,550,423.2,"Under the Bridge: Flamingo Parkway South","Vice Beach",""],
["under-the-bridge-075",49,425.6,425.1,"Under the Bridge: Leonida Canal","Ambrosia",""],
["under-the-bridge-076",49,511.9,425.2,"Under the Bridge: Belville East Overpass","Vice City",""],
["under-the-bridge-077",49,429.5,425.4,"Under the Bridge: Ambrosia East Railroad South","Ambrosia",""],
["under-the-bridge-078",49,446.6,425.6,"Under the Bridge: County Route 62","Ambrosia",""],
["under-the-bridge-079",49,330.2,426.4,"Under the Bridge: Raceway Overpass East","Port Gellhorn",""],
["under-the-bridge-080",49,546.7,427.6,"Under the Bridge: Atlantic Avenue","Vice Beach",""],
["under-the-bridge-081",49,315.3,432.6,"Under the Bridge: Gellhorn International Raceway","Port Gellhorn",""],
["under-the-bridge-082",49,306.5,433.7,"Raceway Paddock Bridge","Port Gellhorn",""],
["under-the-bridge-083",49,545.4,435.7,"Oleander Bridge","Vice Beach",""],
["under-the-bridge-084",49,509.7,436.6,"Under the Bridge: Catalan Boulevard","Vice City",""],
["under-the-bridge-085",49,552,436.7,"Under the Bridge: Mariposa Avenue","Vice Beach",""],
["under-the-bridge-086",49,488.8,436.8,"Under the Bridge: Belville Town Overpass","Vice City",""],
["under-the-bridge-087",49,498.3,438.7,"Under the Bridge: Del Rio Boulevard","Vice City",""],
["under-the-bridge-088",49,472.9,439.9,"Under the Bridge: Caledonia Boulevard","gellhorn",""],
["under-the-bridge-089",49,429.5,441.8,"Under the Bridge: South Leonard County Railroad North","Ambrosia",""],
["under-the-bridge-090",49,425.5,442,"Under the Bridge: Leonida Canal South","vice",""],
["under-the-bridge-091",49,491.2,443.1,"S-17 Canal Drawbridge North","Vice City",""],
["under-the-bridge-092",49,562.3,444.8,"Under the Bridge: Vineyard Drive East","Vice Beach",""],
["under-the-bridge-093",49,486.5,445.7,"Under the Bridge: Belville Canal East","Vice City",""],
["under-the-bridge-094",49,314,446.4,"Under the Bridge: Raceway Overpass North","Port Gellhorn",""],
["under-the-bridge-095",49,307.4,446.8,"Under the Bridge: Raceway Parking","Port Gellhorn",""],
["under-the-bridge-096",49,555.1,448.3,"Under the Bridge: Vineyard Drive West","Vice Beach",""],
["under-the-bridge-097",49,565.8,448.7,"Bonita Court Footbridge","Vice Beach",""],
["under-the-bridge-098",49,529.4,450.3,"Under the Bridge: Washington Beach West","Vice Beach",""],
["under-the-bridge-099",49,429.7,450.6,"Under the Bridge: South Leonard County Railroad South","leonard",""],
["under-the-bridge-100",49,561.8,451.7,"Under the Bridge: Oleander Boulevard","Vice Beach",""],
["under-the-bridge-101",49,289.8,453.3,"Under the Bridge: Gellhorn Rally X","gellhorn",""],
["under-the-bridge-102",49,555.2,456,"Under the Bridge: Ajax Gym / Lawton Theater","Vice Beach",""],
["under-the-bridge-103",49,482.9,456.2,"S-17 Canal Drawbridge Central","Vice City",""],
["under-the-bridge-104",49,372.7,458.8,"Under the Bridge: Buckskin Swamp Channels","grassrivers",""],
["under-the-bridge-105",49,425.4,458.9,"Under the Bridge: Leonida Canal Railroad","vice",""],
["under-the-bridge-106",49,567.7,459.6,"Washington Beach Footbridge","Vice Beach",""],
["under-the-bridge-107",49,292.8,461.3,"Under the Bridge: Raceway Stands","hamlet",""],
["under-the-bridge-108",49,474.3,462.1,"S-17 Canal Drawbridge South","Vice City",""],
["under-the-bridge-109",49,303.5,462.9,"Under the Bridge: Xero Billboard","hamlet",""],
["under-the-bridge-110",49,312.7,463,"Under the Bridge: Raceway Overpass Central","hamlet",""],
["under-the-bridge-111",49,317.2,463.1,"Under the Bridge: Chepalle Billboard","hamlet",""],
["under-the-bridge-112",49,425.5,465.5,"Under the Bridge: Leonida Canal Southwest","vice",""],
["under-the-bridge-113",49,551.2,466.4,"Casanova Island Bridge","Vice Beach",""],
["under-the-bridge-114",49,426.7,471.1,"Under the Bridge: Leonida Canal Southeast","vice",""],
["under-the-bridge-115",49,448.5,472.4,"Under the Bridge: Balsero Overpass East","Vice City",""],
["under-the-bridge-116",49,313.2,473.4,"Under the Bridge: Raceway Overpass South","hamlet",""],
["under-the-bridge-117",49,433.5,477.9,"Under the Bridge: Leonida Power and Light","Vice City",""],
["under-the-bridge-118",49,449.9,478,"Under the Bridge: RON Gas - Balsero","Vice City",""],
["under-the-bridge-120",49,453,480.4,"Under the Bridge: Fleeca Field Stadium","Vice City",""],
["under-the-bridge-121",49,419.1,480.9,"Under the Bridge: Balsero Overpass North","Vice City",""],
["under-the-bridge-122",49,438.5,481,"S-17 Canal Swing Bridge","Vice City",""],
["under-the-bridge-123",49,408.2,483.3,"Under the Bridge: Buckskin Swamp Southeast","Vice City",""],
["under-the-bridge-124",49,360.4,483.9,"Under the Bridge: Buckskin Swamp Southwest","grassrivers",""],
["under-the-bridge-125",49,434.4,484,"Under the Bridge: Omega Parkway","Vice City",""],
["under-the-bridge-126",49,421.1,485.5,"Under the Bridge: Tisha-Wocka Flea Market East","Vice City",""],
["under-the-bridge-127",49,419.9,485.6,"Under the Bridge: Tisha-Wocka Flea Market Central","Vice City",""],
["under-the-bridge-128",49,419,485.8,"Under the Bridge: Tish-Wocka Flea Market West","Vice City",""],
["under-the-bridge-129",49,416.5,486,"Under the Bridge: Balsero Overpass Central","Vice City",""],
["under-the-bridge-130",49,415.3,486.3,"Under the Bridge: Balsero Overpass West","Vice City",""],
["under-the-bridge-131",49,298.6,488.7,"Under the Bridge: Capri Bay Railroad","Capri",""],
["under-the-bridge-132",49,430.2,488.9,"Under the Bridge: Leonida Auto World","Vice City",""],
["under-the-bridge-133",49,327.8,492.9,"Under the Bridge: South Kelly County Overpass","Capri",""],
["under-the-bridge-134",49,289.2,493.9,"Under the Bridge: Capri Island","Capri",""],
["under-the-bridge-135",49,511.3,495.4,"Under the Bridge: Macalister Causeway","Vice City",""],
["under-the-bridge-136",49,466.1,496.5,"Under the Bridge: Vice River North","Vice City",""],
["under-the-bridge-137",49,423.1,496.5,"Tisha-Wocka Flea Market Bridge","Vice City",""],
["under-the-bridge-138",49,396.5,497.3,"Under the Bridge: Muspachee River East","keys",""],
["under-the-bridge-139",49,321,499.9,"Emerald Bridge","Capri",""],
["under-the-bridge-140",49,360.8,502,"Under the Bridge: Muspachee River West","keys",""],
["under-the-bridge-141",49,396.1,502,"Under the Bridge: Cargo Road","keys",""],
["under-the-bridge-142",49,427.7,505,"Under the Bridge: Salton Overpass","Vice City",""],
["under-the-bridge-143",49,420.1,505.7,"Under the Bridge: West Vice-Dale County North","Vice City",""],
["under-the-bridge-144",49,416.1,505.8,"Under the Bridge: West Vice-Dale County Northeast","vice",""],
["under-the-bridge-145",49,533.1,506,"Under the Bridge: Starfish Island","Vice City",""],
["under-the-bridge-146",49,419.9,507.3,"Under the Bridge: West Vice-Dale County South","vice",""],
["under-the-bridge-147",49,549.9,508.9,"Under the Bridge: Waxman Island East","Vice Beach",""],
["under-the-bridge-148",49,467.9,510.1,"Under the Bridge: Vice River South","Vice City",""],
["under-the-bridge-149",49,355,511.3,"Under the Bridge: Terrapin Road","keys",""],
["under-the-bridge-150",49,473.4,520.8,"Under the Bridge: West Royale Street","Vice City",""],
["under-the-bridge-151",49,315.5,524.3,"Under the Bridge: Nehrling River Railroad","Capri",""],
["under-the-bridge-152",49,312,525.9,"Under the Bridge: Nehrling River West","Capri",""],
["under-the-bridge-153",49,511.9,527.5,"Port VC Bridge","Vice City",""],
["under-the-bridge-154",49,322.4,528.2,"Under the Bridge: Nehrling River East","Capri",""],
["under-the-bridge-155",49,380.6,529.6,"Under the Bridge: Caprice City Canal","Vice City",""],
["under-the-bridge-156",49,496.3,533.1,"Under the Bridge: Downtown Southeast","Vice City",""],
["under-the-bridge-157",49,488.7,533.9,"Under the Bridge: Downtown Southwest","Vice City",""],
["under-the-bridge-158",49,310.8,538.2,"Under the Bridge: Bobcat Key North","Capri",""],
["under-the-bridge-159",49,537.9,542.6,"Under the Bridge: Gloriana Key North","Gloriana Key",""],
["under-the-bridge-160",49,372.1,543.3,"Under the Bridge: Breakwater Quarry","keys",""],
["under-the-bridge-161",49,497.3,546,"Tequesta Bridge","Vice City",""],
["under-the-bridge-162",49,408.6,549,"Under the Bridge: Seabell Avenue","vice",""],
["under-the-bridge-163",49,338.7,552.8,"Under the Bridge: North Mariana County Railroad West","mariana",""],
["under-the-bridge-164",49,520.1,559.4,"Under the Bridge: Catalan Key East","Gloriana Key",""],
["under-the-bridge-165",49,385.4,563.6,"Under the Bridge: Goliath Global Quarry","keys",""],
["under-the-bridge-166",49,490.6,565.2,"Under the Bridge: Catalan Key West","Vice City",""],
["under-the-bridge-167",49,441.5,570.9,"Under the Bridge: Fuzzard Drain Canal Railroad East","Vice City",""],
["under-the-bridge-168",49,414.1,572.1,"Under the Bridge: Bluegrass North","vice",""],
["under-the-bridge-169",49,375.3,572.7,"SND Station Footbridge","Watson Bay",""],
["under-the-bridge-170",49,444.2,573.6,"Under the Bridge: Southside West","Vice City",""],
["under-the-bridge-171",49,424.6,575.2,"Bluegrass Railroad Bridge","vice",""],
["under-the-bridge-172",49,518,575.8,"Under the Bridge: Gloriana Key West","Gloriana Key",""],
["under-the-bridge-173",49,424.9,576.6,"Under the Bridge: Fuzzard Drain Canal","vice",""],
["under-the-bridge-174",49,410.2,578.8,"Under the Bridge: Fuzzard Drain Canal Railroad West","vice",""],
["under-the-bridge-175",49,394.2,581.8,"Under the Bridge: North Mariana County Railroad Southeast","Watson Bay",""],
["under-the-bridge-176",49,388.5,582.1,"Under the Bridge: North Mariana County Railroad Southwest","Watson Bay",""],
["under-the-bridge-177",49,323.1,584.3,"Under the Bridge: Bobcat Key Central","Watson Bay",""],
["under-the-bridge-178",49,386.7,584.7,"Under the Bridge: North Mariana County Overpass","Watson Bay",""],
["under-the-bridge-179",49,412.9,586.6,"Under the Bridge: Bluegrass South","Hamlet",""],
["under-the-bridge-180",49,450.9,595.4,"Under the Bridge: South Vice-Dale County Overpass","Vice City",""],
["under-the-bridge-181",49,356.8,598,"Under the Bridge: North Watson Bay","Watson Bay",""],
["under-the-bridge-182",49,388.9,599.7,"Under the Bridge: East Big Pine","Watson Bay",""],
["under-the-bridge-183",49,409.3,600.3,"Under the Bridge: Pelican River","Hamlet",""],
["under-the-bridge-184",49,498.9,602.4,"Under the Bridge: Catalan Key South","keys",""],
["under-the-bridge-185",49,354.3,603.9,"Under the Bridge: Gavin's Creek West","Watson Bay",""],
["under-the-bridge-186",49,344.4,606.6,"Under the Bridge: Bobcat Key South","Watson Bay",""],
["under-the-bridge-187",49,404.7,608.9,"Under the Bridge: Atlee River","Hamlet",""],
["under-the-bridge-188",49,446.9,609.9,"Under the Bridge: Emory Avenue","Hamlet",""],
["under-the-bridge-189",49,370.2,611.2,"Under the Bridge: Gavin's Creek East","Watson Bay",""],
["under-the-bridge-190",49,388.6,611.3,"Under the Bridge: East Watson Bay","vice",""],
["under-the-bridge-191",49,491.7,613.7,"Under the Bridge: North Isla Maldia","vice",""],
["under-the-bridge-192",49,381.4,614.3,"Under the Bridge: Watson Bay","Watson Bay",""],
["under-the-bridge-193",49,435.3,622,"Under the Bridge: Hamlet Overpass","Hamlet",""],
["under-the-bridge-194",49,445.7,622.1,"Under the Bridge: Bright Maw Pass","Hamlet",""],
["under-the-bridge-195",49,484.5,631.5,"Under the Bridge: Isla Maldia","vice",""],
["under-the-bridge-196",49,465.9,653.6,"Under the Bridge: South Isla Maldia","vice",""],
["under-the-bridge-197",49,440,660.2,"Under the Bridge: Lento Causeway","Key Lento",""],
["under-the-bridge-198",49,416.6,671.1,"Old Fort Road Bridge","vice",""],
["under-the-bridge-199",49,456.3,672.8,"Under the Bridge: North Key Lento","Key Lento",""],
["under-the-bridge-200",49,334.2,729.9,"Under the Bridge: Permit Causeway","hamlet",""],
["under-the-bridge-201",49,393.8,730.9,"Under the Bridge: Keylime Causeway","Key Lento",""],
["under-the-bridge-202",49,331.1,734.4,"Saltrock Bridge","hamlet",""],
["vehicle-rental-001",18,387.5,360.5,"Thrillbilly Mud Club Rentals","keys",""],
["vehicle-rental-002",18,499,456.3,"Stockyard Speedshop Rentals","Vice City",""],
["waink-landmark-001",64,401,257.2,"Outlaw's Cabin","vice",""],
["waink-landmark-002",64,382.9,257.6,"Bonanza Giant","keys",""],
["waink-landmark-003",64,384.7,281,"Lawton Co. Paper Mill","keys",""],
["waink-landmark-004",64,434.5,291.6,"Tallaloko Amphitheater","vice",""],
["waink-landmark-005",64,383.8,311.2,"Kalaga Lookout","kalaga",""],
["waink-landmark-006",64,379,313.7,"Grayson Cairns","keys",""],
["waink-landmark-008",64,373.7,344.5,"Hoffman Observatory","keys",""],
["waink-landmark-009",64,516.2,346.4,"Unidentified Building","vice",""],
["waink-landmark-010",64,329.8,347.3,"Farmer Scrumpy's Apple Orchard","Port Gellhorn",""],
["waink-landmark-011",64,407,379.4,"Old Goliath","Ambrosia",""],
["waink-landmark-012",64,354.3,406.2,"Howe Dairy Farm's Big Udder","keys",""],
["waink-landmark-013",64,277.1,410.7,"Wild Hog Point Radar Base","Port Gellhorn",""],
["waink-landmark-014",64,307.9,410.9,"Gellhorn Fun Fair","Port Gellhorn",""],
["waink-landmark-015",64,389.8,419.3,"Tucker's Citrus Farms Water Tower","keys",""],
["waink-landmark-016",64,381.3,429.8,"Sky Ride","keys",""],
["waink-landmark-018",64,500.7,497.1,"Sahara Arena","Vice City",""],
["waink-landmark-019",64,512.9,508,"Dock Ring","Vice City",""],
["waink-landmark-021",64,501.8,522.2,"Downtown Periscope","Vice City",""],
["waink-landmark-023",64,262.6,527.6,"Belpoint Lighthouse","",""],
["waink-landmark-024",64,530.8,569.7,"Aqua Stadium","Gloriana Key",""],
["waink-landmark-025",64,504,571.9,"Courtland Park Stadium","Vice City",""],
["waink-landmark-026",64,307.4,587,"Bobcat Key Experimental Home","hamlet",""],
["waink-landmark-027",64,394.9,596.8,"Pelican valley Observation Tower","Watson Bay",""],
["waink-landmark-028",64,429.3,700.6,"Badger R&D Tower","Key Lento",""],
["waink-landmark-029",64,338.4,722,"Derelict Spy Vessel","hamlet",""],
["waink-landmark-030",64,259.3,724.7,"Riquezas Keys Radome","keys",""],
["waink-sculpture-001",65,429.1,276.3,"Junkyard T-Rex","vice",""],
["waink-sculpture-002",65,360.6,291.3,"Chariot to Valhalla","keys",""],
["waink-sculpture-003",65,482.5,297.9,"Mother Rushwood","vice",""],
["waink-sculpture-004",65,328.5,338.5,"Monument of Leonidan Supremacy","hamlet",""],
["waink-sculpture-005",65,360.8,376,"Thrillbilly Mascot","keys",""],
["waink-sculpture-006",65,326.8,399.8,"Monument of Leonida","Port Gellhorn",""],
["waink-sculpture-007",65,552.4,426.1,"Neptune Rises","Vice Beach",""],
["waink-sculpture-008",65,508.7,448.8,"Gimme All Your Oil","Vice City",""],
["waink-sculpture-009",65,574.2,463.2,"Princess Robot Bubblegum Statue","Vice Beach",""],
["waink-sculpture-010",65,505.40625,460.65625,"Catalan Blvd Garden","Vice City",""],
["waink-sculpture-011",65,569.5,466.8,"Vice Museum of Art Sculpture","Vice Beach",""],
["waink-sculpture-012",65,382.6,475.7,"Buckskin Swamp Totem","grassrivers",""],
["waink-sculpture-013",65,537.1,482.9,"Blanco Memorial","vice",""],
["waink-sculpture-014",65,509.2,490.5,"Flam Gummies","Vice City",""],
["waink-sculpture-015",65,304.7,499.7,"The Grand Turkey of Capri","Capri",""],
["waink-sculpture-016",65,561.2,522,"Large Lure","Vice Beach",""],
["waink-sculpture-017",65,500.3,524.1,"Leonida Snow","Vice City",""],
["waink-sculpture-018",65,488.6,539.2,"Pixel Fountain","Vice City",""],
["waink-sculpture-019",65,475.8,572,"Colossus","Vice City",""],
["waink-sculpture-020",65,466.4,658.6,"Triangler Sculpture","Key Lento",""],
["waink-sculpture-021",65,427.6,659.6,"Grassrivers Visitor Center Status","Key Lento",""],
["waink-sculpture-023",65,406,726.2,"Fatal Incursion Plaque","Key Lento",""],
["meteorite-006",54,414.8,316.7,"Meteorite Fragment","vice",""],
["meteorite-007",54,338.9,721.5,"Meteorite Fragment","hamlet",""],
["fire-station-005",2,411.7,607.2,"Hamlet City Fire Rescue Dept","Hamlet",""],
["meteorite-008",54,371.8,744.6,"Meteorite Fragment","keys",""],
["meteorite-009",54,305.2,693.7,"Meteorite Fragment","hamlet",""],
["book-swap-009",58,345,404.8,"Book: Children of Wizard Wang","Port Gellhorn",""],
["fire-station-006",2,450.8,675.8,"Key Lento Fire Dept","Key Lento",""],
["meteorite-010",54,371.1,655.7,"Meteorite","keys",""],
["meteorite-011",54,322.5,665.5,"Meteorite (Dudz Island)","hamlet",""],
["magazine-030",58,432.2,695.7,"The Cowboy's Prayer","Key Lento",""],
["fire-station-007",2,529.6,530.2,"Vice-Dale County Fire Rescue Station 35","vice",""],
["fire-station-008",2,413.5,530.4,"Vice-Dale Fire Rescue (VCIA)","vice",""],
["police-station-007",1,292.3,505.8,"Capri Police Station","Capri",""],
["police-station-008",1,429.3,622.3,"Hamlet Police Station","Hamlet",""],
["fire-station-009",2,317.4,416.9,"Kelly County Fire Rescue Station 7","Port Gellhorn",""],
["magazine-032",58,316.5,715.4,"Remote Strike (Book)","hamlet",""],
["waink-curiosity-036",66,338.4,722.3,"Dilapidated Spy Ship","hamlet",""],
["meteorite-012",54,331.9,706.3,"Meteorite Fragment","hamlet",""],
["fire-station-010",2,568.2,545,"Dalton Island Fire Station","vice",""],
["meteorite-013",54,321.1,715,"Meteorite Fragment","hamlet",""],
["fire-station-011",2,559.1,460,"Vice Beach Fire Department","Vice Beach",""],
["meteorite-014",54,269.7,701,"Meteorite Fragment","",""],
["magazine-037",58,313.8,425.8,"11:59","Port Gellhorn",""],
["magazine-035",58,314.7,716.5,"Orca: A Whole Different Animal","hamlet",""],
["hunting-001",51,408.7,669.7,"Pelican Valley Hunting Spot","vice",""],
["hunting-002",51,381,595,"Grassrivers Hunting Spot","Watson Bay",""],
["hunting-003",51,355.5,567,"Big Pine Hunting Spot","keys",""],
["hunting-004",51,318.1,579.3,"Bobcat Key Hunting Spot","Watson Bay",""],
["comics-002",59,429.3,642.1,"Un Extraño Rescate","Hamlet",""],
["magazine-039",58,300.8,392.9,"Dicked Down in Deep Space","Port Gellhorn",""],
["magazine-042",60,313.8,375.5,"Tattoo Magazine: Circles of Hell Skull","Port Gellhorn",""],
["magazine-043",58,450,678.8,"RX Men","Key Lento",""],
["police-station-009",1,466.2,422.7,"Belville Police Station","vice",""],
["police-station-010",1,356.2,617.4,"Watson Bay Police Station","Watson Bay",""],
["meteorite-015",54,426.1,234.1,"Meteorite Fragment","vice",""],
["police-station-011",1,487.6,487.4,"Vice-Dale Police Department","Vice City",""],
["police-station-013",1,387.6,588.2,"Police Station","Watson Bay",""],
["police-station-014",1,433.3,263.8,"Police Station","vice",""],
["meteorite-016",54,355,298.8,"Meteorite Fragment","keys",""],
["police-station-012",1,555.3,431.2,"Police Station","Vice Beach",""],
["police-station-015",1,549.5,459,"Police Station","Vice Beach",""],
["magazine-044",60,228.2,455.2,"Tattoo Magazine: Hovercraft","",""],
["landmark-042",66,519.6,497.7,"Wildland Zoo","Vice City",""],
["hospital-004",0,467.8,422.1,"Belville Hospital","vice",""],
["fire-station-012",2,440.8,391.2,"Ambrosia Fire Station","Ambrosia",""],
["fire-station-013",2,309.8,508.5,"City of Capri Fire Department","Capri",""],
["fire-station-014",2,436.3,264.3,"Lummox Fire Station","lummox",""],
["meteorite-017",54,377.2,307,"Meteorite Fragment","keys",""],
["landmark-043",66,401.6,600.8,"Marshland Animal Park","Hamlet",""],
["magazine-046",58,458,498.9,"Remote Strike (Book)","Vice City",""],
["city-town-002",67,558.5625,485.28125,"Vice Beach","Vice Beach",""],
["city-town-003",67,533.25,557,"Gloriana Key","Gloriana Key",""],
["city-town-004",67,421.375,610.625,"Hamlet","Hamlet",""],
["city-town-005",67,289.25,506.78125,"Capri","Capri",""],
["city-town-007",67,358.875,619.5,"Watson Bay","Watson Bay",""],
["city-town-008",67,305.75,379.8125,"Port Gellhorn","Port Gellhorn",""],
["city-town-009",67,415.75,380.75,"Ambrosia","Ambrosia",""],
["city-town-010",67,503.125,387.375,"Waning Sands","Waning Sands",""],
["meteorite-018",54,404.28125,313.5,"Meteorite Fragment","vice",""],
["hunting-005",51,333.25,461.125,"Gellhorn Hunting Spot","gellhorn",""],
["hidden-package-043",30,339.53125,698.875,"Aviator Sunglasses","hamlet",""],
["car-meet-001",19,473.1875,528.25,"Car Meet","Vice City",""],
["helipad-001",25,420,373,"Ambrosia Medical Center Helipad","Ambrosia",""],
["meteorite-019",54,434.3125,291.75,"Meteorite Fragment","vice",""],
["meteorite-020",54,312.53125,490.28125,"Meteorite Fragment","Capri",""],
["meteorite-021",54,370.8125,428.78125,"Meteorite Fragments (Selkie Hole)","keys",""],
["meteorite-022",54,287.59375,478.9375,"Meteorite Fragment","Capri",""],
["meteorite-024",54,286.09375,465.5,"Meteorite Fragment (beached whale)","hamlet",""],
["meteorite-025",54,282,459.46875,"Meteorite Fragment","hamlet",""],
["meteorite-026",54,268.375,451.75,"Meteorite Fragment","",""],
["meditation-001",53,393.03125,460.84375,"Swamp Meditation","",""],
["meditation-003",53,239.90625,478.03125,"Smooth Sand Meditation","",""],
["meditation-004",53,377.59375,447.625,"Worn Stone Meditation","",""],
["meditation-005",53,350.78125,352.40625,"Red Rocks Meditation","",""],
["meditation-006",53,385,280.4375,"Water Wheel Meditation","",""],
["meditation-007",53,416.34375,288.65625,"Jutting Cliff Meditation","",""],
["meditation-008",53,441.5625,273.03125,"Waterfall Meditation","",""],
["meditation-009",53,523.46875,355.0625,"Seaside Meditation","",""],
["magazine-048",58,317.125,536.46875,"Foiled","",""],
["meteorite-027",54,418.40625,249.09375,"Meteorite Fragment","",""],
["meteorite-028",54,384.4375,448.46875,"Meteorite Fragment","",""],
["meteorite-029",54,308.8125,592.96875,"Meteorite Fragment","",""],
["magazine-050",60,326.75,704.1875,"Tattoo Magazine: The Freedom Raft","",""],
["helipad-002",25,387.8125,589.09375,"Mariana Sheriff Helipad","",""],
["meteorite-032",54,405.3125,244.28125,"Meteorite Fragment","",""],
["meteorite-030",54,285,634.25,"Meteorite Fragment","",""],
["hospital-006",0,564.75,546.9375,"Dalton Island Medical Center","",""],
["meteorite-031",54,271.75,686.40625,"Meteorite Fragment","",""],
["magazine-051",60,423.875,616.6875,"Tattoo Magazine: Backyard Wrestling Belt & Luchadora","",""],
["meteorite-033",54,404.3125,252.09375,"Meteorite Fragment","",""],
["meteorite-034",54,238.1875,496.34375,"Meteorite Fragment","",""],
["bar-138",37,479.59375,566.28125,"Restaurante Português","",""],
["marina-012",22,350.90625,617.46875,"Mariana Marina","",""],
["clothing-pickups-9071",30,293.15625,496.5625,"Scuba Gear","",""],
["marina-015",22,521.96875,391.40625,"Waning Sands Marina","",""],
["marina-013",22,560.71875,550.53125,"Dalton Island Marina","",""],
["vehicle-rental-003",18,573.21875,463.3125,"Y Hotel Rentals","",""],
["meteorite-035",54,347.53125,257.75,"Meteorite Fragment","",""],
["marina-014",22,523.03125,572.9375,"Gloriana Key Marina","",""],
["hospital-005",0,420.09375,371.65625,"Ambrosia Hospital","",""],
["meteorite-036",54,351.5625,277.8125,"Meteorite Fragment","",""],
["luxury-watch-001",57,497.8125,598.96875,"Luxury Watch","",""],
["magazine-053",58,282.09375,502.96875,"Dazzle","",""],
["magazine-054",58,336.375,315.21875,"The Cowboy's Prayer","",""],
["scoop-container-002",55,431.71875,708.78125,"SCOOP Container (garage)","",""],
["magazine-059",58,357.9375,605.4375,"Styling Magazine: Cowboy Horseshoe Mustache","",""],
["fire-station-015",2,355.09375,618,"Watson Bay Fire Station","",""],
["comics-003",59,489.6875,476.21875,"Special Friends Force","",""],
["fire-station-016",2,370.40625,504.96875,"Kelly County Fire Rescue Station No. 65","",""],
["luxury-watch-002",57,282.625,502.71875,"Luxury Watch","",""],
["magazine-060",58,497.40625,455.25,"Pout: Tiger Eyes Makeup","",""],
["magazine-061",58,497.5,456.03125,"Lights, Camera, Affirmative Action","",""],
["luxury-watch-004",57,452.0625,293.3125,"Luxury Watch: Crowex Ambassador","",""],
["meteorite-037",54,464.9375,418.5625,"Meteorite Fragment","",""],
["luxury-watch-003",57,511.65625,402.25,"Luxury Watch: B&G Ark Royal Ashore","",""],
["meteorite-038",54,267.1875,680.75,"Meteorite Fragment","",""],
["fire-station-017",2,480.40625,423.59375,"Belville Fire Department","",""],
["police-station-016",1,511.28125,378.8125,"Leonard County Sheriff's Office","",""],
["fire-station-018",2,287.59375,728.9375,"Mile Zero Fire Station","",""],
["magazine-064",60,517.84375,563.5625,"Mermaid Tattoo Book","",""],
["scoop-container-003",55,259.15625,724.28125,"SCOOP Container (island)","",""],
["scoop-container-004",55,262.125,719.8125,"SCOOP Container (armory)","",""],
["meteorite-039",54,226.625,438.78125,"Meteorite Fragment","",""],
["clothing-pickups-9072",30,439.3125,683.375,"Scuba Gear","",""],
["meteorite-040",54,423.125,314.71875,"Meteorite Fragment","",""],
["meteorite-041",54,479.96875,249.84375,"Meteorite Fragment","",""],
["magazine-065",58,427.65625,611.21875,"Law & Litigation in Leonida","",""],
["helipad-003",25,448.25,672.96875,"Key Lento Fire Station Helipad","",""],
["helipad-004",25,474.75,556.03125,"Tesqueta Police Station Helipad (1)","",""],
["helipad-005",25,477.15625,557.5,"Tesqueta Police Station Helipad (2)","",""],
["helipad-006",25,559.0625,500.03125,"Vice Beach Police Station Helipad","",""],
["helipad-007",25,479.75,481.59375,"Rockridge Hospital Helipad","",""],
["helipad-008",25,283.25,411.25,"Port Gellhorn Helipad","",""],
["meteorite-042",54,342.75,265.53125,"Meteorite Fragment","",""],
["hunting-006",51,345.28125,312.90625,"Grayson Hunting Spot","",""],
["magazine-066",60,428.6875,307.15625,"Tattoo Magazine (lovers' camp)","",""],
["meteorite-043",54,423.71875,223.90625,"Meteorite Fragment","",""],
["meteorite-044",54,224.25,445.90625,"Meteorite Fragment","",""],
["magazine-067",58,379.59375,282.34375,"Book: The Cowboy's Prayer (motel reception)","",""],
["luxury-watch-006",57,312.84375,411.90625,"Crowex Octane 'Orca'","",""],
["meteorite-045",54,326.78125,272.875,"Meteorite Fragment","",""],
["meteorite-046",54,365.71875,261.875,"Meteorite Fragment","",""],
["magazine-069",58,477.46875,309.21875,"Book: The Cowboy's Prayer (bar)","",""],
["hunting-007",51,392.28125,266.15625,"Moreau Hunting Spot","",""],
["meteorite-047",54,299.71875,330.125,"Meteorite Fragment","",""],
["luxury-watch-007",57,451.40625,682.03125,"Luxury Watch (VR Gamer house safe)","",""],
["meteorite-048",54,522.21875,374.46875,"Meteorite Fragment (office)","",""],
["luxury-watch-008",57,491.625,491.59375,"Luxury Watch (safe)","",""],
["meteorite-049",54,267.5,503.8125,"Meteorite Fragment","",""],
["comics-005",59,493.78125,477.5625,"Children of Wizard Wang","",""],
["meteorite-050",54,393.28125,270.3125,"Meteorite Fragment","",""],
["meteorite-051",54,253.09375,338.3125,"Meteorite Fragment","",""],
["helipad-009",25,545.375,512.46875,"Coast Guard Base Helipad","",""],
["magazine-070",58,459.40625,580.375,"DriveShaft: The Deviant","",""],
["cafe-takeout-104",35,297.78125,507.25,"Sugar Shack","",""],
["street-food-151",36,297.375,507.5,"Alleyway Coffee","",""],
["atm-194",3,308.1875,496.15625,"ATM","",""],
["hidden-package-085",30,423.59375,616.09375,"Gentrificator Mask","",""],
["scoop-container-006",55,388.59375,640.46875,"SCOOP Container","",""],
["luxury-watch-009",57,290.625,498,"Novak Laurent Argonaut","",""],
["luxury-watch-010",57,537,467.90625,"Kaleidoscope","",""],
["magazine-072",58,466.78125,418.5,"Help Me Help You: The Pyramid of Success","",""],
["luxury-watch-011",57,454.125,680.09375,"Luxury Watch","",""],
["scoop-container-007",55,270.28125,716.8125,"SCOOP Container (dock)","",""],
["scoop-container-008",55,277.65625,715.53125,"SCOOP Container (boat)","",""],
["street-food-152",36,424.78125,301.09375,"A-Roamer Wild Coffee","",""],
["luxury-watch-012",57,532.4375,476,"Ashure Chrono","",""],
["magazine-073",60,346.5625,259.3125,"Tattoo Magazine: Beached Cargo","",""],
["comics-006",59,500.03125,455.25,"Children of Wizard Wang","",""],
["meteorite-052",54,222.15625,389.4375,"Meteorite Fragment","",""],
["luxury-watch-013",57,525.3125,467.96875,"Crowex Ambassador","",""],
["meteorite-053",54,240.5625,409.53125,"Meteorite Fragment","",""],
["hunting-008",51,362.875,279.125,"Legendary Deer","",""],
["meteorite-054",54,226.96875,454.15625,"Meteorite Fragment","",""],
["comics-007",59,492.28125,451.625,"Ed Comics Universe comics (magazine racks)","",""],
["scoop-container-009",55,439.09375,623.40625,"SCOOP Container","",""],
["scoop-container-010",55,333.53125,379.125,"SCOOP Container","",""],
["meteorite-055",54,361.78125,272.6875,"Meteorite Fragment","",""],
["meteorite-056",54,511.3125,324.46875,"Meteorite Fragment","",""],
["meteorite-057",54,536.65625,316.21875,"Meteorite Fragment","",""],
["luxury-watch-014",57,301.28125,511.0625,"B&G Ark Royal Quantum","",""],
["meteorite-058",54,527.84375,310.90625,"Meteorite Fragment","",""],
["meteorite-059",54,276.875,331.40625,"Meteorite Fragment","",""],
["scoop-container-011",55,468.21875,516.15625,"SCOOP Container (yacht warehouse)","",""],
["helipad-010",25,316.65625,718.125,"Southwind Helipad","",""],
["magazine-075",58,345.90625,478.1875,"Ashes of Glory","",""],
["meteorite-060",54,403.84375,309.5,"Meteorite Fragment","",""],
["meteorite-061",54,406.875,760.875,"Meteorite Fragment (jet dive site)","",""],
["ev-charger-090",12,424.25,260.40625,"ReVolt America Electric Charging Station","",""],
["meteorite-062",54,497,307.59375,"Meteorite Fragment","",""],
["magazine-076",58,452.5,291.375,"Remote Strike (Book)","",""],
["comics-008",59,346.90625,399.9375,"The Johnsons Halloween Special","",""],
["magazine-077",58,346.875,400,"Foiled #329","",""],
["scoop-container-012",55,388.6875,576.28125,"SCOOP Containers (dozer)","",""],
["meteorite-063",54,263.625,497.125,"Meteorite Fragment","",""],
["magazine-078",60,353,390.46875,"Tattoo Magazine: The Bridge to Enlightenment","",""],
["meteorite-064",54,269.53125,507.21875,"Meteorite Fragment","",""],
["meteorite-065",54,270.90625,510.1875,"Meteorite Fragment","",""],
["street-food-153",36,503.65625,455.1875,"Soy Boy Gelato","",""],
["scoop-container-013",55,409.1875,674.5,"SCOOP Containers (two)","",""],
["meteorite-066",54,431.625,312.625,"Meteorite Fragment","",""],
["meteorite-067",54,332.3125,718.4375,"Meteorite Fragment","",""],
["police-station-017",1,273.25,362.3125,"NOOSE Draper Island","",""],
["helipad-011",25,442.875,535.40625,"VCIA Helipad 1","",""],
["helipad-012",25,442.5625,536.90625,"VCIA Helipad 2","",""],
["magazine-079",58,500.78125,594.21875,"Lights, Camera, Affirmative Action","",""],
["street-food-154",36,448.625,688.375,"Jeb's Snack Bar","",""],
["scoop-container-014",55,417.53125,387,"SCOOP Container","",""],
["scoop-container-015",55,423.28125,622.1875,"SCOOP Container","",""],
["meteorite-068",54,417,708.8125,"Meteorite Fragment","",""],
["meteorite-069",54,523.84375,372.84375,"Meteorite Fragment (pool)","",""],
["meteorite-070",54,420.84375,304.25,"Meteorite Fragment","",""],
["scoop-container-016",55,434.9375,328.15625,"SCOOP Container","",""],
["magazine-081",58,484.5,463.1875,"Ashes of Glory","",""],
["scoop-container-017",55,481.625,479.09375,"SCOOP Crate (wooden)","",""],
["landmark-044",66,260.125,378.125,"Trash Island","",""],
["landmark-046",66,435.3125,688.5,"Nudist Resort","",""],
["scoop-container-018",55,317,476.125,"SCOOP Container","",""],
["landmark-047",66,361.40625,564.5,"Dome Depot","",""],
["landmark-048",66,462.6875,625.9375,"T.H. Power Station","",""],
["magazine-084",58,467.8125,433.3125,"Pêche #69","",""],
["scoop-container-019",55,426.3125,363.03125,"SCOOP Container (football field)","",""],
["meteorite-071",54,368.0625,329.625,"Meteorite Fragment","",""],
["scoop-container-020",55,283.625,349.90625,"SCOOP Container (on the blue containers)","",""],
["scoop-container-021",55,445.84375,502.1875,"SCOOP Container","",""],
["meteorite-072",54,361.59375,308.96875,"Meteorite Fragment","",""],
["atm-195",3,290.5625,502.09375,"ATM (Bank of Liberty)","",""],
["scoop-container-024",55,406.625,373.09375,"SCOOP Container","",""],
["meteorite-073",54,416.40625,237.8125,"Meteorite Fragment","",""],
["scoop-container-025",55,490.84375,601.875,"SCOOP Containers (2)","",""],
["scoop-container-026",55,385.84375,354.96875,"SCOOP Container","",""],
["scoop-container-027",55,350.15625,384.78125,"SCOOP Container","",""],
["scoop-container-028",55,416.125,623.03125,"SCOOP Container","",""],
["scoop-container-029",55,457.1875,495.4375,"SCOOP Container","",""],
["scoop-container-030",55,390.78125,344.59375,"SCOOP Container","",""],
["luxury-watch-016",57,304.09375,519.71875,"Luxury Watch: B&G Ark Royal Ashore","",""],
["helipad-013",25,370.96875,724.4375,"Maroon Key Helipad","",""],
["magazine-088",58,378.875,451.34375,"Law & Litigation in Leonida","",""],
["luxury-watch-017",57,557.3125,508.5625,"Luxury Watch: Crowex Submerge 'Ratface'","",""],
["vehicle-rental-004",18,500.375,464.875,"LomBike Rental ($5)","",""],
["scoop-container-031",55,411,722.78125,"SCOOP Container","",""],
["scoop-container-022",55,344.65625,259.28125,"SCOOP Container","",""],
["scoop-container-023",55,342.875,259.21875,"SCOOP Container","",""],
["scoop-container-032",55,477.6875,274.4375,"SCOOP Container","",""],
["scoop-container-033",55,486.1875,289.78125,"SCOOP Container (muscle car)","",""],
["scoop-container-034",55,490.65625,304.5625,"SCOOP Container (drugs)","",""],
["scoop-container-035",55,286.21875,403.78125,"SCOOP Container","",""],
["meteorite-074",54,246.53125,357.6875,"Meteorite Fragment","",""],
["hidden-package-148",30,261.59375,363.6875,"Scuba Gear","",""],
["treasure-006",56,307.65625,586.625,"Gold Doubloon","",""],
["scoop-container-036",55,506.78125,449,"SCOOP Container","",""],
["towable-atm-100",62,466.71875,424.96875,"Towable ATM","",""],
["scoop-container-037",55,277.25,331.875,"SCOOP Container","",""],
["scoop-container-038",55,353.3125,427.4375,"SCOOP Container","",""],
["scoop-container-039",55,347.53125,581.96875,"SCOOP Container","",""],
["scoop-container-040",55,313.375,372,"SCOOP Container (Molotovs)","",""],
["bar-139",37,413.15625,385.5625,"Home Bar","",""],
["scoop-container-041",55,267.125,383.21875,"SCOOP Container (weapons cache)","",""],
["magazine-089",58,504.34375,443.78125,"Styling Magazine: Van Dyke","",""],
["luxury-watch-020",57,474.125,513.34375,"Luxury Watch: Novak","",""],
["luxury-watch-021",57,343.53125,609.125,"Luxury Watch: Crowex Octane Elite","",""],
["hunting-009",51,246.8125,362.40625,"Unique Rabbit (soot-spotted cottontail)","",""],
["meteorite-075",54,347.3125,303.6875,"Meteorite Fragment","",""],
["scoop-container-042",55,312.28125,410.40625,"SCOOP Container","",""],
["scoop-container-043",55,361.6875,466.5,"SCOOP Container","",""],
["luxury-watch-022",57,519.40625,522.25,"Luxury Watch","",""],
["scoop-container-044",55,519.65625,522.09375,"SCOOP Crate","",""],
["meteorite-076",54,273.46875,662.8125,"Meteorite Fragment (underwater station)","",""],
["scoop-container-045",55,348.09375,259.0625,"SCOOP Container (Hillinger Boomer)","",""],
["meteorite-077",54,378.78125,313.75,"Meteorite Fragment","",""],
["scoop-container-046",55,572.0625,543.0625,"SCOOP Container (boat)","",""],
["scoop-container-047",55,571.96875,543.71875,"SCOOP Container","",""],
["scoop-container-048",55,349.9375,437.40625,"SCOOP Container","",""],
["scoop-container-049",55,575,547.9375,"SCOOP Container","",""],
["meteorite-078",54,491.5625,297.09375,"Meteorite Fragment","",""],
["scoop-container-050",55,311.1875,396.46875,"SCOOP Container (Hobo shotgun)","",""],
["luxury-watch-023",57,368.9375,603.4375,"Luxury Watch: B&G Ark Royal Quantum","",""],
["scoop-container-051",55,429.21875,624.96875,"SCOOP Container","",""],
["scoop-container-052",55,307.0625,408.09375,"SCOOP Container","",""],
["scoop-container-053",55,396.3125,335.53125,"SCOOP Container","",""],
["scoop-container-054",55,451.40625,684.46875,"SCOOP Container (acid)","",""],
["helipad-014",25,573.25,550.34375,"Dalton Island Helipad","",""],
["magazine-090",58,420,716.0625,"Book: Dicked Down in Deep Space","",""],
["helipad-015",25,273.5625,451.9375,"Coast Guard Helipad (Port Gellhorn)","",""],
["helipad-016",25,308.0625,527.3125,"Capri Helipad","",""],
["meteorite-079",54,423.21875,317.75,"Meteorite Fragment: Mount Kalaga #9","",""],
["scoop-container-055",55,313.59375,426.5625,"SCOOP Container (HAT launcher)","",""],
["luxury-watch-024",57,539.75,437.1875,"Luxury Watch: B&G Ark Royal Quantum","",""],
["meteorite-080",54,479.4375,270.6875,"Meteorite Fragment: Lummox County #23","",""],
["scoop-container-056",55,535.125,500.875,"SCOOP Container (weapons)","",""],
["hunting-010",51,382.4375,531.0625,"Albino Alligator","",""],
["scoop-container-057",55,342.15625,395.8125,"SCOOP Container (construction site)","",""],
["meteorite-081",54,418.15625,298.875,"Meteorite Fragment: Mount Kalaga #10","",""],
["meteorite-082",54,417.40625,290.84375,"Meteorite Fragment: Mount Kalaga #11","",""],
["luxury-watch-025",57,479.0625,488.15625,"Luxury Watch (safe)","",""],
["meteorite-083",54,271.625,535.75,"Meteorite Fragment (Belpoint Strait 1)","",""],
["meteorite-084",54,272.96875,535.75,"Meteorite Fragment (Belpoint Strait 2)","",""],
["meteorite-085",54,273.21875,535.1875,"Meteorite Fragment (Belpoint Strait 3)","",""],
["scoop-container-058",55,495.125,475.9375,"SCOOP Container: Crosstown","",""],
["scoop-container-059",55,432.1875,704.28125,"SCOOP Container (scuba gear)","",""],
["magazine-092",58,532.375,476.15625,"Book: Passion B.C.","",""],
["street-food-155",36,505,498.21875,"Home Slice","",""],
["street-food-156",36,504.71875,498.625,"Blazed Burgers","",""],
["magazine-093",58,498.71875,461.4375,"Drive Shaft","",""],
["scoop-container-060",55,423.53125,383.6875,"SCOOP Container: Ambrosia #4","",""],
["landmark-049",66,507.03125,486.53125,"Wavy Art Piece","",""],
["scoop-container-061",55,245.84375,360.8125,"SCOOP Container: Port Gellhorn #3","",""],
["scoop-container-062",55,497.8125,466.53125,"SCOOP Container: Bayside","",""],
["meteorite-086",54,412.625,698.21875,"Meteorite Fragment: Mariana County #12","",""],
["meteorite-087",54,416.9375,695,"Meteorite Fragment: Key Lento #4","",""],
["helipad-017",25,242.84375,440.90625,"Helipad: Kelly County","",""],
["helipad-018",25,246.21875,448.875,"Helipad: Kelly County #2","",""],
["helipad-019",25,453.78125,285.125,"Helipad: Lummox County","",""],
["helipad-020",25,423.84375,261.84375,"Helipad: Lummox County #2","",""],
["helipad-021",25,573.9375,522.15625,"Helipad: Dalton Island","",""],
["scoop-container-063",55,366.46875,380.84375,"SCOOP Container: Thrillbilly Mud Club #3","",""],
["helipad-022",25,570.25,451.125,"Helipad: Washington Beach","",""],
["helipad-023",25,565.46875,441.5,"Helipad: Washington Beach #2","",""],
["helipad-024",25,562.6875,433.4375,"Helipad: Washington Beach #3","",""],
["helipad-025",25,487.40625,488,"Helipad: Crosstown","",""],
["helipad-026",25,490.25,488.125,"Helipad: Crosstown #2","",""],
["helipad-027",25,495.96875,494.375,"Helipad: Downtown","",""],
["helipad-028",25,483.8125,502.75,"Helipad: Downtown #2","",""],
["helipad-029",25,488.75,503.0625,"Helipad: Downtown #3","",""],
["helipad-030",25,483.59375,510.0625,"Helipad: Little Cuba","",""],
["helipad-031",25,484.25,516.1875,"Helipad: Little Cuba #2","",""],
["helipad-032",25,488.78125,517.125,"Helipad: Little Cuba #3","",""],
["helipad-033",25,497.1875,517.125,"Helipad: Downtown #4","",""],
["helipad-034",25,497.3125,519.4375,"Helipad: Vice City","",""],
["helipad-035",25,497.25,521.4375,"Helipad: Vice City #2","",""],
["helipad-036",25,486.96875,525.4375,"Helipad: Salton","",""],
["helipad-037",25,494.125,529.4375,"Helipad: Vice-Dale County","",""],
["helipad-038",25,499.5625,527.96875,"Helipad: Vice-Dale County #2","",""],
["helipad-039",25,484.75,538.03125,"Helipad: Tequesta","",""],
["helipad-040",25,492.75,536.5,"Helipad: Vice-Dale County #3","",""],
["helipad-041",25,496.1875,536.78125,"Helipad: Vice-Dale County #4","",""],
["helipad-042",25,496.96875,538.65625,"Helipad: Vice-Dale County #5","",""],
["helipad-043",25,488.53125,542.875,"Helipad: Tequesta #2","",""],
["helipad-044",25,492.40625,541.03125,"Helipad: Tequesta #3","",""],
["helipad-045",25,487.125,547.0625,"Helipad: Tequesta #4","",""],
["helipad-046",25,487.96875,550.84375,"Helipad: Tequesta #5","",""],
["helipad-047",25,477.1875,549.5625,"Helipad: Tequesta #6","",""],
["helipad-048",25,511.875,541.84375,"Helipad: Port Vice City","",""],
["helipad-049",25,513.46875,545.59375,"Helipad: Gloriana Key","",""],
["meteorite-088",54,346.03125,282.125,"Meteorite Fragment: Lummox County #24","",""],
["meteorite-089",54,248.34375,730.84375,"Meteorite Fragment: near Goose Key","",""],
["street-food-157",36,502.875,455.9375,"Slam Coffee Co","",""],
["street-food-158",36,502.28125,456,"The Ripe Guys","",""],
["magazine-095",58,279.90625,494.90625,"Book: Two Pricks in the Bush","",""],
["scoop-container-064",55,374.5,337.40625,"SCOOP Container (warehouse)","",""],
["scoop-container-065",55,411.84375,465.4375,"SCOOP Container","",""],
["style-magazine-001",58,351.0625,609.71875,"Styling Magazine: Mutton Chops","",""],
["magazine-096",60,387.625,247.90625,"Tattoo Magazine: Wandering Cowboy & Cowgirl","",""],
["electronics-015",9,425.625,490.1875,"Vice City Wireless","",""],
["electronics-016",9,425.375,487.53125,"Hard Cell","",""],
["luxury-watch-027",57,279.71875,498.15625,"Luxury Watch: Crowex Ambassador","",""],
["scoop-container-066",55,547.71875,514,"SCOOP Container (back of the ship)","",""],
["scoop-container-067",55,346.96875,567.6875,"SCOOP Container (Big Pine)","",""],
["scoop-container-068",55,436.09375,475.90625,"SCOOP Container","",""],
["police-station-018",1,316.71875,412.625,"Port Gellhorn Vehicle Impound Lot","",""],
["meteorite-090",54,235.4375,417.21875,"Meteorite Fragment (beach)","",""],
["towable-atm-101",62,441.6875,394.4375,"Towable ATM","",""],
["scoop-container-069",55,539.59375,518.0625,"SCOOP Container (scissor lift)","",""],
["scoop-container-070",55,516.53125,505,"SCOOP Container ($330)","",""],
["luxury-watch-028",57,431.21875,383.875,"Luxury Watch: B&G Ark Royal","",""],
["style-magazine-002",58,557.65625,508.28125,"Styling Magazine: Cat Eyes (Orange Neon & Purple)","",""],
["scoop-container-071",55,394.96875,532.46875,"Wooden Crate (cash)","",""],
["scoop-container-072",55,453.40625,559,"SCOOP Container (VCIA)","",""],
["meteorite-091",54,211,409.75,"Meteorite Fragment (Underwater Facility 3)","",""],
["scoop-container-073",55,379.96875,523.53125,"SCOOP Container (impound)","",""],
["scoop-container-074",55,436.3125,609.25,"SCOOP Container (cash)","",""],
["meteorite-092",54,237,721.875,"Meteorite Fragment (Underwater Facility 1 safe)","",""],
["meteorite-093",54,463.75,725.625,"Meteorite Fragment (Underwater Facility 5)","",""],
["scoop-container-075",55,477.5625,308.90625,"SCOOP Container (behind the bar)","",""],
["scoop-container-076",55,386.9375,497.78125,"SCOOP Container (boat)","",""],
["city-town-011",67,384.625,431.0625,"Emerald Springs","",""],
["car-meet-002",19,295.25,504.8125,"Sebring Circle Car Meet","",""],
["magazine-097",58,476.78125,504.4375,"Book: Passion B.C.","",""],
["clothing-pickups-9073",30,415.09375,718.8125,"Coastal Auto Care (clothing)","",""],
["landmark-050",66,419.71875,715.46875,"Psychic Shop","",""],
["meteorite-094",54,261.25,659.25,"Meteorite Fragment (sunken sub)","",""],
["luxury-watch-029",57,476.4375,499.625,"Luxury Watch: Crowex Ambassador","",""],
["clothing-pickups-9074",30,454.53125,682.59375,"Scuba Gear","",""],
["style-magazine-003",58,320.40625,375.09375,"Styling Magazine: Smokey Blue Make-up","",""],
["hunting-011",51,451.6875,630.40625,"Mutant American Crocodile","",""],
["meteorite-095",54,379.40625,267.78125,"Meteorite Fragment","",""],
["scoop-container-077",55,543.3125,494.96875,"SCOOP Container (construction workers)","",""],
["scoop-container-078",55,301.34375,386.125,"SCOOP Container (behind the gun shop)","",""],
["scoop-container-079",55,317.125,403.40625,"SCOOP Crate (warehouse)","",""],
["luxury-watch-030",57,578.5,469.03125,"Luxury Watch (follow the dog)","",""],
["clothing-pickups-9075",30,407.5,719.25,"Scuba Gear (jetty)","",""],
["magazine-098",58,477.78125,489.28125,"Pêche","",""],
["scoop-container-080",55,460.53125,494.96875,"SCOOP Container (railroad)","",""],
["scoop-container-081",55,353.5,590.5625,"SCOOP Container ($332)","",""],
["meteorite-096",54,364.3125,295.03125,"Meteorite Fragment (island)","",""],
["scoop-container-082",55,294.25,515.46875,"SCOOP Container (construction site)","",""],
["scoop-container-083",55,499.65625,440.71875,"SCOOP Container (Decor District)","",""],
["meteorite-097",54,409.1875,225.125,"Meteorite Fragment (deep underwater)","",""],
["luxury-watch-031",57,439.0625,536.15625,"Luxury Watch: B&G Ark Royal Ashore (Black Ceramic)","",""],
["scoop-container-084",55,491.65625,465.84375,"SCOOP Crate (garage)","",""],
["luxury-watch-032",57,459.34375,573.3125,"Luxury Watch (PTT community centre)","",""],
["scoop-container-085",55,452.46875,488.375,"SCOOP Containers (cargo ship)","",""],
["scoop-container-086",55,377.34375,337.5,"SCOOP Container (blue container)","",""],
["magazine-099",58,513.6875,397.65625,"Two Pricks in the Bush","",""],
["clothing-pickups-9076",30,347.21875,257.90625,"Scuba Gear (shipwreck)","",""],
["clothing-pickups-9077",30,428.28125,701.21875,"Donnie's Aviators","",""],
["marina-016",22,521.125,571.9375,"Salty Seagull","",""],
["cafe-takeout-106",35,450.3125,506.9375,"Alderney Joe's - Salton","",""],
["landmark-051",66,384.0625,608.25,"Nudist Resort","",""],
["hospital-007",0,426.90625,703.46875,"Key Lento Medical Offices","",""],
["cafe-takeout-107",35,428.8125,702.4375,"Key Lento Candy","",""],
["magazine-100",58,464.59375,532.15625,"Book: Dicked Down in Deep Space","",""],
["scoop-container-087",55,303.90625,398.4375,"SCOOP Crate (train car)","",""],
["scoop-container-088",55,443.5,686.5625,"SCOOP Container (acid)","",""],
["scoop-container-089",55,312.0625,405.5625,"SCOOP Container (construction site)","",""],
["scoop-container-093",55,453.25,638.5625,"SCOOP Container","",""],
["magazine-103",58,406.5625,423.96875,"Magazines (Emerald Springs 24/7)","",""],
["vehicle-rental-005",18,576.0625,491.09375,"LomBike Rental","",""],
["meteorite-098",54,376.90625,427.4375,"Meteorite Fragment (underground cave pool)","",""],
["hunting-012",51,420.59375,627.21875,"Unique Bear (tranquilized)","",""],
["meteorite-099",54,562.6875,584.6875,"Meteorite Fragment (Kraken)","",""],
["hunting-014",51,351.5,572.40625,"Albino Gators","",""],
["clothing-pickups-9079",30,375.15625,645.3125,"Snakeskin Bucket Hat","",""],
["meteorite-100",54,331.25,311.09375,"Meteorite Fragment (Grayson bridge)","",""],
["scoop-container-095",55,308.375,550.875,"SCOOP Crate (frag grenades)","",""],
["style-magazine-004",58,573.09375,455.21875,"Styling Magazine: Pixie Cut","",""],
["hunting-016",51,355.03125,390.71875,"Albino Alligator","",""],
["scoop-container-099",55,312.0625,401.71875,"SCOOP Container (lumber yard)","",""],
["scoop-container-100",55,413.5625,292.875,"SCOOP Container (gas station)","",""],
["helipad-050",25,561.03125,558.96875,"Helipad: Dalton Island #2","",""],
["luxury-watch-034",57,562.84375,517.5625,"Luxury Watch: Novak Laurent Haute Grandeur","",""],
["scoop-container-102",55,466.375,282.875,"SCOOP Crate (greenhouse)","",""],
["scoop-container-101",55,461.375,512.40625,"SCOOP Crate (train wagon)","",""],
["cafe-takeout-108",35,482.59375,463.59375,"Jeudy's Restaurant","",""],
["luxury-watch-033",57,460.84375,530.1875,"Luxury Watch: Crowex Octane Pluto","",""],
["meteorite-101",54,467.875,686.90625,"Meteorite Fragment (crashed yacht)","",""],
["scoop-container-098",55,472.53125,522.65625,"SCOOP Container (forklift)","",""],
["scoop-container-097",55,470.75,520,"SCOOP Container (barge)","",""],
["magazine-105",58,450.40625,506.0625,"Legends of Ratface: Vermin Vigilante","",""],
["scoop-container-096",55,271.15625,450.34375,"SCOOP Container (dumpster)","",""],
["scoop-container-094",55,481.84375,476.25,"SCOOP Crate (garage)","",""],
["clothing-pickups-9080",30,440.875,680.625,"Scuba Gear","",""],
["comics-009",59,443.03125,611.53125,"Special Friends Force","",""],
["magazine-104",58,316.125,533.75,"Book: Dicked Down in Deep Space","",""],
["food-and-drink-037",34,507.15625,514.25,"Peewees - Downtown","",""],
["food-and-drink-036",34,503.1875,509.3125,"Marbles - Downtown","",""],
["food-and-drink-035",34,503.28125,506.75,"Burger Shot - Downtown","",""],
["food-and-drink-034",34,503.1875,503.1875,"Chacey's - Downtown","",""],
["scoop-container-092",55,472.5625,273.3125,"SCOOP Crate (closed)","",""],
["scoop-container-091",55,313.46875,406.9375,"SCOOP Crate (Pawn & Gun)","",""],
["scoop-container-090",55,478.5,274.8125,"SCOOP Crate (drugs)","",""],
["clothing-pickups-9078",30,487.46875,582.28125,"Scuba Gear (last dock)","",""],
["hospital-008",0,449.375,673.96875,"Hamilton Private Health Clinic","",""],
["magazine-106",58,417.53125,390.90625,"Ashes of Glory","",""],
["scoop-container-103",55,480.9375,470.8125,"SCOOP Container (parking lot)","",""],
["luxury-watch-035",57,304.625,509.65625,"Luxury Watch: B&G Ark Royal Ashore Chrono","",""],
["street-food-159",36,294,503.375,"Ice Cream, Coffee & Soda Stand","",""],
["towable-atm-102",62,298.3125,494.75,"Towable ATM","",""],
["landmark-052",66,294.9375,503.71875,"Capri Concert Hall","",""],
["meteorite-102",54,383,253.15625,"Meteorite Fragment (under the bridge)","",""],
["ev-charger-091",12,292.90625,504.28125,"EV Charger","",""],
["meteorite-103",54,382.5,426.25,"Meteorite Fragment (underwater cave)","",""],
["scoop-container-105",55,432.0625,627.78125,"SCOOP Crate (weed, warehouse)","",""],
["style-magazine-007",58,348.375,739.28125,"Styling Magazine: Pop Star Make-up","",""],
["convenience-store-077",6,298.875,504.25,"The Lock Box Gift Shoppe","",""],
["cafe-takeout-109",35,298.78125,503.9375,"Sweet Releaf","",""],
["scoop-container-107",55,445.84375,498.84375,"SCOOP Crates (2)","",""],
["meteorite-108",54,519.65625,336.84375,"Meteorite Fragment (tree)","",""],
["meteorite-110",54,376.90625,250.09375,"Meteorite Fragment (jagged rocks)","",""],
["meteorite-111",54,412.28125,320.65625,"Meteorite Fragments (pond, x2)","",""],
["electronics-017",9,505.3125,386,"Phone Stand","",""],
["meteorite-109",54,436.28125,289,"Meteorite Fragments (lake)","",""],
["meteorite-107",54,431.75,293.125,"Meteorite Fragment (cliff rock)","",""],
["scoop-container-106",55,468.625,569.21875,"SCOOP Container (weed)","",""],
["meteorite-106",54,278.6875,596.8125,"Meteorite Fragment (underwater)","",""],
["luxury-watch-036",57,251.28125,522.21875,"Luxury Watch: B&G Ark Royal Ashore (sunken yacht safe)","",""],
["meteorite-105",54,270.25,540.125,"Meteorite Fragments (shipwreck, x5)","",""],
["magazine-108",58,426.84375,497.125,"Lights, Camera, Affirmative Action","",""],
["meteorite-104",54,378.09375,424.0625,"Meteorite Fragment (Selkie Hole tunnel)","",""],
["magazine-107",58,450.90625,291.875,"Book: The Cowboy's Prayer","",""],
["marina-017",22,547.1875,415.5,"Flamingo Island Boat Ramp","",""],
["scoop-container-104",55,457.125,499,"SCOOP Crate (alley)","",""],
["street-food-160",36,463.4375,374.78125,"La Parrilla Cubana","",""],
["meteorite-112",54,467.625,698.34375,"Meteorite Fragment (helicopter wreck)","",""],
["scoop-container-109",55,526.15625,553.5,"SCOOP Container (water treatment plant)","",""],
["magazine-112",58,316.84375,403.46875,"Ashes of Glory","",""],
["meteorite-114",54,209.4375,404.625,"Meteorite Fragment (near Underwater Facility 3)","",""],
["magazine-113",58,298,494.90625,"High Rollerz Magazine","",""],
["meteorite-116",54,540.1875,338,"Meteorite Fragment (Underwater Facility 2)","",""],
["scoop-container-114",55,312.75,419.5,"SCOOP Container","",""],
["meteorite-117",54,465.21875,732.5,"Meteorite Fragment (beneath the submarine)","",""],
["scoop-container-116",55,460.125,485.5625,"SCOOP Container","",""],
["scoop-container-115",55,437.75,600.3125,"SCOOP Container (farm)","",""],
["scoop-container-108",55,487.125,373.84375,"SCOOP Container (warehouse)","",""],
["luxury-watch-038",57,447.25,689.5625,"Luxury Watch (party house)","",""],
["atm-196",3,472.1875,314.21875,"ATM: Xero Gas Station - Millport","",""],
["magazine-114",58,522.6875,373.34375,"Book: Ashes of Glory","",""],
["scoop-container-113",55,434.53125,386.90625,"SCOOP Container (floating platform)","",""],
["scoop-container-112",55,304.34375,395.75,"SCOOP Container","",""],
["meteorite-115",54,450.25,251.4375,"Meteorite Fragment (shore, below the cliff)","",""],
["magazine-110",58,387.1875,253,"Book: Martha and Lyle's Scrapbook","",""],
["scoop-container-111",55,341.84375,295.6875,"SCOOP Container (jewelry)","",""],
["meteorite-113",54,473.5625,701.34375,"Meteorite Fragment (sunken cargo ship)","",""],
["scoop-container-110",55,319.5,387.84375,"SCOOP Container (Smokescreen Carbon RS)","",""],
["magazine-111",58,552.3125,426.65625,"Magazine (behind Neptune Rises)","",""],
["street-food-161",36,410.59375,375.75,"Bareback Bronc BBQ","",""],
["scoop-container-117",55,476.96875,527.71875,"SCOOP Container (dock)","",""],
["scoop-container-118",55,477.15625,527.21875,"SCOOP Container (dock, second)","",""],
["meteorite-118",54,286.6875,330.21875,"Meteorite Fragment","",""],
["meteorite-119",54,422.40625,322.0625,"Meteorite Fragment (behind the waterfall)","",""],
["scoop-container-119",55,312.21875,390.4375,"SCOOP Wooden Box (back of the shop)","",""],
["city-town-012",67,469.71875,423.25,"Belville","",""],
["cafe-takeout-111",35,485.34375,509.53125,"Coffee Break Cafe and Deli","",""],
["cafe-takeout-112",35,484.59375,509.28125,"The Good Dough Bagel Co","",""],
["meteorite-120",54,485.4375,720.6875,"Meteorite Fragment (plane crash)","",""],
["car-meet-003",19,510.75,511.125,"Car Meet (Vice Dock parking)","",""],
["scoop-container-120",55,248.46875,448.3125,"SCOOP Container (yellow ship, Crude Islands)","",""],
["scoop-container-121",55,247.65625,450.375,"SCOOP Container (yellow ship, jewelry crate)","",""],
["scoop-container-122",55,424.03125,494.6875,"SCOOP Container (forklift needed)","",""],
["meteorite-121",54,446.25,259.46875,"Meteorite Fragment (dead tree)","",""],
["magazine-118",58,517.03125,385.84375,"Trigger Happy #99","",""],
["scoop-container-123",55,282.1875,707.5625,"SCOOP Container (grenade launcher)","",""],
["scoop-container-124",55,279.96875,715.5,"SCOOP Container (explosives)","",""],
["scoop-container-125",55,454.4375,544.25,"SCOOP Container (Cut-off Tool)","",""],
["comics-010",59,471.71875,480.625,"RX Men: Paging Dr. Placebo!","",""],
["scoop-container-126",55,481.34375,287.46875,"SCOOP Container (medkits)","",""],
["magazine-115",58,479.5625,508.59375,"Book: Dicked Down in Deep Space","",""],
["street-food-162",36,298.03125,506.9375,"Bread Shack","",""],
["street-food-163",36,327.09375,511.9375,"Crop Circles","",""],
["hunting-017",51,402.375,632.65625,"Mutated American Crocodiles","",""],
["luxury-watch-039",57,457.6875,501.53125,"Luxury Watch: Crowex Submerge (Domestobot)","",""],
["bar-141",37,304.34375,486.65625,"Fort Acid","",""],
["scoop-container-127",55,381.75,296.78125,"SCOOP Container (factory)","",""],
["scoop-container-128",55,475.3125,530.21875,"SCOOP Box (by the workbench)","",""],
["scoop-container-129",55,495.15625,469.03125,"SCOOP Crate (cigarettes)","",""],
["scoop-container-130",55,386.4375,556.09375,"SCOOP Container (on the container stack)","",""],
["clothing-pickups-001",30,222.5625,427.71875,"Scuba Gear (yacht)","",""],
["magazine-119",58,515.78125,355.375,"Book: Orca: A Whole Different Animal","",""],
["scoop-container-131",55,501.21875,354.09375,"SCOOP Container","",""],
["luxury-watch-040",57,458.34375,579.46875,"Luxury Watch: B&G Ark Royal Ashore","",""],
["meteorite-123",54,368.625,427.71875,"Meteorite Fragment (lake, follow the yellow cable)","",""],
["scoop-container-132",55,470,517.75,"SCOOP Box (warehouse)","",""],
["magazine-120",58,568.3125,502,"Body Copy","",""],
["meteorite-124",54,373.125,317.9375,"Meteorite Fragment (by the puddle)","",""],
["scoop-container-133",55,462.5625,491.875,"SCOOP Crate (garage, jewelry)","",""],
["atm-197",3,413.34375,293.96875,"ATM: Lummox County","",""],
["atm-198",3,371.6875,505,"ATM: Vice-Dale County #8","",""],
["atm-199",3,467.90625,433.1875,"ATM: Belville #2","",""],
["atm-200",3,467.46875,312.96875,"ATM: Millport","",""],
["atm-201",3,358.03125,619.09375,"ATM: Watson Bay","",""],
["atm-202",3,477.0625,309.40625,"ATM: Millport #2","",""],
["atm-203",3,298.0625,495.28125,"ATM: Capri #3","",""],
["atm-204",3,429.125,382.25,"ATM: Ambrosia","",""],
["atm-205",3,351.28125,611.8125,"ATM: Watson Bay #2","",""],
["atm-206",3,575.15625,474.9375,"ATM: Ocean Beach #8","",""],
["atm-207",3,385.5625,287.78125,"ATM: Lummox County #2","",""],
["atm-208",3,332.03125,305.25,"ATM: Lummox County #3","",""],
["atm-209",3,463.53125,422.90625,"ATM: Belville #3","",""],
["atm-210",3,354.15625,614.5,"ATM: Watson Bay #3","",""],
["atm-211",3,295.6875,510.8125,"ATM: Capri #4","",""],
["atm-212",3,501.28125,388.96875,"ATM: Waning Sands #8","",""],
["atm-213",3,575.375,475.8125,"ATM: Ocean Beach #9","",""],
["atm-214",3,574.25,475.5,"ATM: Ocean Beach #10","",""],
["atm-215",3,477.53125,309.1875,"ATM: Millport #3","",""],
["atm-216",3,425.5,376.5625,"ATM: Ambrosia #2","",""],
["atm-217",3,517.3125,385.8125,"ATM: Waning Sands #9","",""],
["atm-218",3,344.96875,402.34375,"ATM: Kelly County #6","",""],
["atm-219",3,425.6875,375.21875,"ATM: Ambrosia #3","",""],
["atm-220",3,360.5625,617.53125,"ATM: Watson Bay #4","",""],
["atm-221",3,468.5625,424.40625,"ATM: Belville #4","",""],
["atm-222",3,307.875,517.6875,"ATM: Capri #5","",""],
["atm-223",3,505.875,386.375,"ATM: Waning Sands #10","",""],
["atm-224",3,506.03125,387.8125,"ATM: Waning Sands #11","",""],
["shipwreck-001",63,410.96875,745.90625,"Nuestra Señora de la Ética Laxa","",""],
["shipwreck-002",63,430.3125,735.78125,"Nuestra Señora de la Noche","",""],
["shipwreck-003",63,288.625,592.09375,"Bobcat Dive Site","",""],
["shipwreck-004",63,431.5625,724.78125,"Urca de Cinco Torres","",""],
["shipwreck-005",63,424.59375,728.46875,"Nuestra Señora Lujuriosa","",""],
["shipwreck-006",63,453.9375,731.78125,"Urca de Santa Sierra","",""],
["shipwreck-007",63,272.5,540.03125,"Belpoint Strait","",""],
["treasure-051",56,497.34375,676.6875,"Gold Doubloons (Nuestra Señora del Ocio)","",""],
["treasure-052",56,497.6875,676.46875,"Gold Doubloon (Nuestra Señora del Ocio)","",""],
["meteorite-125",54,274.75,528.90625,"Meteorite Fragment (use the metal detector)","",""],
["phone-store-003",10,423.1875,487.875,"Gadget Jim's Wholesale Electronics","",""],
["scoop-container-134",55,492,534.15625,"SCOOP Containers (2)","",""],
["scoop-container-135",55,483.0625,296.78125,"SCOOP Container (rare weapon)","",""],
["scoop-container-136",55,507,540.96875,"SCOOP Container (construction site, '72 Cliffhanger)","",""],
["magazine-122",58,299.5,395.25,"Book: Help Me, Help You, Help Me","",""],
["meteorite-126",54,478.625,265.625,"Meteorite Fragment","",""],
["scoop-container-137",55,369.40625,612.6875,"SCOOP Box (Marina warehouse)","",""],
["scoop-container-138",55,368.71875,613.625,"SCOOP Box (Marina warehouse entrance)","",""],
["scoop-container-139",55,552.78125,532.28125,"SCOOP Container ($3,000)","",""],
["towable-atm-103",62,467.15625,313.40625,"Towable ATM: Lummox County","",""],
["towable-atm-104",62,384.46875,288.3125,"Towable ATM: Lummox County #2","",""],
["towable-atm-105",62,506.03125,389.09375,"Towable ATM: Waning Sands","",""],
["towable-atm-106",62,295.34375,502.9375,"Towable ATM: Capri","",""],
["towable-atm-107",62,358.3125,617.0625,"Towable ATM: Watson Bay","",""],
["towable-atm-108",62,455.9375,427.15625,"Towable ATM: Belville #3","",""],
["towable-atm-109",62,413.78125,378.625,"Towable ATM: Ambrosia","",""],
["towable-atm-110",62,512.875,386.625,"Towable ATM: Waning Sands #2","",""],
["towable-atm-111",62,353.65625,614.46875,"Towable ATM: Watson Bay #2","",""],
["towable-atm-112",62,506.5625,385.28125,"Towable ATM: Waning Sands #3","",""],
["towable-atm-113",62,497.6875,362.53125,"Towable ATM: Leonard County #2","",""],
["towable-atm-114",62,502.40625,379.625,"Towable ATM: Waning Sands #4","",""],
["towable-atm-115",62,425.6875,375.34375,"Towable ATM: Ambrosia #2","",""],
["towable-atm-116",62,360.875,617.53125,"Towable ATM: Watson Bay #3","",""],
["towable-atm-117",62,522.40625,382.03125,"Towable ATM: Waning Sands #5","",""],
["towable-atm-118",62,296.25,510.5,"Towable ATM: Capri #2","",""],
["towable-atm-119",62,472.1875,421.96875,"Towable ATM: Belville #4","",""],
["towable-atm-120",62,509.875,386.09375,"Towable ATM: Waning Sands #6","",""],
["towable-atm-121",62,299.28125,504.21875,"Towable ATM: Capri #3","",""],
["towable-atm-122",62,384.46875,287.1875,"Towable ATM: Lummox County #3","",""],
["towable-atm-123",62,290.5625,502.09375,"Towable ATM: Capri #4","",""],
["towable-atm-124",62,294.28125,501.96875,"Towable ATM: Capri #5","",""],
["towable-atm-125",62,357.96875,617.71875,"Towable ATM: Watson Bay #4","",""],
["towable-atm-126",62,472.3125,314.1875,"Towable ATM: Millport","",""],
["towable-atm-127",62,351.46875,622.125,"Towable ATM: Watson Bay #5","",""],
["bus-stop-277",21,498.1875,390.1875,"Valentine Dr - B","",""],
["bus-stop-278",21,467.78125,423.0625,"Discovery St - A","",""],
["bus-stop-279",21,498.1875,390.78125,"Valentine Dr - A","",""],
["bus-stop-280",21,352.0625,616.0625,"Seabell Ave - A","",""],
["bus-stop-281",21,381.125,286.78125,"US-628 - A","",""],
["bus-stop-282",21,308.875,495.90625,"East Buckley Dr","",""],
["bus-stop-283",21,498.21875,389.59375,"Valentine Dr - C","",""],
["bus-stop-284",21,425.1875,381.9375,"US-35","",""],
["bus-stop-285",21,466.3125,313.21875,"US-628 - C","",""],
["bus-stop-286",21,341.375,298.84375,"SR-45","",""],
["bus-stop-287",21,381.9375,288.71875,"US-628 - B","",""],
["ev-charger-092",12,478.21875,345.59375,"EV Charger: Leonard County","",""],
["ev-charger-093",12,298.40625,498.625,"EV Charger: Capri","",""],
["ev-charger-094",12,306.96875,517.40625,"EV Charger: Capri #2","",""],
["ev-charger-095",12,387.0625,489.75,"EV Charger: Kelly County #5","",""],
["ev-charger-096",12,425.0625,368.0625,"EV Charger: Ambrosia","",""],
["ev-charger-097",12,292.625,511,"EV Charger: Capri #3","",""],
["ev-charger-098",12,447.03125,282.9375,"EV Charger: Lummox County","",""],
["ev-charger-099",12,287.875,505.125,"EV Charger: Capri #4","",""],
["ev-charger-100",12,494.09375,357.9375,"EV Charger: Leonard County #2","",""],
["ev-charger-101",12,428.90625,381.65625,"EV Charger: Ambrosia #2","",""],
["ev-charger-102",12,472,315.15625,"EV Charger: Millport","",""],
["ev-charger-103",12,420.71875,376.5,"EV Charger: Ambrosia #3","",""],
["ev-charger-104",12,328.84375,346.25,"EV Charger: Kelly County #6","",""],
["ev-charger-105",12,419.9375,375,"EV Charger: Ambrosia #4","",""],
["ev-charger-106",12,442.4375,394.25,"EV Charger: Kelly County #7","",""],
["ev-charger-107",12,313.90625,503.71875,"EV Charger: Capri #5","",""],
["ev-charger-108",12,467.03125,433.15625,"EV Charger: Belville #3","",""],
["ev-charger-109",12,471.8125,430.5625,"EV Charger: Belville #4","",""],
["ev-charger-110",12,355.09375,619.625,"EV Charger: Watson Bay","",""],
["ev-charger-111",12,430.0625,322.28125,"EV Charger: Lummox County #2","",""],
["ev-charger-112",12,292.96875,512.8125,"EV Charger: Capri #6","",""],
["ev-charger-113",12,301.40625,506.375,"EV Charger: Capri #7","",""],
["ev-charger-114",12,496.34375,362.3125,"EV Charger: Leonard County #3","",""],
["ev-charger-115",12,421.9375,369.75,"EV Charger: Ambrosia #5","",""],
["ev-charger-116",12,287.625,509.46875,"EV Charger: Capri #8","",""],
["ev-charger-117",12,456.21875,427.03125,"EV Charger: Belville #5","",""],
["ev-charger-118",12,380.90625,288.15625,"EV Charger: Lummox County #3","",""],
["ev-charger-119",12,487.625,317.375,"EV Charger: Millport #2","",""],
["ev-charger-120",12,413.21875,377.96875,"EV Charger: Ambrosia #6","",""],
["ev-charger-121",12,290,506.71875,"EV Charger: Capri #9","",""],
["ev-charger-122",12,471.375,421.90625,"EV Charger: Belville #6","",""],
["ev-charger-123",12,507.53125,382.71875,"EV Charger: Waning Sands #2","",""],
["ev-charger-124",12,418.4375,373.25,"EV Charger: Ambrosia #7","",""],
["ev-charger-125",12,521.75,400.96875,"EV Charger: Waning Sands #3","",""],
["ev-charger-126",12,308.71875,507.0625,"EV Charger: Capri #10","",""],
["scoop-container-140",55,548.1875,522,"SCOOP Container (crane)","",""],
["style-magazine-010",60,333.625,299.78125,"Tattoo Magazine: Zombie Deer","",""],
["style-magazine-012",58,566.875,518.34375,"Styling Magazine: Spiky Bun & Framing","",""],
["style-magazine-013",58,481.6875,464.875,"Styling Magazine: Rose High Twin Buns","",""],
["style-magazine-014",58,294.0625,395.03125,"Styling Magazine: Platinum Undercut Mullet","",""],
["style-magazine-015",60,412.03125,384.125,"Tattoo Magazine: Men From Mars / Women From Venus","",""],
["style-magazine-016",58,473.8125,557.09375,"Styling Magazine: Hipster Mustache","",""],
["style-magazine-017",58,454.875,588.40625,"Styling Magazine: Green & Red Shards Buzz Cut","",""],
["style-magazine-018",60,342.21875,308.5,"Tattoo Magazine: Fairyland Forest Gnome","",""],
["style-magazine-019",58,565.40625,479.34375,"Styling Magazine: Blonde-Brown Side Part Curtains","",""],
["style-magazine-020",58,461.375,497.78125,"Styling Magazine: 80s Pop Shimmer","",""],
["atm-225",3,502.3125,570.1875,"ATM: Catalan Key #3","",""],
["atm-226",3,464.5625,505,"ATM: Little Cuba #10","",""],
["scoop-container-141",55,501.8125,497.96875,"SCOOP Box (Sahara Arena loading bay)","",""],
["magazine-123",58,504.15625,455.78125,"Are You Manifesting?","",""],
["scoop-container-142",55,549.1875,527.25,"SCOOP Container (chocolate bars)","",""],
["scoop-container-143",55,539.84375,523.0625,"SCOOP Container (3 bricks of cocaine)","",""],
["scoop-container-144",55,534.78125,527.3125,"SCOOP Container (scuba gear)","",""],
["scoop-container-145",55,301.34375,433.84375,"SCOOP Container (sticky bombs, drift car garage)","",""],
["police-station-019",1,351.625,461.03125,"Kelly County Sheriff (Leonida State Prison)","",""],
["meteorite-127",54,436,310.3125,"Meteorite Fragments (water mill, 2)","",""],
["scoop-container-146",55,450.03125,251.59375,"SCOOP Container (visible from the water)","",""],
["magazine-124",58,379.1875,307.59375,"Watchpost Log Book","",""],
["scoop-container-147",55,516.875,569.03125,"SCOOP Containers","",""],
["magazine-125",58,563.5625,457.875,"¡Bombazo!","",""],
["hunting-019",51,352.90625,390.6875,"Northern Albino Raccoon","",""],
["meteorite-128",54,307.28125,305.28125,"Meteorite Fragment (corner of the water)","",""],
["meteorite-129",54,448.34375,253.375,"Meteorite Fragment (Frampton Islands)","",""],
["meteorite-130",54,462.875,268.75,"Meteorite Fragment (uprooted tree)","",""],
["scoop-container-148",55,538.8125,467.21875,"SCOOP Containers (wasteland)","",""],
["scoop-container-149",55,567.65625,540.90625,"SCOOP Container (North Dalton Island)","",""],
["scoop-container-150",55,567.5625,540.0625,"SCOOP Crate (North Dalton Island)","",""],
["hunting-020",51,451.40625,636.9375,"Mutated American Herring Gull","",""],
["scoop-container-151",55,420.53125,622.28125,"SCOOP Container (BF Bandito muck spreader)","",""],
["luxury-watch-041",57,463.5,493.34375,"Luxury Watch: B&G Ark Royal Ashore","",""],
["meteorite-131",54,372.5,424.71875,"Meteorite Fragment (underwater cave)","",""],
["clothing-pickups-003",30,351.65625,568.25,"Donnie's Hat (Pig Pen)","",""],
["meteorite-132",54,477.90625,682.96875,"Meteorite Fragment (sunken plane tail)","",""],
["scoop-container-152",55,301.28125,389.375,"SCOOP Container (behind the red shed)","",""],
["meteorite-133",54,480.65625,691.375,"Meteorite Fragment (wrecked sailing ship)","",""],
["vehicle-rental-006",18,500.65625,477,"LomBike Rental","",""],
["hunting-021",51,409.53125,670.5,"Mutated American Crocodile","",""],
["meteorite-135",54,335.40625,507.34375,"Meteorite Fragment (under the deck)","",""],
["scoop-container-153",55,421.1875,307.28125,"SCOOP Crate (cocaine)","",""],
["meteorite-136",54,435.90625,732.125,"Meteorite Fragment (under the fishing vessel)","",""],
["magazine-126",58,559.0625,475.09375,"Lethal By Design","",""],
["scoop-container-154",55,486.3125,498.0625,"SCOOP Container (roadside)","",""],
["scoop-container-155",55,400.625,398.1875,"SCOOP Wooden Box (medicine)","",""],
["vehicle-rental-007",18,561.3125,512.8125,"LomBike Rental","",""],
["cafe-takeout-114",35,464.75,530.71875,"Dave’s Pit Stop: Cafe and Restaurant","",""],
["scoop-container-156",55,486.125,442.09375,"SCOOP Container (cocaine)","",""],
["luxury-watch-042",57,482.5625,290.0625,"Novak Watch","",""],
["meteorite-137",54,388.4375,752.46875,"Meteorite","",""],
["meteorite-138",54,384.875,751.46875,"Meteorite","",""],
["magazine-127",58,416.40625,289.90625,"Watch guard logbook","",""],
["scoop-container-157",55,481.65625,520.46875,"Scoop Container","",""],
["meteorite-139",54,587.3125,566.5,"Meteorite Fragment (underwater, by the Kraken sculpture)","",""],
["hunting-022",51,276.8125,409.875,"Unique wild hog","",""],
["meteorite-140",54,332.6875,605.03125,"Meteorite near Underwater found","",""],
["scoop-container-158",55,411,372.1875,"Scoop container use cutting wheel","",""],
["landmark-054",66,467.09375,672.4375,"Sandbar Party","",""],
["scoop-container-159",55,534.5625,539.1875,"Scoop Container (On Ship)","",""],
["meteorite-141",54,493.84375,682.53125,"Meterorite","",""],
["scoop-container-160",55,313.625,522.25,"Scoop container","",""],
["scoop-container-161",55,316.34375,517.125,"Scoop box","",""],
["scoop-container-162",55,464,489.5,"Scoop container","",""],
["meteorite-142",54,535.96875,338.625,"METEORITE FRAGMENT","",""],
["treasure-055",56,541.03125,363.28125,"Gold Doubloon","",""],
["meteorite-143",54,269.5625,528.0625,"Meteorite Fragment (dinosaur skeleton)","",""],
["scoop-container-164",55,323.34375,520.40625,"Scoop box","",""],
["scoop-container-165",55,438.53125,465.59375,"SCOOP Container","",""],
["scoop-container-166",55,439.96875,496.0625,"SCOOP box","",""],
["scoop-container-167",55,343.1875,514.28125,"Scoop box","",""],
["meteorite-145",54,328.53125,629.59375,"Meteorite Fragment (next to a skeleton)","",""],
["scoop-container-172",55,396.59375,294.9375,"SCOOP Container","",""],
["scoop-container-168",55,466.0625,425.28125,"SCOOP Box (Cigarettes)","",""],
["scoop-container-169",55,436.6875,494.75,"Scoop Container - Explosives","",""],
["scoop-container-170",55,445.28125,491.84375,"Scoop Container - Train Yard","",""],
["meteorite-144",54,360.9375,282.53125,"Meteorite","",""],
["clothing-pickups-005",30,306.40625,413.625,"SCUBA Gear","",""],
["scoop-container-171",55,459.6875,510.78125,"Box","",""],
["hunting-023",51,412.8125,651.1875,"Albino American Alligator","",""],
["hunting-024",51,418.1875,640.09375,"Pristine Northern Albino Raccoon","",""],
["scoop-container-173",55,304.15625,429.125,"SCOOP Container (Gellhorn Raceway)","",""],
["magazine-128",58,511.8125,541.6875,"Remote Strike: A Modern Military Memoir","",""],
["clothing-pickups-006",30,287.09375,492.625,"Half-Respirator","",""],
["scoop-container-174",55,275.5625,451.125,"SCOOP Container (warehouse)","",""],
["magazine-129",58,571.46875,462.65625,"Lethal by Design","",""],
["scoop-container-175",55,493.8125,491.25,"SCOOP Container (garage)","",""],
["hunting-025",51,357.40625,390.625,"Piebald Whitetail Buck","",""],
["meteorite-146",54,486.375,711,"Meteorite Fragment (under the shipwreck)","",""],
["meteorite-147",54,380.5625,427.96875,"Meteorite Fragment (Selkie Hole)","",""],
["meteorite-148",54,482.9375,707.8125,"Meteorite Fragment (sunken fishing boat)","",""],
["treasure-056",56,469.40625,710.15625,"Gold Doubloon","",""],
["scoop-container-178",55,322.125,375.78125,"SCOOP Container (behind the motel)","",""],
["hunting-026",51,333.40625,364.5625,"North American White River Otter","",""],
["scoop-container-179",55,393.25,378.75,"SCOOP Container (behind the barn)","",""],
["treasure-057",56,250.46875,440.625,"Gold Doubloon","",""],
["meteorite-150",54,371.875,262.75,"Meteorite Fragment (in a hole)","",""],
["clothing-pickups-007",30,426.75,257.28125,"Scuba Gear","",""],
["meteorite-151",54,434.5,279.75,"Meteorite Fragment (riverbank)","",""],
["helipad-051",25,544.4375,445.875,"Penmarch Isle Hospital Helipad","",""],
["helipad-052",25,469.71875,577.4375,"SW 5th Ave Towers Helipads","",""],
["scoop-container-180",55,361.375,564.28125,"SCOOP Container (Molotovs)","",""],
["hunting-027",51,373.375,450.9375,"Albino Alligator","",""],
["clothing-pickups-008",30,312.71875,706.75,"Scuba Gear","",""],
["scoop-container-181",55,381.96875,605.3125,"SCOOP Container (RV park)","",""],
["scoop-container-182",55,476.21875,588.5625,"SCOOP Container (Peacock Estates)","",""],
["helipad-053",25,518.125,519.84375,"Port Vice City Cruise Ship Helipad","",""],
["landmark-056",66,461.3125,292.15625,"Lake Tallaloko","",""],
["scoop-container-183",55,331.59375,593.5,"SCOOP Container (blocked)","",""],
["scoop-container-184",55,460.46875,487.90625,"SCOOP Container (on the boat)","",""],
["scoop-container-185",55,369.21875,297.59375,"SCOOP Container (Mount Kalaga roadside)","",""],
["clothing-pickups-009",30,303.53125,493.0625,"Surgical Mask","",""],
["scoop-container-186",55,413.5625,242.625,"SCOOP Container (beach)","",""],
["scoop-container-187",55,562.34375,513.5625,"SCOOP Container (top of the building)","",""],
["clothing-pickups-010",30,280.5,487.25,"Scuba Gear","",""],
["clothing-pickups-9081",30,362.71875,373.21875,"Thrillbilly Merch Store","",""],
["magazine-131",58,340.28125,529.71875,"Trigger Happy","",""],
["scoop-container-188",55,340.34375,529.78125,"SCOOP Container (jewelry)","",""],
["scoop-container-189",55,472.09375,312.03125,"SCOOP Crate (behind the citrus store)","",""],
["magazine-132",58,541,420.21875,"DriveShaft","",""],
["magazine-133",58,509.78125,452.0625,"High Rollerz","",""],
["scoop-container-190",55,503.03125,384.375,"SCOOP Container (shopping plaza)","",""],
["treasure-058",56,380.65625,721.65625,"Gold Doubloon","",""],
["hunting-028",51,230.6875,556.59375,"Humpback Whale","",""],
["hunting-029",51,331.46875,402.0625,"Leonida Black Panther","",""],
["cafe-takeout-115",35,484.15625,509.09375,"Torreri Bread - Downtown","",""],
["scoop-container-192",55,451.40625,309.5,"SCOOP Container (beers and a cash box)","",""],
["magazine-134",58,467.6875,573.09375,"Two Pricks in the Bush","",""],
["street-food-164",36,425.5,283.03125,"The Salty Nut Shack","",""],
["meteorite-152",54,331.25,284.96875,"Meteorite Fragment (underwater)","",""],
["scoop-container-193",55,282.96875,705.75,"SCOOP Container (medkits)","",""],
["scoop-container-194",55,461.5,542.1875,"SCOOP Container (wallet)","",""],
["scoop-container-195",55,409.375,512.375,"SCOOP Container (cocaine)","",""],
["hidden-package-281",30,512.34375,566.71875,"Scuba Gear (garage door)","",""],
["meteorite-153",54,252.59375,352.59375,"Meteorite Fragment (Draper Island shore)","",""],
["scoop-container-196",55,443.03125,323.96875,"SCOOP Crate (shed)","",""],
["magazine-135",58,493.71875,477.59375,"Children of Wizard Zang","",""],
["landmark-058",66,387.375,242.75,"Lighthouse (north)","",""],
["hunting-030",51,429.375,658.25,"Blue Peacocks","",""],
["scoop-container-198",55,513.15625,441.65625,"SCOOP Container (construction site, 14th floor)","",""],
["meteorite-154",54,468.59375,725.1875,"Meteorite Fragment (south-east of Facility 5)","",""],
["hunting-031",51,387.8125,466.03125,"Unique Swamp Alligator","",""],
["scoop-container-199",55,431.40625,579.65625,"SCOOP Container (blocked by crates)","",""],
["city-town-013",67,491.65625,312.15625,"Millport","",""],
["city-town-014",67,281.25,352,"Draper Island","",""],
["scoop-container-200",55,526.5,409.375,"SCOOP Container (boat storage)","",""],
["scoop-container-201",55,498,363.28125,"SCOOP Container (Molotovs)","",""],
["scoop-container-202",55,400.375,603.78125,"SCOOP Box (Marshland sign)","",""],
["police-station-020",1,546.25,513.375,"Coast Guard Station (Vice-Dale)","",""],
["magazine-136",58,432.15625,315.46875,"Fire Watch Logbook (Switchback)","",""],
["magazine-137",58,568.9375,510.9375,"Book: Dicked Down in Deep Space","",""],
["scoop-container-204",55,266.8125,377.15625,"SCOOP Container (wallet)","",""],
["city-town-015",67,313.0625,714.15625,"Southwind","",""],
["marina-018",22,451.71875,683.40625,"The Keys Marina","",""],
["bar-142",37,408.375,719.625,"Down The Hatch Bar & Boat Rentals","",""],
["scoop-container-205",55,271.09375,355.65625,"SCOOP Container (top of the stack)","",""],
["treasure-059",56,309.625,604.5,"Gold Doubloon","",""],
["treasure-060",56,318.625,622.53125,"Gold Doubloon","",""],
["magazine-138",58,419.78125,709.84375,"Off the Hook (boat)","",""],
["hunting-032",51,429.0625,631.96875,"Mutant Pelican","",""],
["scoop-container-206",55,457.46875,227.59375,"SCOOP Container (island)","",""],
["parking-garage-001",16,468.46875,478.1875,"Fleeca Field Parking Garage","",""],
["parking-garage-002",16,459.84375,533.65625,"Banner Hotel & Spa Parking","",""],
["parking-garage-003",16,468.25,546.59375,"Vice City Parking Department (Salton)","",""],
["parking-garage-004",16,298.21875,497.90625,"Leonida Credit Union Car Park","",""],
["parking-garage-005",16,489.375,508.53125,"Parking Garage: Downtown","",""],
["parking-garage-006",16,481.90625,529,"Vice City Parking Department (Downtown)","",""],
["parking-garage-007",16,485.65625,487.1875,"Vice-Dale Police Parking","",""],
["parking-garage-008",16,557.40625,473.75,"Nolan Center Parking","",""],
["parking-garage-009",16,569.21875,489.15625,"Vice City Parking Department (Ocean Beach)","",""],
["parking-garage-010",16,570.625,499.09375,"Ocean Beach MVP Park South","",""],
["parking-garage-011",16,568.125,503,"Parking Garage: Ocean Beach","",""],
["parking-garage-012",16,548.71875,451.625,"Dolly and Darrel Zimmermann Parking","",""],
["parking-garage-013",16,554.5625,433.84375,"Parking Garage: Washington Beach","",""],
["parking-garage-014",16,518.90625,526.03125,"Port Vice City Plus Parking","",""],
["parking-garage-015",16,505.3125,447.21875,"Parking Garage: Decor District","",""],
["parking-garage-016",16,445.625,534.625,"VCIA Parking Garage","",""],
["parking-garage-017",16,445.5625,538.21875,"VCIA Gator Parking","",""],
["parking-garage-018",16,502.75,548.1875,"Parking Garage: Tequesta","",""],
["parking-garage-019",16,560.75,465.5625,"Ocean Beach MVP Park North","",""],
["parking-garage-020",16,556.71875,470.96875,"7777 Ocean Beach Parking","",""],
["parking-garage-021",16,567.65625,476.28125,"Vice Beach Park In","",""],
["parking-garage-022",16,562.625,500.5625,"Sixth & Harper Parking","",""],
["parking-garage-023",16,564.6875,502.21875,"Ocean Beach Plus Parking","",""],
["parking-garage-024",16,556.5,502.25,"Harrison Harbor Parking","",""],
["parking-garage-025",16,478,520.8125,"Valdemar on the River Parking","",""],
["parking-garage-026",16,498.3125,528.71875,"Downtown MVP Park","",""],
["parking-garage-027",16,504.34375,543.09375,"Tequesta Park In","",""],
["parking-garage-028",16,487.6875,549.5,"Tequesta MVP Park","",""],
["parking-garage-029",16,479.53125,559.96875,"Vice City Parking Department (Tequesta)","",""],
["marina-019",22,452.78125,681.5625,"Key Lento Marina","",""],
["scoop-container-207",55,340.9375,546.1875,"SCOOP Container","",""],
["scoop-container-212",55,361.59375,524.34375,"SCOOP Crate (Molotovs)","",""],
["scoop-container-209",55,572.8125,545.03125,"SCOOP Container (forklift)","",""],
["street-food-165",36,423.3125,494.375,"Fresh Mexican Food","",""],
["armor-spawn-001",32,467.0625,484,"Body Armor","",""],
["clothing-pickups-9082",30,349.3125,620.59375,"Scuba Gear","",""],
["meteorite-155",54,521.75,372.71875,"Meteorite Fragment (roof)","",""],
["scoop-container-210",55,443.84375,587.84375,"SCOOP Container (blocked)","",""],
["scoop-container-211",55,470.25,230.25,"SCOOP Container","",""],
["magazine-139",58,527.8125,527.65625,"Book: The Cowboy's Prayer","",""],
["meteorite-156",54,360.75,311.34375,"Meteorite Fragment (near the truck crash)","",""],
["luxury-watch-044",57,279.1875,500.78125,"Luxury Watch: Novak Argonaut","",""],
["magazine-140",58,472.9375,562.25,"Lights, Camera, Affirmative Action","",""],
["car-meet-004",19,575.03125,466.21875,"Car Meet: Sea Scoop Cafe","",""],
["meteorite-157",54,357.71875,246.8125,"Meteorite Fragment (underwater, Lummox County)","",""],
["scoop-container-213",55,300.34375,496.125,"SCOOP Crate (behind the steps)","",""],
["scoop-container-208",55,403.09375,275.96875,"SCOOP Container (ARMS)","",""],
["phone-store-004",10,423.75,489.09375,"Primo Electronics","",""],
["scoop-container-214",55,401.75,575.11875,"SCOOP Box (mechanic's workshop)","",""],
["magazine-141",60,500.00313,454.61563,"Tattoo Magazine (Electric Fang Tattoo)","",""],
["scoop-container-215",55,450.875,324.09375,"SCOOP Container","",""],
["clothing-pickups-011",30,520.0625,386.96875,"Scuba Gear (behind the house)","",""],
["scoop-container-216",55,468.375,485.9375,"SCOOP Crate (storage area)","",""],
["meteorite-158",54,428.96875,306.40625,"Meteorite Fragment (Mount Kalaga)","",""],
["landmark-059",66,476.78125,514.65625,"Vice City Courthouse","",""],
["landmark-060",66,489.09375,512.09375,"Vice-Dale County Courthouse","",""],
["car-meet-005",19,482.59375,462.875,"Car Meet: La Perle bar","",""],
["scoop-container-217",55,485.40625,504.15625,"SCOOP Crate (construction site)","",""],
["car-meet-006",19,471.40625,477.34375,"Car Meet: La Perle house","",""],
["doubloon-083",56,433.84375,731.25,"Gold Doubloon","",""],
["doubloon-084",56,378.90625,695.34375,"Gold Doubloon","",""],
["meteorite-298",54,403.28125,284.40625,"Meteorid","",""],
["scoop-container-308",55,379.21875,505.9375,"Cocaine container","",""],
["scoop-container-309",55,574.15625,456.9375,"Scoop container","",""],
["scoop-container-310",55,480.03125,476.125,"Scoop Molotov","",""],
["meteorite-299",54,418,250.15625,"Meteorite","",""],
["meteorite-300",54,377.90625,303.375,"Meteorito Monte Kalaga","",""],
["scoop-container-311",55,408.90625,675,"SCOOP Containers 12.5","",""],
["meteorite-301",54,379.5,312.84375,"Meteorite","",""],
["scoop-container-313",55,496.375,501.65625,"Loading bay box","",""],
["scoop-container-314",55,421.375,622.34375,"SCOOP Container (Torture Room)","",""],
["meteorite-302",54,410.625,225.90625,"Meteorite","",""],
["scoop-container-315",55,542.09375,423.03125,"container with drugs","",""],
["scoop-container-316",55,479.75,306.125,"SCOOP Containers (behind the logs)","",""],
["scoop-container-317",55,459.15312,587.29688,"Scoop container southside","",""],
["doubloon-085",56,470.34375,708.5,"Gold Doubloon","",""],
["scoop-container-318",55,395.53125,535.75,"Scoop Crate","",""],
["scoop-container-319",55,475.90625,524.3125,"SCOOP Small Container","",""],
["meteorite-303",54,357,276.53125,"FeatherStone Islands","",""],
["scoop-container-321",55,452.28125,618.65625,"SCOOP Box","",""],
["meteorite-304",54,337.59375,316,"Meteorite","",""],
["meteorite-305",54,585.625,565.65625,"Second meteorite","",""],
["meteorite-306",54,412.46875,244.0625,"Saint attaway islands","",""],
["doubloon-086",56,399.15625,763.625,"Gold Doubloon","",""],
["doubloon-087",56,396.59375,764.03125,"Gold Doubloon","",""],
["scoop-container-322",55,481.8125,289.8125,"Scoop container(hard)","",""],
["scoop-container-323",55,364.28125,525.0625,"SCOOP Container","",""],
["meteorite-307",54,562.84375,585.03125,"Meteorite","",""],
["scoop-container-324",55,560.09375,478.625,"Container car","",""],
["meteorite-308",54,263.78125,393.0625,"Meterorite at the bottom of the sea bed.","",""],
["meteorite-309",54,497.40625,307.9375,"Meteorite next to one in pipe","",""],
["doubloon-088",56,376.875,695.09375,"Gold Doubloon","",""],
["doubloon-089",56,379.46875,697.96875,"Gold Doubloon","",""],
["meteorite-310",54,379.25,700.40625,"Meteorite","",""],
["scoop-container-325",55,515.34375,410.6875,"SCOOP Box (Explosives)","",""],
["scoop-container-326",55,433.34375,634.4375,"Scoop Box behind the house","",""],
["meteorite-312",54,539.8125,343.9375,"Meteorite","",""],
["scoop-container-327",55,460.71875,489.03125,"Scoop Contanier (Chips)","",""],
["meteorite-313",54,241.84375,722.4375,"Burg base meteorites","",""],
["meteorite-314",54,208.3125,408.21875,"Meteorite fragment near Facility 3","",""],
["scoop-container-328",55,308.09375,390.09375,"scoop box","",""],
["meteorite-315",54,370.28125,295.78125,"Meteorite Under Smoking Sticks","",""],
["meteorite-316",54,403.84375,314.3125,"Météorite 120","",""],
["meteorite-317",54,260.875,451.1875,"Seflie Circle Meteor","",""],
["scoop-container-329",55,384.78125,512.4375,"SCOOP loot box","",""],
["meteorite-318",54,283.90625,634.25,"Meteorite North Leonida Bay","",""],
["meteorite-319",54,497.48438,676.5,"Meteorite","",""],
["scoop-container-330",55,350.34375,610.5625,"cocaine","",""],
["scoop-container-331",55,342.9375,297.5625,"SCOOP Container (Cocaine)","",""],
["scoop-container-332",55,528.0625,534.53125,"3x SCOOP Containers","",""],
["scoop-container-333",55,275.4375,351.0625,"L33F JO3N1N","",""],
["scoop-container-334",55,300.4375,438.625,"SCOOP Crate (Sticky Bombs)","",""],
["scoop-container-335",55,320.8125,348.65625,"Sticky Bombs SCOOP Box","",""],
["scoop-container-336",55,465.53125,491.78125,"Scoop Container (Over River Scrapyard)","",""],
["meteorite-320",54,478.84375,445.875,"(trash)","",""],
["scoop-container-338",55,482.40625,472.90625,"Scoop Container","",""],
["doubloon-090",56,472.09375,707.625,"Gold Doubloon","",""],
["meteorite-321",54,311.4375,541.40625,"Meteorite","",""],
["doubloon-091",56,264.4375,498.09375,"Gold Doubloon","",""],
["doubloon-092",56,431.875,731,"Gold Doubloon","",""],
["scoop-container-339",55,458.9375,586.8125,"Scoop","",""],
["meteorite-322",54,402.28125,272.5,"Machine Meteorite","",""],
["scoop-container-340",55,442.125,601.65625,"SCOOP Container","",""],
["scoop-container-341",55,448.15625,606.375,"SCOOP Container","",""],
["scoop-container-342",55,363.15625,453.71875,"SCOOP Container","",""],
["scoop-container-343",55,390.24063,576.12812,"Royal Sanchez","",""],
["scoop-container-344",55,515.5,377.09375,"SCOOP Box (Explosives)","",""],
["scoop-container-345",55,430.875,593.59375,"Scoop Wood Box","",""],
["meteorite-159",54,481.75,274.59375,"Meteorite Fragment","",""],
["meteorite-161",54,386.4375,325.5,"Meteorite Fragment","",""],
["meteorite-162",54,425.65625,307.8125,"Meteorite Fragment","",""],
["meteorite-163",54,425.8125,292.09375,"Meteorite Fragment","",""],
["meteorite-164",54,509.875,327.75,"Meteorite Fragment","",""],
["meteorite-165",54,466.84375,726.78125,"Meteorite Fragment","",""],
["meteorite-166",54,396.6875,307.125,"Meteorite Fragment","",""],
["meteorite-167",54,444.6875,295.71875,"Meteorite Fragment","",""],
["meteorite-168",54,361.9375,306.4375,"Meteorite Fragment","",""],
["meteorite-169",54,362.53125,307.75,"Meteorite Fragment","",""],
["meteorite-170",54,412.25,321.03125,"Meteorite Fragment","",""],
["meteorite-171",54,372.59375,271.0625,"Meteorite Fragment","",""],
["meteorite-172",54,471.65625,705.09375,"Meteorite Fragment","",""],
["meteorite-173",54,487.78125,717.96875,"Meteorite Fragment","",""],
["meteorite-174",54,352.4375,747.78125,"Meteorite Fragment","",""],
["meteorite-176",54,349.6875,748.625,"Meteorite Fragment","",""],
["meteorite-177",54,274.6875,532.15625,"Meteorite Fragment","",""],
["meteorite-178",54,276.21875,528.09375,"Meteorite Fragment","",""],
["meteorite-179",54,296.84375,608.4375,"Meteorite Fragment","",""],
["meteorite-180",54,274.15625,569.65625,"Meteorite Fragment","",""],
["meteorite-181",54,275.375,573.4375,"Meteorite Fragment","",""],
["meteorite-182",54,294.15625,599.5,"Meteorite Fragment","",""],
["meteorite-183",54,296.59375,601.40625,"Meteorite Fragment","",""],
["meteorite-184",54,245.78125,464.90625,"Meteorite Fragment","",""],
["meteorite-185",54,244.8125,468.78125,"Meteorite Fragment","",""],
["meteorite-186",54,238.71875,463.28125,"Meteorite Fragment","",""],
["meteorite-187",54,270.6875,465.9375,"Meteorite Fragment","",""],
["meteorite-188",54,268.25,466.59375,"Meteorite Fragment","",""],
["meteorite-189",54,267.71875,468.09375,"Meteorite Fragment","",""],
["meteorite-190",54,265.5625,500.6875,"Meteorite Fragment","",""],
["meteorite-191",54,249.25,413.65625,"Meteorite Fragment","",""],
["meteorite-192",54,256.8125,413.3125,"Meteorite Fragment","",""],
["meteorite-193",54,267.3125,428.78125,"Meteorite Fragment","",""],
["meteorite-194",54,267.0625,426.28125,"Meteorite Fragment","",""],
["meteorite-195",54,271.8125,432.28125,"Meteorite Fragment","",""],
["meteorite-196",54,293.59375,673.09375,"Meteorite Fragment","",""],
["meteorite-197",54,292.75,675.75,"Meteorite Fragment","",""],
["meteorite-198",54,291.4375,675.75,"Meteorite Fragment","",""],
["meteorite-199",54,324.09375,740.5,"Meteorite Fragment","",""],
["meteorite-200",54,324.15625,738.8125,"Meteorite Fragment","",""],
["meteorite-201",54,328.84375,742.375,"Meteorite Fragment","",""],
["meteorite-202",54,359.125,686.84375,"Meteorite Fragment","",""],
["meteorite-203",54,360.9375,689.625,"Meteorite Fragment","",""],
["meteorite-204",54,593.09375,477.34375,"Meteorite Fragment","",""],
["meteorite-205",54,595.53125,480,"Meteorite Fragment","",""],
["meteorite-206",54,594.15625,478.125,"Meteorite Fragment","",""],
["meteorite-207",54,594.34375,476.5,"Meteorite Fragment","",""],
["meteorite-208",54,575.78125,418.5625,"Meteorite Fragment","",""],
["meteorite-209",54,576.53125,422.25,"Meteorite Fragment","",""],
["meteorite-210",54,574.65625,422.46875,"Meteorite Fragment","",""],
["meteorite-211",54,574.375,423.6875,"Meteorite Fragment","",""],
["meteorite-212",54,558.78125,409.71875,"Meteorite Fragment","",""],
["meteorite-213",54,555.375,406.46875,"Meteorite Fragment","",""],
["meteorite-214",54,561.28125,410.09375,"Meteorite Fragment","",""],
["meteorite-215",54,310.84375,621.59375,"Meteorite Fragment","",""],
["meteorite-216",54,303.375,615.3125,"Meteorite Fragment","",""],
["meteorite-217",54,260.53125,393.84375,"Meteorite Fragment","",""],
["meteorite-218",54,262.125,393.84375,"Meteorite Fragment","",""],
["meteorite-219",54,264.4375,393.78125,"Meteorite Fragment","",""],
["meteorite-220",54,233,429.03125,"Meteorite Fragment","",""],
["meteorite-221",54,236.28125,427.28125,"Meteorite Fragment","",""],
["meteorite-222",54,233.40625,432.375,"Meteorite Fragment","",""],
["meteorite-223",54,340.875,282.6875,"Meteorite Fragment","",""],
["meteorite-224",54,338.46875,283.875,"Meteorite Fragment","",""],
["meteorite-225",54,369.59375,252.71875,"Meteorite Fragment","",""],
["meteorite-226",54,369.6875,249.71875,"Meteorite Fragment","",""],
["meteorite-227",54,373.84375,238.90625,"Meteorite Fragment","",""],
["meteorite-228",54,374.71875,233.625,"Meteorite Fragment","",""],
["meteorite-229",54,439.25,235.03125,"Meteorite Fragment","",""],
["meteorite-230",54,444.8125,231.78125,"Meteorite Fragment","",""],
["meteorite-231",54,449.6875,240.59375,"Meteorite Fragment","",""],
["meteorite-232",54,367.3125,752.40625,"Meteorite Fragment","",""],
["meteorite-233",54,363.8125,751.59375,"Meteorite Fragment","",""],
["meteorite-234",54,369.0625,754.15625,"Meteorite Fragment","",""],
["meteorite-235",54,275.03125,551.4375,"Meteorite Fragment","",""],
["meteorite-236",54,272.8125,553.0625,"Meteorite Fragment","",""],
["meteorite-237",54,271.78125,549.21875,"Meteorite Fragment","",""],
["meteorite-238",54,286,485.65625,"Meteorite Fragment","",""],
["meteorite-239",54,285.5625,483.9375,"Meteorite Fragment","",""],
["meteorite-240",54,283.1875,482.0625,"Meteorite Fragment","",""],
["meteorite-241",54,238.65625,459.84375,"Meteorite Fragment","",""],
["meteorite-243",54,252.59375,483.25,"Meteorite Fragment","",""],
["meteorite-244",54,255.78125,483.4375,"Meteorite Fragment","",""],
["meteorite-245",54,257.125,482.84375,"Meteorite Fragment","",""],
["meteorite-246",54,591.0625,554.9375,"Meteorite Fragment","",""],
["meteorite-247",54,496.21875,666.40625,"Meteorite Fragment","",""],
["meteorite-248",54,498.03125,667.34375,"Meteorite Fragment","",""],
["meteorite-249",54,497.1875,669.96875,"Meteorite Fragment","",""],
["meteorite-250",54,261.65625,452.96875,"Meteorite Fragment","",""],
["meteorite-251",54,261.46875,455.21875,"Meteorite Fragment","",""],
["meteorite-252",54,276.03125,661.4375,"Meteorite Fragment","",""],
["meteorite-253",54,279.28125,660.21875,"Meteorite Fragment","",""],
["meteorite-254",54,282.90625,658.75,"Meteorite Fragment","",""],
["meteorite-255",54,472.1875,720.53125,"Meteorite Fragment","",""],
["meteorite-256",54,469.71875,723.1875,"Meteorite Fragment","",""],
["meteorite-257",54,464.84375,720.65625,"Meteorite Fragment","",""],
["meteorite-258",54,590.34375,510.4375,"Meteorite Fragment","",""],
["meteorite-259",54,591.15625,514.8125,"Meteorite Fragment","",""],
["meteorite-260",54,252.53125,395.9375,"Meteorite Fragment","",""],
["meteorite-261",54,253.5625,391.1875,"Meteorite Fragment","",""],
["meteorite-262",54,253.0625,398.03125,"Meteorite Fragment","",""],
["meteorite-263",54,249.375,386.65625,"Meteorite Fragment","",""],
["meteorite-264",54,238.71875,440.9375,"Meteorite Fragment","",""],
["meteorite-265",54,236.75,442.625,"Meteorite Fragment","",""],
["meteorite-266",54,233.03125,442.0625,"Meteorite Fragment","",""],
["meteorite-267",54,234.1875,440.625,"Meteorite Fragment","",""],
["meteorite-268",54,491,289.6875,"Meteorite Fragment","",""],
["meteorite-269",54,490.90625,271.71875,"Meteorite Fragment","",""],
["meteorite-270",54,355.3125,254,"Meteorite Fragment","",""],
["meteorite-271",54,365.59375,239.96875,"Meteorite Fragment","",""],
["meteorite-272",54,282.375,321.5,"Meteorite Fragment","",""],
["meteorite-273",54,288.25,311.71875,"Meteorite Fragment","",""],
["meteorite-274",54,345.40625,749.6875,"Meteorite Fragment","",""],
["meteorite-275",54,277.5,590.34375,"Meteorite Fragment","",""],
["meteorite-276",54,566.9375,584.4375,"Meteorite Fragment","",""],
["meteorite-277",54,246.8125,380.34375,"Meteorite Fragment","",""],
["meteorite-278",54,247.625,382.75,"Meteorite Fragment","",""],
["meteorite-279",54,242.0625,720.09375,"Meteorite Fragment","",""],
["meteorite-280",54,539.34375,347.0625,"Meteorite Fragment","",""],
["meteorite-281",54,210.84375,406.59375,"Meteorite Fragment","",""],
["meteorite-282",54,274.5625,659.6875,"Meteorite Fragment","",""],
["meteorite-283",54,369.53125,689.1875,"Meteorite Fragment","",""],
["meteorite-284",54,365.78125,695.625,"Meteorite Fragment","",""],
["meteorite-285",54,370.25,704,"Meteorite Fragment","",""],
["meteorite-286",54,559.59375,413.03125,"Meteorite Fragment","",""],
["meteorite-287",54,561.75,413.34375,"Meteorite Fragment","",""],
["meteorite-288",54,307.6875,610.90625,"Meteorite Fragment","",""],
["meteorite-289",54,250.875,404.53125,"Meteorite Fragment","",""],
["meteorite-290",54,249.78125,400.3125,"Meteorite Fragment","",""],
["meteorite-291",54,411.65625,227.96875,"Meteorite Fragment","",""],
["meteorite-292",54,316.5,300.71875,"Meteorite Fragment","",""],
["meteorite-293",54,322.59375,298.21875,"Meteorite Fragment","",""],
["meteorite-294",54,323.78125,297.25,"Meteorite Fragment","",""],
["meteorite-295",54,374.21875,427.40625,"Meteorite Fragment","",""],
["meteorite-296",54,378.25,427.0625,"Meteorite Fragment","",""],
["meteorite-297",54,382.8125,427.875,"Meteorite Fragment","",""],
["scoop-container-218",55,357.78125,521.15625,"SCOOP Container","",""],
["scoop-container-220",55,459.03125,487.4375,"SCOOP Container","",""],
["scoop-container-221",55,435.375,332.71875,"SCOOP Container","",""],
["scoop-container-222",55,441.84375,591.4375,"SCOOP Container","",""],
["scoop-container-223",55,395.34375,581.3125,"SCOOP Container","",""],
["scoop-container-224",55,418.21875,416.09375,"SCOOP Container","",""],
["scoop-container-225",55,513.5,445.9375,"SCOOP Container","",""],
["scoop-container-226",55,422.28125,598.34375,"SCOOP Container","",""],
["scoop-container-227",55,352.625,455.125,"SCOOP Container","",""],
["scoop-container-228",55,454.8125,601.125,"SCOOP Container","",""],
["scoop-container-229",55,373.8125,575.34375,"SCOOP Container","",""],
["scoop-container-230",55,439.1875,490.59375,"SCOOP Container","",""],
["scoop-container-231",55,465.875,595.0625,"SCOOP Container","",""],
["scoop-container-232",55,433.09375,486.46875,"SCOOP Container","",""],
["scoop-container-233",55,350.625,611.59375,"SCOOP Container","",""],
["scoop-container-234",55,507.40625,540.09375,"SCOOP Container","",""],
["scoop-container-235",55,352.65625,461.71875,"SCOOP Container","",""],
["scoop-container-236",55,424.09375,602,"SCOOP Container","",""],
["scoop-container-237",55,455.875,449.34375,"SCOOP Container","",""],
["scoop-container-238",55,328.71875,544.625,"SCOOP Container","",""],
["scoop-container-239",55,536.46875,567.78125,"SCOOP Container","",""],
["scoop-container-240",55,468.59375,512.90625,"SCOOP Container","",""],
["scoop-container-241",55,541.46875,444.21875,"SCOOP Container","",""],
["scoop-container-242",55,401.375,544.8125,"SCOOP Container","",""],
["scoop-container-243",55,454.875,544,"SCOOP Container","",""],
["scoop-container-244",55,354.4375,426.84375,"SCOOP Container","",""],
["scoop-container-245",55,346.0625,461.28125,"SCOOP Container","",""],
["scoop-container-246",55,504.5,440.90625,"SCOOP Container","",""],
["scoop-container-247",55,337.90625,345.3125,"SCOOP Container","",""],
["scoop-container-248",55,437.4375,432.15625,"SCOOP Container","",""],
["scoop-container-249",55,356,608.375,"SCOOP Container","",""],
["scoop-container-250",55,493.96875,441.25,"SCOOP Container","",""],
["scoop-container-251",55,448.625,576.25,"SCOOP Container","",""],
["scoop-container-252",55,468,617.21875,"SCOOP Container","",""],
["scoop-container-253",55,449.65625,498.25,"SCOOP Container","",""],
["scoop-container-254",55,479.59375,397.625,"SCOOP Container","",""],
["scoop-container-255",55,414.4375,580.90625,"SCOOP Container","",""],
["scoop-container-256",55,413.5,425.34375,"SCOOP Container","",""],
["scoop-container-257",55,476.40625,525.21875,"SCOOP Container","",""],
["scoop-container-258",55,524.5625,555.5625,"SCOOP Container","",""],
["scoop-container-259",55,562.15625,540.28125,"SCOOP Container","",""],
["scoop-container-260",55,554.5,494.90625,"SCOOP Container","",""],
["scoop-container-261",55,446.21875,483.25,"SCOOP Container","",""],
["scoop-container-262",55,356.4375,615.25,"SCOOP Container","",""],
["scoop-container-263",55,417.3125,576.65625,"SCOOP Container","",""],
["scoop-container-264",55,218.40625,427.75,"SCOOP Container","",""],
["scoop-container-265",55,462.5625,542.28125,"SCOOP Container","",""],
["scoop-container-266",55,317.34375,397,"SCOOP Container","",""],
["scoop-container-267",55,443.59375,476.46875,"SCOOP Container","",""],
["scoop-container-268",55,442.25,488.5625,"SCOOP Container","",""],
["scoop-container-269",55,355.9375,461.4375,"SCOOP Container","",""],
["scoop-container-272",55,415.78125,414.5625,"SCOOP Container","",""],
["scoop-container-273",55,530.09375,550.21875,"SCOOP Container","",""],
["scoop-container-274",55,325.375,530.53125,"SCOOP Container","",""],
["scoop-container-275",55,382.9375,414.375,"SCOOP Container","",""],
["scoop-container-276",55,464.125,537.1875,"SCOOP Container","",""],
["scoop-container-277",55,524,523.34375,"SCOOP Container","",""],
["scoop-container-278",55,365.03125,453.84375,"SCOOP Container","",""],
["scoop-container-279",55,316.09375,723.90625,"SCOOP Container","",""],
["scoop-container-280",55,324.34375,588.3125,"SCOOP Container","",""],
["scoop-container-281",55,451.65625,639.65625,"SCOOP Container","",""],
["scoop-container-282",55,441.5,688.84375,"SCOOP Container","",""],
["scoop-container-283",55,491.8125,504.65625,"SCOOP Container","",""],
["scoop-container-284",55,422.5,410.59375,"SCOOP Container","",""],
["scoop-container-285",55,323.65625,443.78125,"SCOOP Container","",""],
["scoop-container-286",55,425.53125,621.90625,"SCOOP Container","",""],
["scoop-container-288",55,383.96875,497.3125,"SCOOP Container","",""],
["scoop-container-289",55,490.5,392.15625,"SCOOP Container","",""],
["scoop-container-290",55,354.6875,545.9375,"SCOOP Container","",""],
["scoop-container-291",55,484.8125,305.375,"SCOOP Container","",""],
["scoop-container-292",55,316.9375,528.78125,"SCOOP Container","",""],
["scoop-container-293",55,471.3125,469.3125,"SCOOP Container","",""],
["scoop-container-294",55,439.53125,485.1875,"SCOOP Container","",""],
["scoop-container-295",55,462.53125,502.6875,"SCOOP Container","",""],
["scoop-container-296",55,444.84375,497.75,"SCOOP Container","",""],
["scoop-container-297",55,452.875,581.28125,"SCOOP Container","",""],
["scoop-container-298",55,429.40625,600.90625,"SCOOP Container","",""],
["scoop-container-299",55,348.46875,601.28125,"SCOOP Container","",""],
["scoop-container-300",55,333.4375,596.34375,"SCOOP Container","",""],
["scoop-container-303",55,474.65625,605.25,"SCOOP Container","",""],
["scoop-container-305",55,467.28125,503.46875,"SCOOP Container","",""],
["scoop-container-306",55,400.1875,266.6875,"SCOOP Container","",""],
["doubloon-001",56,508.34375,299.8125,"Gold Doubloon","",""],
["doubloon-005",56,507.3125,300.4375,"Gold Doubloon","",""],
["doubloon-006",56,531.65625,353.65625,"Gold Doubloon","",""],
["doubloon-007",56,532.5625,354.34375,"Gold Doubloon","",""],
["doubloon-008",56,540.09375,364.9375,"Gold Doubloon","",""],
["doubloon-009",56,541.09375,365.65625,"Gold Doubloon","",""],
["doubloon-010",56,552.3125,385.59375,"Gold Doubloon","",""],
["doubloon-011",56,551.9375,388.875,"Gold Doubloon","",""],
["doubloon-012",56,266.4375,393.09375,"Gold Doubloon","",""],
["doubloon-013",56,257.03125,396.125,"Gold Doubloon","",""],
["doubloon-014",56,257.40625,407.90625,"Gold Doubloon","",""],
["doubloon-015",56,251.40625,432.0625,"Gold Doubloon","",""],
["doubloon-016",56,587.46875,445.5625,"Gold Doubloon","",""],
["doubloon-017",56,588.125,447.03125,"Gold Doubloon","",""],
["doubloon-018",56,585.1875,449.4375,"Gold Doubloon","",""],
["doubloon-019",56,586.25,458.34375,"Gold Doubloon","",""],
["doubloon-020",56,254.78125,466.78125,"Gold Doubloon","",""],
["doubloon-021",56,245.46875,467.40625,"Gold Doubloon","",""],
["doubloon-022",56,260.09375,469.0625,"Gold Doubloon","",""],
["doubloon-023",56,265.09375,499.21875,"Gold Doubloon","",""],
["doubloon-024",56,271.40625,513.1875,"Gold Doubloon","",""],
["doubloon-025",56,273.59375,514.3125,"Gold Doubloon","",""],
["doubloon-026",56,592.125,534.5,"Gold Doubloon","",""],
["doubloon-027",56,588.5,539.21875,"Gold Doubloon","",""],
["doubloon-028",56,286.125,559.3125,"Gold Doubloon","",""],
["doubloon-029",56,285.34375,564.1875,"Gold Doubloon","",""],
["doubloon-030",56,555.875,571.71875,"Gold Doubloon","",""],
["doubloon-031",56,548.1875,576.84375,"Gold Doubloon","",""],
["doubloon-032",56,546.875,577.375,"Gold Doubloon","",""],
["doubloon-033",56,546.71875,578.6875,"Gold Doubloon","",""],
["doubloon-034",56,543.96875,582.28125,"Gold Doubloon","",""],
["doubloon-035",56,545.125,583.21875,"Gold Doubloon","",""],
["doubloon-036",56,540.21875,586.34375,"Gold Doubloon","",""],
["doubloon-039",56,518.1875,587.84375,"Gold Doubloon","",""],
["doubloon-043",56,519.5,589.125,"Gold Doubloon","",""],
["doubloon-044",56,498.875,644.625,"Gold Doubloon","",""],
["doubloon-045",56,496.71875,646.8125,"Gold Doubloon","",""],
["doubloon-046",56,498.25,647.75,"Gold Doubloon","",""],
["doubloon-047",56,496.25,648,"Gold Doubloon","",""],
["doubloon-048",56,295.3125,648.59375,"Gold Doubloon","",""],
["doubloon-049",56,498.09375,650.3125,"Gold Doubloon","",""],
["doubloon-051",56,499.3125,651.75,"Gold Doubloon","",""],
["doubloon-052",56,298.5,652.5625,"Gold Doubloon","",""],
["doubloon-053",56,289.625,655.71875,"Gold Doubloon","",""],
["doubloon-054",56,309.9375,657.46875,"Gold Doubloon","",""],
["doubloon-056",56,485.21875,664.53125,"Gold Doubloon","",""],
["doubloon-057",56,485.125,665.6875,"Gold Doubloon","",""],
["doubloon-058",56,481.71875,666.75,"Gold Doubloon","",""],
["doubloon-059",56,461.4375,682.21875,"Gold Doubloon","",""],
["doubloon-061",56,463.5,686.375,"Gold Doubloon","",""],
["doubloon-062",56,473.90625,688.3125,"Gold Doubloon","",""],
["doubloon-063",56,372.71875,688.96875,"Gold Doubloon","",""],
["doubloon-064",56,475.15625,688.96875,"Gold Doubloon","",""],
["doubloon-065",56,385.5,705.625,"Gold Doubloon","",""],
["doubloon-068",56,387.25,709.28125,"Gold Doubloon","",""],
["doubloon-069",56,374.96875,709.34375,"Gold Doubloon","",""],
["doubloon-070",56,385,719.5625,"Gold Doubloon","",""],
["doubloon-071",56,399.34375,721.59375,"Gold Doubloon","",""],
["doubloon-072",56,430.6875,728.71875,"Gold Doubloon","",""],
["doubloon-073",56,428.65625,729.8125,"Gold Doubloon","",""],
["doubloon-074",56,432.96875,730.40625,"Gold Doubloon","",""],
["doubloon-075",56,401.65625,732.78125,"Gold Doubloon","",""],
["doubloon-076",56,391.53125,733.21875,"Gold Doubloon","",""],
["doubloon-077",56,397.40625,735.53125,"Gold Doubloon","",""],
["doubloon-078",56,406.53125,752.21875,"Gold Doubloon","",""],
["doubloon-079",56,395.375,758.09375,"Gold Doubloon","",""],
["doubloon-080",56,399.15625,761.8125,"Gold Doubloon","",""],
["car-dealership-002",17,461.21875,570.78125,"Übermacht Showroom","",""],
["landmark-062",66,500.8125,514.65625,"IAA's Friends of Freedom","",""],
["magazine-142",58,574.90625,462.0625,"Help Me, Help You, Help Me","",""],
["clothing-pickups-012",30,301.625,651.96875,"Scuba Gear","",""],
["scoop-container-346",55,292.8125,366.09375,"SCOOP Container (container ship deck)","",""],
["magazine-143",60,347.375,257.59375,"Tattoo Magazine: Stranded Merchandise","",""],
["scoop-container-347",55,484.1875,556.875,"SCOOP Container (6th floor)","",""],
["helipad-054",25,450.46875,622.90625,"T.H. Powerstation Helipad","",""],
["hunting-034",51,443.4375,694.375,"Northern Albino Raccoon","",""],
["scoop-container-348",55,342.375,475.6875,"SCOOP Crate (Hog House back yard)","",""],
["fishing-037",50,445.75,233.5,"Hotspot - Striped Bass","",""],
["scoop-container-349",55,448.6875,581.5625,"SCOOP Container (car park east of the cemetery)","",""],
["clothing-pickups-015",30,420.90625,719.8125,"SCUBA Gear","",""],
["clothing-pickups-013",30,372.03125,390.1875,"Dino Golf Cap","",""],
["vehicle-rental-008",18,563.84375,523.5,"LomBike Rental","",""],
["hunting-033",51,401,602.34375,"Burmese Python (car trunk)","",""],
["landmark-063",66,383.59375,489.34375,"Kowaachobee Hotel & Casino","",""],
["helipad-055",25,458.5625,583.75,"Southside Hospital Helipad","",""],
["street-food-166",36,360.8125,616.96875,"Boiled Peanuts Vendor","",""],
["magazine-144",58,298.27812,495.1875,"Body Copy","",""],
["hunting-035",51,276.625,410.3125,"White-tailed Buck","",""],
["hunting-036",51,281.75,415.96875,"Piebald Whitetail Buck","",""],
["hunting-039",51,330.25,599.46875,"Blue Axanthic Iguana","",""],
["hunting-040",51,392.03125,633.78125,"Albino American Alligator","",""],
["magazine-148",58,472.4375,313.65,"Book: The Cowboy's Prayer","",""],
["police-station-021",1,316.8125,725.21875,"Coast Guard Station (Leonida Keys)","",""],
["scoop-container-350",55,419.65625,278.34375,"SCOOP Crate (barn)","",""],
["landmark-064",66,383.78125,268.09375,"Macalister Gold Mine","",""],
["hunting-038",51,326.34375,454.84375,"Spotted Wild Boar","",""],
["magazine-146",58,564.5,476.875,"Lethal By Design","",""],
["clothing-pickups-016",30,302.03125,379.15625,"SCUBA Gear","",""],
["hospital-009",0,297.55313,516.06875,"Capri Regional Medical Center","",""],
["hunting-041",51,467.7375,433.4875,"Leonida Bobcat","",""],
["comics-011",59,564.875,472.96875,"RX Men","",""],
["magazine-150",58,565.15313,473.04062,"Off the Hook","",""],
["public-transport-047",24,289.5,718.25,"Mile Zero Air Station","",""],
["public-transport-048",24,315.125,712.625,"Sherwin Boatworks Seaplane Strip","",""],
["magazine-151",58,347.96875,618.71875,"Book: Children of Wizard Wang","",""],
["hunting-044",51,304.5625,512.21875,"Blue Axanthic Iguana","",""],
["hunting-046",51,404.9375,646.875,"Albino American Alligator","",""],
["hunting-048",51,376.375,526.5,"Albino American Alligator","",""],
["scoop-container-351",55,424.6875,566.53125,"SCOOP Crate","",""],
["hunting-047",51,570.21875,553.6875,"Eastern Great Horned Owl","",""],
["meteorite-324",54,225.21875,727,"Meteorite Fragments (underwater, 2)","",""],
["hunting-049",51,324.625,594.28125,"Blue Axanthic Iguana","",""],
["clothing-sportswear-001",30,566.25,493.34375,"Alpha Sports - Ocean Beach","",""],
["parking-garage-030",16,493.90625,542.03125,"Fenestra Plaza Parking 1","",""],
["parking-garage-031",16,493.625,544.1875,"Fenestra Plaza Parking 2","",""],
["meteorite-325",54,328.71875,338.5625,"Meteorite Fragment (inside the globe)","",""],
["hunting-050",51,458.46875,344.03125,"Mosaic Mottled Duck","",""],
["helipad-056",25,574.0625,468.34375,"Crystal Beach Club Helipad","",""],
["hunting-051",51,527.15625,435.59375,"Albino Alligator (Leaf Links)","",""],
["clothing-pickups-017",30,502.78125,395.1875,"Arthur Morgan's Hat","",""],
["luxury-watch-045",57,528.59375,379.09375,"Luxury Watch (dog's stash)","",""],
["scoop-container-352",55,420.15625,439.96875,"SCOOP Box (sticky bombs)","",""],
["food-and-drink-038",34,556.26562,457.28438,"Ajax Gym Café","",""],
["bar-143",37,557.6875,457.1875,"Get Juiced (Ajax Gym rooftop bar)","",""],
["scoop-container-353",55,436.53125,569.03125,"SCOOP Box (sticky bombs)","",""],
["hunting-052",51,354.125,562.5,"Northern Silver Coyote","",""],
["parking-garage-032",16,499.6875,461.21875,"Vice City Plaza Parking","",""],
["clothing-pickups-9083",30,396.09375,610.5625,"Scuba Gear","",""],
["magazine-152",58,352.59375,621.5625,"Off the Hook","",""],
["clothing-pickups-9084",30,448.78125,689.03125,"Scuba Gear","",""],
["clothing-pickups-019",30,507.96875,615.875,"Scuba Gear (Corsair Key)","",""],
["scoop-container-354",55,433.53125,226.71875,"SCOOP Container","",""],
["meteorite-326",54,236.625,723.34375,"Meteorite Fragments (west of Burg Facility 1)","",""],
["race-056",46,502.84375,397.71875,"Top Fun Drones - Waning Sands","",""],
["hunting-053",51,454.78125,628.84375,"Mutated Eastern Brown Pelican","",""],
["scoop-container-355",55,421.5,412.5,"SCOOP Container (train tracks)","",""],
["hunting-054",51,355.09375,299.21875,"Spotted Wild Boar","",""],
["scoop-container-356",55,421.5625,382.4375,"SCOOP Container","",""],
["car-dealership-003",17,460.5,566.15625,"Marlin Motors","",""],
["car-dealership-004",17,460.75,568.21875,"Sunrise Premium Autos","",""],
["scoop-container-357",55,433.875,595.59375,"SCOOP Wood Box (behind the cabin)","",""],
["luxury-watch-046",57,530.03125,467.53125,"Luxury Watch: Novak Laurent Haute Grandeur (Platinum & Lacquered Red)","",""],
["car-dealership-005",17,450.34375,584.9375,"Vapid Dealership (Southside)","",""],
["meteorite-327",54,238.03125,724.4375,"Meteorite Fragments (ocean floor, Underwater Base)","",""],
["hunting-055",51,351.4375,387.78125,"Leonida Black Bobcat","",""],
["magazine-153",58,460.08438,576.07812,"Book: Help Me, Help You, Help Me","",""],
["magazine-154",58,428.8125,306.875,"Lovers Logbook","",""],
["magazine-155",58,344.85,402.23438,"Rodgers Ranch & Shooting Range Brochure","",""],
["magazine-156",58,345.375,402.225,"King Gator Adventure Golf Brochure","",""],
["hunting-056",51,380.84375,469.90625,"Mosaic Mottled Duck","",""],
["meteorite-328",54,278.21875,641.5,"Meteorite Fragment (island north of Mile Zero)","",""],
["scoop-container-358",55,406.125,582.5625,"SCOOP Crate (car parts)","",""],
["clothing-pickups-020",30,546.65625,483.625,"Scuba Gear (dock)","",""],
["clothing-pickups-021",30,549.75,489.21875,"Scuba Gear (dock)","",""],
["clothing-pickups-023",30,549.21875,493.21875,"Scuba Gear (dock)","",""],
["clothing-pickups-022",30,548.25,496.5625,"Scuba Gear (dock)","",""],
["meteorite-329",54,285,676.90625,"Meteorite Fragment (underwater cliff)","",""],
["clothing-pickups-029",30,430.5,296.78125,"Big Bucks Cap","",""],
["clothing-pickups-025",30,555.59375,508.53125,"Scuba Gear (dock)","",""],
["clothing-pickups-024",30,555.5,511.4375,"Scuba Gear (dock)","",""],
["clothing-pickups-027",30,553.46875,512.375,"Scuba Gear (dock)","",""],
["clothing-pickups-026",30,555.65625,514.65625,"Scuba Gear (dock)","",""],
["clothing-pickups-028",30,555.0625,516.59375,"Scuba Gear (dock)","",""],
["clothing-pickups-030",30,555.9375,519.125,"Scuba Gear (dock)","",""],
["scoop-container-359",55,495.5,374,"SCOOP Container (yellow box and shovel)","",""],
["clothing-pickups-031",30,208.71875,408.4375,"Scuba Gear (Burg Facility 3 vessel)","",""],
["clothing-souvenir-001",30,520.6875,495.9375,"Shiners (Sunglasses Boutique)","",""],
["clothing-pickups-032",30,517.5,494.3125,"Scuba Gear (beach tent)","",""],
["scoop-container-360",55,543.71875,411.5,"SCOOP Crate (Flamingo Island seaplanes)","",""],
["hunting-057",51,379.59375,313.40625,"Piebald Whitetail Buck","",""],
["scoop-container-361",55,544.375,442.5625,"SCOOP Container (medical supplies)","",""],
["clothing-pickups-033",30,308.15625,420.78125,"Arthur Morgan's Hat (yard sale)","",""],
["meteorite-330",54,424.28125,296.5,"Meteorite Fragment (Dawson Dam reservoir exit)","",""],
["scoop-container-362",55,376.28125,520.875,"SCOOP Container","",""],
["scoop-container-363",55,542.9375,519.8125,"SCOOP Crate (behind the chain-link fence)","",""],
["clothing-souvenir-002",30,301.03125,383.09375,"Changing Bag (swimwear)","",""],
["hunting-058",51,335.625,305.5625,"Gomez (unique cat)","",""],
["clothing-pickups-034",30,359.09375,605.25,"Scuba Gear","",""],
["clothing-pickups-035",30,564.4375,454.4375,"Hollow Earth Cap","",""],
["clothing-pickups-036",30,349.90625,615.40625,"Scuba Gear","",""],
["clothing-pickups-037",30,350.75,617.1875,"Scuba Gear","",""],
["parking-garage-033",16,552.15625,498.625,"Oceanwest Parking Garage","",""],
["scoop-container-364",55,347.75,538.6875,"SCOOP Container (on top of containers)","",""],
["scoop-container-365",55,396,337.84375,"SCOOP Container (hangar entrance)","",""],
["scoop-container-366",55,266,364.71875,"SCOOP Container (Cuban Hermes)","",""],
["scoop-container-367",55,382.96875,294.125,"SCOOP Container (lumber yard)","",""],
["hunting-059",51,392.8125,279.125,"Northern Albino Raccoon","",""],
["clothing-pickups-038",30,560.65625,565.625,"Scuba Gear","",""],
["magazine-158",58,410.71875,568.53125,"Book: The Cowboy's Prayer","",""],
["clothing-pickups-039",30,298.15625,521,"Scuba Gear","",""],
["magazine-159",58,471.95312,480.83125,"Body Copy","",""],
["magazine-160",58,479.42813,504.99063,"Legends of Ratface: Vermin Vigilante","",""],
["scoop-container-368",55,559.625,502.03125,"SCOOP Container (explosives)","",""],
["scoop-container-369",55,449.3125,501.28125,"SCOOP Crate (warehouse)","",""],
["golf-004",42,529.3125,548.90625,"Golf Club and Ball (rooftop)","",""],
["hunting-060",51,476.96875,413.875,"Albino American Alligator","",""],
["landmark-065",66,509.53125,578.8125,"Courtland Park Tennis Complex","",""],
["bus-stop-288",21,440.28125,535.8125,"VCIA Circular","",""],
["bus-stop-289",21,296.84375,509.9375,"South Cunningham Dr - A","",""],
["bus-stop-290",21,290.5625,505.5,"Vela Rota Dr - A","",""],
["bus-stop-291",21,290.8125,494.125,"Vela Rota Dr - B","",""],
["bus-stop-292",21,297.9375,499.40625,"Fortuna St","",""],
["bus-stop-293",21,311.21875,497.78125,"Sweetbay Rd - A","",""],
["bus-stop-294",21,310,506.75,"Sweetbay Rd - B","",""],
["bus-stop-295",21,301.9375,515.9375,"South Cunningham Dr - B","",""],
["bus-stop-296",21,299.78125,515.96875,"South Cunningham Dr - C","",""],
["bus-stop-297",21,296,498.65625,"North Cunningham Dr","",""],
["bus-stop-298",21,431.84375,616.5,"Cicada Ave - A","",""],
["bus-stop-299",21,424.15625,614.5625,"Galerina St - A","",""],
["bus-stop-300",21,431.53125,603.125,"Cicada Ave - B","",""],
["bus-stop-301",21,431.71875,610.96875,"Cicada Ave - C","",""],
["bus-stop-302",21,440.53125,614.875,"Palmetto Ave - A","",""],
["bus-stop-303",21,430.6875,624.46875,"Grisette Ave","",""],
["bus-stop-304",21,432.46875,624.28125,"Penny Bun St","",""],
["bus-stop-305",21,440.6875,617.78125,"Palmetto Ave - B","",""],
["bus-stop-306",21,432.90625,612.125,"Formosa Ave","",""],
["bus-stop-307",21,426.15625,615.09375,"Galerina St - B","",""],
["magazine-162",58,425.5625,616.8125,"Pêche","",""],
["scoop-container-370",55,424.90625,536.65625,"SCOOP Container (airport)","",""],
["meteorite-331",54,468.3125,690.34375,"Meteorite Fragment (underwater cave)","",""],
["scoop-container-371",55,292.90625,710.40625,"SCOOP Container (Duke 556)","",""],
["scoop-container-372",55,287.5,708.28125,"SCOOP Container (sticky bombs)","",""],
["scoop-container-373",55,286.5,712.4375,"SCOOP Crate (sniper ammo)","",""],
["parking-garage-034",16,452.40625,588.71875,"Gator Plaza Parking Garage","",""],
["scoop-container-374",55,524.59375,408.40625,"SCOOP Crate (boat storage bay)","",""],
["scoop-container-375",55,291.8125,724.34375,"SCOOP Container (ammunition)","",""],
["clothing-pickups-049",30,554.71875,460.8125,"Scuba Gear","",""],
["scoop-container-376",55,304.96875,721.75,"SCOOP Container (beer)","",""],
["clothing-pickups-041",30,383.78125,589.3125,"Cone Castle Cap","",""],
["clothing-pickups-042",30,431.09375,609.8125,"Tuff Baseball Cap","",""],
["clothing-pickups-043",30,423.625,616.65625,"Luchador Mask","",""],
["clothing-pickups-045",30,320.46875,499.875,"Verdant Shades","",""],
["clothing-pickups-046",30,379.21875,307.4375,"Sports Wrap Shades","",""],
["clothing-pickups-047",30,463.15625,624.3125,"Hawaiian Shirt","",""],
["scoop-container-377",55,477.65625,587.6875,"SCOOP Crate (first floor)","",""],
["scoop-container-378",55,465.8125,618.875,"SCOOP Container (sticky bombs)","",""],
["clothing-pickups-051",30,370.78125,429.0625,"Scuba Gear","",""],
["scoop-container-379",55,295.84375,692.375,"SCOOP Container (military base)","",""],
["scoop-container-380",55,536.46875,513.375,"SCOOP Container (boat)","",""],
["scoop-container-381",55,537.53125,513.71875,"SCOOP Container (boat, other side)","",""],
["clothing-pickups-052",30,307.84375,649.79688,"Captain's Hat","",""],
["hunting-061",51,396.8125,457.78125,"Albino American Alligator","",""],
["parking-garage-035",16,523.09375,502.3125,"Wildlife Zoo Parking","",""],
["scoop-container-382",55,340.40625,259.53125,"SCOOP Container (beach)","",""],
["clothing-pickups-053",30,279.53125,502.03125,"Scuba Gear","",""],
["helipad-057",25,355.875,459.71875,"Leonida State Prison Helipad","",""],
["scoop-container-383",55,278.3125,452.75,"SCOOP Crate (dock)","",""],
["scoop-container-384",55,442.03125,480.8125,"SCOOP Container","",""],
["scoop-container-385",55,552.0625,526.84375,"SCOOP Container","",""],
["gym-011",44,427.5625,619.28125,"Outdoor Gym (Palmetto Ave)","",""],
["fishing-039",50,412.21875,502.4375,"Hotspot - Largemouth Bass","",""],
["clothing-pickups-055",30,470.53125,489.78125,"Lézard Bucket Hat","",""],
["magazine-164",58,487.15625,420.21875,"¡Bombazo!","",""],
["clothing-pickups-056",30,499.8125,459.71875,"Vice Vinyl Shirts and Hats","",""],
["clothing-pickups-057",30,337.53125,295.5,"Scuba Gear","",""],
["car-dealership-006",17,462.65625,584.5,"Gallivanter Dealership","",""],
["car-dealership-007",17,462.65625,580.1875,"Karin Dealership","",""],
["hunting-064",51,514.1875,564.5,"Blue Axanthic Iguana","",""],
["clothing-pickups-058",30,339.3125,699.3125,"Changing Bag (swimwear)","",""],
["clothing-pickups-059",30,299.21875,543.34375,"Changing Bag (swimwear)","",""],
["clothing-pickups-060",30,478.5625,481.96875,"Surgeon Mask","",""],
["scoop-container-388",55,457.25,226.59375,"SCOOP Crate (by the water)","",""],
["hunting-065",51,397.8125,674.90625,"Blue Axanthic Iguana","",""],
["landmark-066",66,457.71875,515.375,"Ryde Me Headquarters","",""],
["scoop-container-386",55,432.875,493.5,"SCOOP Crate (warehouse)","",""],
["luxury-watch-047",57,429.67188,375.78125,"Luxury Watch: B&G Ark Royal Quantum (VR gamer's safe)","",""],
["scoop-container-387",55,575.4375,546.375,"SCOOP Crate (cargo boat)","",""],
["police-station-022",1,516,525.78125,"V.C. Customs and Border Control (Port Vice City)","",""],
["police-station-023",1,436.3125,515.34375,"V.C. Customs and Border Control (VCIA)","",""],
["hunting-066",51,320.625,592.03125,"Super Red Iguana","",""],
["hunting-067",51,332.28125,586.78125,"Super Red Iguana","",""],
["hunting-068",51,318.25,582.28125,"Blue Axanthic and Super Red Iguanas","",""],
["helipad-058",25,468.5,479,"Fleeca Field Stadium Helipad","",""],
["hunting-069",51,368.03125,396.84375,"Mosaic Mottled Duck","",""],
["scoop-container-390",55,571.25,543.6875,"SCOOP Box (roof)","",""],
["parking-garage-036",16,474.78125,481,"Parking Garage (payday loan store)","",""],
["parking-garage-037",16,501.6875,489.71875,"F.L.A.M. Parking Garage","",""],
["clothing-pickups-061",30,453.40625,682.03125,"Scuba Gear","",""],
["scoop-container-391",55,249.40625,361.0625,"SCOOP Crates (2)","",""],
["hunting-071",51,435.21875,642.96875,"Super Red Iguana","",""],
["hunting-072",51,243.75,514.84375,"Leonida Black Panther","",""],
["magazine-165",58,467.875,418.5,"Book: Help Me, Help You, Help Me","",""],
["hunting-073",51,369.1875,490.46875,"Unique Rabbit (soot-spotted cottontail)","",""],
["hunting-074",51,441.9375,681.34375,"Manatees","",""],
["car-meet-007",19,568.5,522.28125,"Car Meet","",""],
["scoop-container-392",55,386.375,297.71875,"SCOOP Container (under the office)","",""],
["scoop-container-393",55,478.28125,460.03125,"SCOOP Container (boat)","",""],
["clothing-pickups-062",30,493.65625,547.21875,"Scuba Gear","",""],
["clothing-pickups-063",30,493.15625,549.25,"Scuba Gear","",""],
["clothing-pickups-064",30,524.34687,359.07812,"Scuba Gear","",""],
["gas-station-063",11,431.71875,624.75,"LTD Gas - Penny Bun St","",""],
["hunting-075",51,559.9375,510.3125,"Bob-Cut Maltese","",""],
["clothing-pickups-065",30,573.875,442.34375,"Scuba Gear","",""],
["clothing-pickups-066",30,387.09375,242.78125,"Scuba Gear","",""],
["hunting-076",51,425.53125,704,"Festive Poodle","",""],
["comics-012",59,484.27188,484.2875,"The Johnsons","",""],
["scoop-container-394",55,411.9375,364.78125,"SCOOP Container (cigars)","",""],
["hunting-077",51,310.15625,560.71875,"Leonida Black Bobcat","",""],
["hunting-078",51,243.5625,522.59375,"Leonida Black Panther","",""],
["landmark-067",66,377.0625,429.625,"Underwater Cave Entrance","",""],
["hunting-079",51,502.84375,442.89688,"Blotched Tabby","",""],
["hunting-080",51,284.71875,399.375,"Albino American Alligator","",""],
["police-station-024",1,275.79062,450.68125,"Coast Guard Station Port Gellhorn","",""],
["gym-012",44,425.59375,715.15625,"Weight Bench (outside the garage)","",""],
["hunting-081",51,476.15625,414.28125,"Mosaic Mottled Duck","",""],
["gym-013",44,345.625,403.40625,"Gym (Starlet Motel)","",""],
["hunting-082",51,530.6875,298.21875,"Humpback Whale","",""],
["scoop-container-395",55,372.375,218.59375,"SCOOP Box (beach)","",""],
["hunting-083",51,423.46875,628.65625,"Spotted Wild Boar","",""],
["hunting-084",51,393.84375,474.3125,"Spotted Wild Boar","",""],
["clothing-pickups-068",30,515.90625,563.34375,"Scuba Gear","",""],
["hunting-085",51,307.625,560.84375,"Super Red Iguana","",""],
["scoop-container-396",55,542.8125,425.25,"SCOOP Crate (sticky bombs)","",""],
["clothing-pickups-069",30,350.375,610.8125,"Scuba Gear","",""],
["police-station-025",1,424.60938,261.40625,"Park Ranger Station: Moreau","",""],
["hunting-086",51,412.625,590.65625,"Leonida Wild White Tom","",""],
["clothing-pickups-070",30,384.96875,590.96875,"Cherry Popper Ice Cream Shirt","",""],
["hunting-087",51,311.40625,591.625,"Blue Axanthic Iguana","",""],
["scoop-container-219",55,463.4375,488.8125,"SCOOP Crate","",""],
["scoop-container-270",55,352.6875,461.34375,"SCOOP Crate","",""],
["scoop-container-301",55,448.3125,576.03125,"SCOOP Crate","",""],
["hunting-088",51,274.875,406.28125,"Spotted Wild Boar","",""],
["hunting-089",51,302.65625,406.875,"Soot-Spotted Cottontail Rabbit","",""],
["helipad-059",25,475.9375,573.75,"Peacock Bay Condominiums Helipads","",""],
["hunting-092",51,322.15625,334.40625,"Leonida Black Bobcat","",""],
["hunting-093",51,350.09375,308.40625,"Spotted Wild Boar","",""],
["hunting-094",51,374.4375,445.09375,"Mosaic Mottled Duck","",""],
["hunting-095",51,346.03125,552.65625,"Soot-Spotted Cottontail Rabbit","",""],
["hunting-096",51,316.625,358.4375,"Albino American Alligator","",""],
["hunting-097",51,422.0625,711.09375,"Super Red Iguana","",""],
["hunting-098",51,306.34375,567.125,"Blue Axanthic Iguana","",""],
["hunting-099",51,409.625,283.28125,"Albino American Alligator","",""],
["hunting-100",51,316.1875,533.57187,"Northern Albino Raccoon","",""],
["landmark-068",66,442.9375,682.34375,"Mandy's House","",""],
["hunting-101",51,343.3125,739,"Northern Albino Raccoon","",""],
["animal-spawn-001",52,424.21875,709,"Balinese","",""],
["luxury-watch-048",57,558.15625,424.53125,"Luxury Watch: B&G Ark Royal Ashore 'Charlie' (dog on the beach)","",""],
["scoop-container-397",55,305.28125,725.78125,"SCOOP Crate (by the hand truck)","",""],
["scoop-container-398",55,542.8125,445.0625,"SCOOP Crate (hospital warehouse, by the red bins)","",""],
["scoop-container-399",55,544.75,444.34375,"SCOOP Crate (hospital storage, by the drums)","",""],
["scoop-container-400",55,421.8125,411.53125,"SCOOP Container (warehouse entrance)","",""],
["magazine-166",58,442.6875,611.5875,"Body Copy","",""],
["magazine-168",58,492.275,451.8125,"Legends of Ratface: Vermin Vigilante","",""],
["magazine-170",58,484.09375,502.1875,"Lethal by Design","",""],
["magazine-171",58,484.25,516.1875,"Orca: A Whole Different Animal","",""],
["magazine-172",58,490.84375,474.4375,"Lights, Camera, Affirmative Action","",""],
["magazine-173",58,569.5,453.3125,"Law & Litigation in Leonida","",""],
["magazine-174",58,564.15625,453.75,"Help Me, Help You, Help Me","",""],
["magazine-175",58,471.375,535.96875,"Children of Wizard Wang","",""],
["magazine-176",58,468.4375,424.71875,"Help Me, Help You, Help Me","",""],
["magazine-177",58,351.8125,608.09375,"Help Me, Help You, Help Me","",""],
["street-food-183",36,480.21875,506.9375,"Las Palomas Restaurant","",""],
["street-food-191",36,561.6875,502.6875,"Chacey's - Ocean Beach","",""],
["bar-144",37,574.84375,475.875,"VYB Bar","",""],
["bar-145",37,573.46875,476.34375,"Doigt d'Or Lobby Bar","",""],
["gym-015",44,511.875,542.125,"Penthouse Gym (Pegassi Residences)","",""],
["street-food-167",36,425.5625,382.9375,"Rib It Up","",""],
["street-food-168",36,311.71875,500.53125,"The Toss Spot - Capri","",""],
["street-food-169",36,308.1875,497.6875,"Better Bread","",""],
["street-food-170",36,359.15625,304.1875,"Boiled Peanuts Stand","",""],
["street-food-171",36,337.09375,556.75,"The Salty Nut Shack","",""],
["street-food-172",36,485.15625,378.9375,"Boiled Peanuts Stand","",""],
["street-food-173",36,507.15625,388.28125,"Big City Coconuts - Waning Sands","",""],
["street-food-174",36,509.03125,388,"Brodies Snack Bar - Waning Sands","",""],
["street-food-175",36,508.71875,385.9375,"Cup & Squeeze","",""],
["street-food-176",36,505.53125,385.9375,"Re:Pear","",""],
["street-food-177",36,501.3125,386.875,"Slushsquatch","",""],
["street-food-178",36,471.8125,312,"Tropical Juice Stand","",""],
["street-food-179",36,439.59375,392.84375,"Mamma B's Homemade Wine","",""],
["street-food-180",36,439.375,393.59375,"The Salty Nut Shack","",""],
["street-food-181",36,439.625,393.3125,"Cody's Famous Fresh Road Grill - Ambrosia","",""],
["street-food-182",36,305.9375,503,"A-Roamer Wild Coffee","",""],
["street-food-184",36,505.21875,513.3125,"Pollo Diablo - Downtown","",""],
["street-food-187",36,502.34375,503.1875,"Re:Pear","",""],
["street-food-188",36,297.75,502.84375,"Rise and Roast","",""],
["street-food-190",36,362.6875,373.28125,"Thrillbilly Mud Club Merch Stall","",""],
["cafe-takeout-123",35,348.6875,620,"Queen's Cream","",""],
["cafe-takeout-122",35,548.8125,558.9375,"Scoop Daddy","",""],
["cafe-takeout-117",35,557.71875,457.28125,"Ajax Gym Poolside Bar","",""],
["cafe-takeout-118",35,574.125,514.75,"Romeo Cole Ice Cream","",""],
["cafe-takeout-119",35,571.90625,527.625,"Merry Berry","",""],
["cafe-takeout-120",35,501.3125,394.71875,"Ice Cream Cafe","",""],
["cafe-takeout-121",35,395.21875,419.65625,"Tucker's Citrus Farms Cafe","",""],
["scoop-container-401",55,464.40625,488.96875,"SCOOP Crate (main warehouse)","",""],
["scoop-container-416",55,470.625,519.1875,"SCOOP Crate","",""],
["scoop-container-402",55,439.0625,487.84375,"SCOOP Crate","",""],
["scoop-container-403",55,413.5625,607.15625,"SCOOP Crate (behind the dumpsters)","",""],
["scoop-container-404",55,312.96875,712.53125,"SCOOP Crate (store storeroom)","",""],
["scoop-container-405",55,458.125,583.96875,"SCOOP Crate","",""],
["scoop-container-406",55,494.625,470.8125,"SCOOP Crates (2)","",""],
["scoop-container-407",55,545.5625,511.71875,"SCOOP Crate (National Guard warehouse)","",""],
["scoop-container-417",55,573.53125,544.3125,"SCOOP Container (cargo barge)","",""],
["scoop-container-408",55,452.125,498.84375,"SCOOP Crate","",""],
["scoop-container-409",55,449.28125,498.5625,"SCOOP Crate (warehouse)","",""],
["scoop-container-410",55,317.15625,404.0625,"SCOOP Crate (Lando Corp warehouse)","",""],
["scoop-container-411",55,537.15625,567.6875,"SCOOP Crate (workshop)","",""],
["scoop-container-412",55,494.03125,469.875,"SCOOP Crate (north of the building)","",""],
["scoop-container-413",55,508.90625,445.4375,"SCOOP Crate","",""],
["scoop-container-418",55,466.75,493.96875,"SCOOP Crate (No Parking shutters)","",""],
["scoop-container-414",55,402.59375,585.0625,"SCOOP Crate (inside a shipping container)","",""],
["scoop-container-415",55,413.25,548.53125,"SCOOP Crate (loading bay)","",""],
["scoop-container-419",55,529.78125,535.84375,"2x SCOOP Containers","",""],
["scoop-container-420",55,460,510.28125,"SCOOP Crate (blue bins)","",""],
["landmark-069",66,379.65625,451.5625,"Nudist Hippie Resort","",""],
["landmark-070",66,494.625,502.4375,"University of Vice City","",""],
["landmark-071",66,486.84375,547.625,"Sahara Headquarters","",""],
["landmark-072",66,410.15625,261.40625,"The Clubhouse Nudist Camp","",""],
["landmark-073",66,286.125,507.0625,"Capri Country Club","",""],
["landmark-074",66,470.53125,307.1875,"Lost Haven Cemetery","",""],
["landmark-075",66,558.90625,480.28125,"Hummingbird Park Baseball Stadium","",""],
["clothing-pickups-071",30,301.96875,438.875,"Gellhorn Raceway Cap","",""],
["clothing-pickups-072",30,478.65625,472.9375,"Raffia Panama Hat","",""],
["clothing-pickups-074",30,544.34375,496.25,"Scuba Gear","",""],
["clothing-pickups-075",30,537.3125,489.78125,"Scuba Gear","",""],
["clothing-pickups-076",30,311.75,425.1875,"Dirt Merchants Merchandise","",""],
["clothing-pickups-077",30,474.9375,275.5625,"Scuba Gear","",""],
["clothing-pickups-079",30,432.875,633.3125,"Changing Bag (swimwear)","",""],
["clothing-pickups-080",30,425.625,701.46875,"Scuba Gear","",""],
["clothing-pickups-081",30,454.46875,500.3125,"Delgado & Sons T-Shirts","",""],
["clothing-pickups-082",30,432.71875,656.03125,"Scuba Gear","",""],
["clothing-pickups-083",30,431,656.75,"Scuba Gear","",""],
["clothing-pickups-084",30,508.875,508.75,"Scuba Gear","",""],
["clothing-pickups-085",30,449.6875,690.21875,"Island Dreams Merchandise","",""],
["clothing-pickups-086",30,578.75,505.59375,"Scuba Gear","",""],
["clothing-pickups-088",30,320.96875,551.53125,"Changing Bag (swimwear)","",""],
["clothing-pickups-089",30,449.15625,689.78125,"Changing Bag (swimwear)","",""],
["clothing-pickups-090",30,466.9875,726.90313,"Scuba Gear","",""],
["clothing-pickups-073",30,308.0625,650.5,"Bancroft's Bracelet","",""],
["gym-016",44,263.4375,528.8125,"Beach Gym (Belpoint)","",""],
["gym-019",44,475.25,468.96875,"Weight Bench (La Perle Backyard)","",""],
["gym-018",44,375.5375,607.95938,"Patio Gym (Watson Bay)","",""],
["hunting-107",51,315.65625,573.46875,"Leonida Black Bobcat","",""],
["animal-spawn-002",52,474.67188,288.34375,"Bengal","",""],
["animal-spawn-003",52,514.09375,396.84375,"Bullworth Longhair","",""],
["animal-spawn-004",52,451.34375,666.5625,"Bottlenose Dolphin","",""],
["animal-spawn-005",52,422.34375,622.28125,"House Mouse","",""],
["hunting-105",51,249.71875,702.1875,"Blue Axanthic Iguana","",""],
["hunting-102",51,454.96875,343.78125,"Albino American Alligator","",""],
["animal-spawn-006",52,264.0625,527.84375,"Bald Eagle","",""],
["hunting-110",51,343.5,375.15625,"White River Otter","",""],
["animal-spawn-007",52,363.4375,587.3125,"Big Brown Bat","",""],
["hunting-108",51,566.03125,513.21875,"Northern Albino Raccoon","",""],
["animal-spawn-008",52,444.0625,624.1875,"Mutated Mottled Duck","",""],
["gym-017",44,290.34375,497.875,"Garage Gym (Capri)","",""],
["gym-020",44,422.65625,706.625,"Weight Bench (Under the House)","",""],
["hunting-109",51,454,680.78125,"Super Red Iguana","",""],
["animal-spawn-009",51,374.3125,280.90625,"Gulf Coast Box Turtle","",""],
["hunting-103",51,413.03125,243.40625,"Albino American Alligator","",""],
["gym-021",44,489.96875,459.46875,"Weight Bench (La Perle Front Yard)","",""],
["hunting-106",51,425.78125,619,"Blue Axanthic Iguana","",""],
["gym-022",44,491.96875,468.40625,"Weight Bench (Bayside Apartments)","",""],
["hunting-111",51,380.75,400.9375,"Albino American Alligator","",""],
["hunting-112",51,347.1875,383.15625,"Golden Fox","",""],
["hunting-104",51,515.03125,345.9375,"Albino American Alligator","",""],
["gym-023",44,519.9875,389.83438,"Garage Gym (Waning Sands)","",""],
["fire-station-019",2,303.34375,719.78125,"Mile Zero Fire Station","",""],
["car-dealership-008",17,506.6875,445.375,"Coil Dealership","",""],
["luxury-watch-049",57,525.375,577.28125,"Luxury Watch: B&G Ark Royal Ashore Chrono (Platinum & White)","",""],
["clothing-pickups-092",30,505.71875,512.625,"Scuba Gear","",""],
["animal-spawn-010",52,282.875,503.1875,"Indian Peacock","",""],
["armor-spawn-003",32,424.53125,555.8125,"Body Armor","",""],
["landmark-076",66,282.78125,737.21875,"Secret Entrance (Mile Zero Air Station)","",""],
["helipad-060",25,485.90625,560.15625,"The Borough Condominiums Helipad","",""],
["landmark-077",66,375.28125,427.53125,"Underwater Cave Entrance","",""],
["scoop-container-421",55,434.0625,595.125,"SCOOP Crate (By the Lumber Stacks)","",""],
["armor-spawn-004",32,368.40625,603.46875,"Body Armor","",""],
["clothing-pickups-098",30,486.0625,586.84375,"Scuba Gear","",""],
["clothing-pickups-103",30,368.59375,614.3125,"Changing Bag (swimwear)","",""],
["clothing-pickups-099",30,364.09375,609.1875,"Scuba Gear","",""],
["clothing-pickups-100",30,351.28125,601.875,"Scuba Gear","",""],
["clothing-pickups-104",30,346.1875,603.34375,"Changing Bag (swimwear)","",""],
["clothing-pickups-105",30,349.53125,610.46875,"Changing Bag (swimwear)","",""],
["clothing-pickups-097",30,462.21875,588.125,"Dodos Rising Cap","",""],
["clothing-pickups-101",30,475.625,532.5,"Scuba Gear","",""],
["clothing-pickups-102",30,316.375,713.75,"Scuba Gear","",""],
["clothing-pickups-095",30,393.03125,675.15625,"Cool Glasses","",""],
["clothing-pickups-096",30,384.4375,280.71875,"J & L Baseball Caps","",""],
["scoop-container-422",55,421.5625,560.40625,"SCOOP Crate","",""],
["scoop-container-426",55,483,482.75,"SCOOP Crate","",""],
["scoop-container-423",55,468.53125,291.78125,"SCOOP Container","",""],
["scoop-container-424",55,461.28125,485.96875,"SCOOP Crate","",""],
["scoop-container-425",55,434.53125,475.40625,"SCOOP Crate","",""],
["gym-024",44,485.09375,460.03125,"Weight Bench (La Perle Back Yard)","",""],
["gym-025",44,442.30313,696.1,"Stationary Bike (Under the House)","",""],
["parking-garage-038",16,558.0625,500.03125,"Vice City Parking Department (Police Headquarters)","",""],
["parking-garage-041",16,557.5,496.875,"Cruda y Asi Parking Garage","",""],
["gym-026",44,530.25,470.5,"Stationary Bike (Garage)","",""],
["parking-garage-042",16,485.125,517.1875,"Plus Parking","",""],
["parking-garage-040",16,504.75,549.9375,"Monezza Heights Parking Garage","",""],
["clothing-pickups-107",30,492.5625,360.78125,"Pollo Diablo Cap","",""],
["parking-garage-039",16,557.65625,429.375,"Aichi Condominiums Parking Garage","",""],
["L1",68,556,424.4,"Vice Regal","Washington Beach, Vice Beach",""],
["L13",68,573.4,455.3,"Albany Hotel","Washington Beach, Vice Beach",""],
["L17",68,574,469.5,"Crystal","Ocean Beach, Vice Beach",""],
["L18",68,573,471.9,"Sachem","Ocean Beach, Vice Beach",""],
["L20",68,572.9,476.3,"The Atoll","Ocean Beach, Vice Beach",""],
["L22",68,575.4,479.6,"Bayfront Heights","Ocean Beach, Vice Beach",""],
["L25",68,574.8,483.5,"Dominion Hotel","Shore Dr, Ocean Beach, Vice Beach",""],
["L32",68,573.7,489,"Hotel Dixon","Shore Dr, Ocean Beach, Vice Beach",""],
["L35",68,573.3,490.8,"Paramour Hotel","Shore Dr, Ocean Beach, Vice Beach",""],
["L40",68,572.6,494.4,"Boardwalk","Shore Dr, Ocean Beach, Vice Beach",""],
["L41",68,572.5,495.1,"Hotel Neptune","Shore Dr, Ocean Beach, Vice Beach",""],
["L42",68,572.4,495.5,"Parsons Hotel","Shore Dr, Ocean Beach, Vice Beach",""],
["L45",68,572.3,498,"Seashell Hotel","Shore Dr, Ocean Beach, Vice Beach",""],
["L47",68,572.3,499.1,"Cortez Hotel","Shore Dr, Ocean Beach, Vice Beach",""],
["L49",68,572.1,499.9,"Atlantis Hotel","Shore Dr, Ocean Beach, Vice Beach",""],
["L50",70,572,500.4,"Seahorse","Shore Dr, Ocean Beach, Vice Beach",""],
["L51",68,571.9,500.9,"Cordelia","Shore Dr, Ocean Beach, Vice Beach",""],
["L85",70,568,465.9,"Vice Museum of Art","Ocean Beach, Vice Beach",""],
["L86",68,567.9,462.9,"Fence","Vice Beach",""],
["L87",70,565.4,460.2,"Firefly Plaza","Vice Beach",""],
["L91",74,313.5,426.5,"Supermarket","Port Gellhorn",""],
["L96",71,544.4,446.2,"Hospital","Vice Beach",""],
["L101",70,556,456.8,"Vice Beach Welcome Mural","Vice Beach",""],
["L127",76,502.3,570.3,"Tennis Stadium","Catalan Key",""],
["L130",70,513.5,545.8,"Pegassi Residences South Tower","Tequesta Retreat, Vice City",""],
["L131",70,512.1,541.9,"Pegassi Residences North Tower","Tequesta Retreat, Vice City",""],
["L151",70,512.7,474.2,"Redwood Suites","Rialto Islands",""],
["L160",70,510.6,380.1,"Construction Site","Waning Sands",""],
["L161",11,502.5,380.7,"Arrow Gas Station","Waning Sands",""],
["L163",74,501.6,385.4,"Evergreen Mall","Waning Sands",""],
["L164",71,482.4,411.8,"Water Tower","Leonard County",""],
["L166",73,487.4,423.7,"Parking Lot","Belville",""],
["L168",70,513.3,442.2,"Construction Site","Vice Decor District, Vice City",""],
["L174",70,496.7,469,"Park","Crosstown, Vice City",""],
["L175",74,497,458.3,"Archez","Stockyard, Vice City",""],
["L178",70,499.9,472.1,"Crescent","Bayside, Vice City",""],
["L179",70,497.4,476.3,"Archipelago (N)","Bayside, Vice City",""],
["L180",72,502,475.5,"Tennis court","Bayside, Vice City",""],
["L182",70,502.9,482.5,"Gemini Tower","Delphino Cir, Bayside, Vice City",""],
["L185",68,503,485.6,"The Sumerian","Delphino Cir, Bayside, Vice City",""],
["L188",68,496.4,495.3,"The Celtica Hotel","Catalan Blvd, Downtown, Vice City",""],
["L192",70,470.6,489.7,"Venture Apts North","Rockridge, Vice City",""],
["L193",70,470.9,492.2,"Venture Apts South","Rockridge, Vice City",""],
["L194",70,471.6,486.4,"7071 Warren Thacker Manor","Rockridge, Vice City",""],
["L195",75,471.4,483.5,"Lou's","Rockridge, Vice City",""],
["L199",71,469.1,488.8,"Rockridge Neighborhood Service Center","Rockridge, Vice City",""],
["L200",70,468.2,493.9,"Navaro Shipping Terminal","Rockridge, Vice City",""],
["L205",70,494.5,508.2,"Arcadia Towers (N)","Downtown, Vice City",""],
["L208",70,497.5,521.2,"Megamundo","Catalan Blvd, Downtown, Vice City",""],
["L216",73,433.6,514.9,"Autograph Hangar 2","Vice City International Airport",""],
["L223",70,494.5,529.7,"Gico? Huxley Hotels","Downtown, Vice City",""],
["L229",70,488.8,542.7,"Vice Tower","Tequesta, Vice City",""],
["L232",70,487.3,547.5,"Sahara HQ","Tequesta, Vice City",""],
["L240",70,478.7,553.2,"Grand Majestic","Tequesta, Vice City",""],
["L241",70,481.4,555.1,"International Online Unlimited","Tequesta, Vice City",""],
["L255",73,491.8,613.6,"Stiltsville Bridge","Mariana County",""],
["L256",71,463,620.7,"Fuzzard Power Station (N)","Peregrine Bay",""],
["L257",72,430.3,620.1,"Beacon","Hamlet",""],
["L258",74,432.4,615.9,"Rattlers","Hamlet",""],
["L259",75,431.7,622.4,"Te Invito","Hamlet",""],
["L262",71,419.4,608.9,"Hamlet Water Tower","Hamlet",""],
["L263",71,413.4,598.7,"Sewage Treatment Plant","Hamlet",""],
["L264",71,432.5,585.3,"Radio Mast","Bluegrass",""],
["L265",70,403.4,652.5,"Sunrise RV Park","Mariana County",""],
["L269",71,406,724.5,"Cell Tower","Route 1, Key Lento",""],
["L273",71,377.3,724.8,"Air Force Radar Station","Maroon Key",""],
["L274",73,373.5,725.3,"Blimp","Maroon Key",""],
["L276",71,315.6,724.5,"Radio Tower","Mariana County",""],
["L277",70,311.9,729.6,"Guard Booth","Mariana County",""],
["L278",70,365,454.1,"Warehouse","Kelly County",""],
["L279",71,364.4,450.2,"Cell Tower","Kelly County",""],
["L280",71,352.6,461.7,"Water Tower","Kelly County",""],
["L282",74,310.9,430.9,"Mod shop","Port Gellhorn",""],
["L284",74,313,423,"Bingo Hall","Port Gellhorn",""],
["L290",71,318,416.5,"Police station","Port Gellhorn",""],
["L292",74,307.1,415.4,"Supermarket","Port Gellhorn",""],
["L295",75,309.6,413.9,"Red Raccoon Diner","Port Gellhorn",""],
["L301",71,309.3,401.4,"Radio Tower","Port Gellhorn",""],
["L302",70,313.5,405.4,"Port Gellhorn Smokestack","Port Gellhorn",""],
["L305",71,352,406.3,"Radio Mast","Kelly County",""],
["L306",75,347.9,402.7,"Taco Bomb","Historic Route 628, Kelly County",""],
["L307",70,346,402.2,"Starlet Motel Sign","Kelly County",""],
["L309",68,321.2,375.4,"Easy Inn Motel","Moonstone Hwy, Port Gellhorn",""],
["L311",71,316.4,369.7,"Tank","Port Gellhorn",""],
["L312",73,326.6,361.6,"Bridge","Port Gellhorn",""],
["L313",74,313.4,391.2,"Uncle Jack's Liquor","Port Gellhorn",""],
["L314",71,312.7,369.9,"Water Tower","Port Gellhorn",""],
["L315",74,318.1,372.4,"Schlott Construction","Port Gellhorn",""],
["L316",74,317.5,375.1,"Car Wash","Port Gellhorn",""],
["L322",70,269.8,366.4,"Dry Dock","Port Gellhorn",""],
["L323",70,263.8,364.5,"Container Crane (1)","Port Gellhorn",""],
["L324",68,568.1,461.6,"Hotel Valetta","Vice Beach",""],
["L333",73,408.2,719.8,"Marina","Key Lento",""],
["L334",74,411.3,721.5,"Hair salon","Route 1, Key Lento",""],
["L335",74,412.7,720.4,"Clothes shop","Route 1, Key Lento",""],
["L336",71,448.1,687.9,"Cell Tower","Key Lento",""],
["L341",74,450.1,678.7,"24/7 Supermarket","Key Lento",""],
["L346",69,389,523.3,"Three Toe Lake","Vice City",""],
["L347",74,310.3,408,"Burnout Scooters","Port Gellhorn",""],
["L354",71,294.6,712.1,"Mile Zero Air Station","Goose Key",""],
["L357",75,432,620.1,"Mexican Restaurant","Hamlet",""],
["L363",74,432.3,617.6,"Burger Shot","Hamlet",""],
["L364",74,432.3,617.2,"Vinylism","Hamlet",""],
["L371",74,430.3,624.4,"Treasured Trash","Hamlet",""],
["L373",72,579.8,514.1,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L374",72,579.6,511.3,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L375",72,578.7,506.6,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L376",72,579.5,501.2,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L377",72,579.8,497.1,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L378",72,580.3,493.1,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L379",72,580.7,488.4,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L380",72,581.3,484.5,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L381",72,581.8,480.8,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L383",70,507.2,540.1,"Pegassi Residences West Tower","Tequesta Retreat, Vice City",""],
["L387",68,500.4,549.8,"Akio Hotel","Tequesta Retreat, Vice City",""],
["L399",70,417.7,407.4,"Sugar Mill","Allied Crystal, Ambrosia",""],
["L400",70,428.2,390.9,"Silo","Allied Crystal, Ambrosia",""],
["L401",70,418.8,395.5,"Tank","Allied Crystal, Ambrosia",""],
["L402",71,386,416.3,"Tucker's Tower","Kelly County",""],
["L403",70,426.4,378.5,"W. Blanco's Cuban Foods","Ambrosia",""],
["L406",74,427.7,381.4,"Xero Gas Station","Ambrosia",""],
["L408",6,483.4,464.3,"Jeudy's Food Depot","La Perle, Vice City",""],
["L419",74,477,475.3,"Simon's Tires","La Perle, Vice City",""],
["L432",73,520.9,504.3,"Port Vice City Tunnel","Vice City",""],
["L440",72,509,512.4,"V-Rock Café","Shoreline, Vice City",""],
["L447",72,449.5,720.3,"Underwater Research Station","Mariana County",""],
["L449",70,491.6,472.5,"What's Cooking","Crosstown, Vice City",""],
["L465",70,504.4,429.1,"Lake","Vice-Dale County",""],
["L470",70,567.1,471.3,"Lombank","Ocean Beach, Vice Beach",""],
["L472",70,438.5,429.7,"Waste Transfer Services","Ambrosia",""],
["L477",70,444.9,528.8,"Allied Air Hangar","Vice City International Airport",""],
["L478",70,498.4,459,"Glamour Clothing","Stockyard, Vice City",""],
["L485",70,496,461.3,"Goliath","Crosstown, Vice City",""],
["L486",72,504.4,490.5,"Panos Plaza","Bayside, Vice City",""],
["L490",70,492.1,465.9,"Going Spare","Crosstown, Vice City",""],
["L491",70,491.3,467.3,"Shunters","Crosstown, Vice City",""],
["L493",70,491,469.1,"Kirkwood Distribution","Crosstown, Vice City",""],
["L499",70,485.9,549.7,"Ficroth Capital","Tequesta, Vice City",""],
["L501",70,477.2,558.2,"Lombank","Tequesta, Vice City",""],
["L504",70,439.4,685,"House B","Key Lento",""],
["L505",70,439.5,683.8,"House C","Key Lento",""],
["L506",70,440.1,683.1,"House D","Key Lento",""],
["L512",72,386.8,363.4,"Thrillbilly Mud Club","Route 32, Kelly County",""],
["L513",70,347.3,409.7,"Radio Mast","Kelly County",""],
["L524",70,497.5,517,"Buckme","Catalan Blvd, Downtown, Vice City",""],
["L528",69,347.5,337.7,"Mount Waffles","Kelly County",""],
["L529",69,372.1,346,"Mount Mountain","Kelly County",""],
["L530",69,404.8,312.9,"Mount Kalaga","Lummox County",""],
["L532",69,334.1,388,"Easy Hill","Kelly County",""],
["L533",72,530.1,434.3,"Leaf Links Golf Club","Vice-Dale County",""],
["L535",70,277.1,348.7,"Refinery","Port Gellhorn",""],
["L536",70,288.5,356.4,"Factory","Port Gellhorn",""],
["L537",71,304.1,390.4,"Church","Port Gellhorn",""],
["L540",73,497.6,546.3,"Tequesta Retreat Bridge","Tequesta Retreat, Vice City",""],
["L544",71,357,614.5,"Watson Bay Water Tower","Watson Bay",""],
["L549",70,494.6,384.8,"Evergreen Mall Sign","Waning Sands",""],
["L551",71,490.5,487.7,"J.C. Anglin United States Courthouse","Crosstown, Vice City",""],
["L564",73,550.3,467,"Bridge","Rialto Islands",""],
["L565",68,457.2,527.8,"X Hotel","Vice City",""],
["L567",73,507.9,507.2,"Marina","Shoreline, Vice City",""],
["L569",68,503.5,527.6,"Clarissa Hotel","Downtown, Vice City",""],
["L582",70,489.7,508.6,"Parking Garage","Downtown, Vice City",""],
["L590",72,418.9,366.9,"Ambrosia Raceway Park","Ambrosia",""],
["L596",70,302.2,395.7,"Repair & Salvage","Port Gellhorn",""],
["L597",73,289.3,375.9,"Train Bridge","Port Gellhorn",""],
["L602",73,515.6,476.6,"Vice Pass","Rialto Islands",""],
["L611",68,571.7,491.5,"Kington Hotel","Ocean Beach, Vice Beach",""],
["L613",73,490.1,481,"Metro Station","Crosstown, Vice City",""],
["L615",74,314,389.2,"Crossroad Park Minimall","Port Gellhorn",""],
["L619",22,351,618.2,"Marina","Watson Bay",""],
["L625",70,428.5,660.6,"Grassrivers Visitor Center","Mariana County",""],
["L630",71,501,552.7,"Tequesta Retreat Park","Tequesta Retreat, Vice City",""],
["L631",72,336,298.2,"Spaceship House","Leonida",""],
["L634",69,472.4,519,"Vice River","Vice City",""],
["L635",71,309.4,402.2,"Transformer Station","Port Gellhorn",""],
["L651",73,484.5,631.5,"Bridge","Mariana County",""],
["L652",73,490.9,564.8,"Bridge","Vice City",""],
["L653",73,517.6,576,"Bridge","Vice-Dale County",""],
["L654",73,537.9,542.6,"Bridge","Vice-Dale County",""],
["L655",73,353.3,352.3,"Train Bridge","Kelly County",""],
["L657",71,420,379.4,"Water Tower","Ambrosia",""],
["L671",70,503.1,507,"Shoreline Market","Vice City",""],
["L672",70,298.3,488,"Train Bridge","Capri",""],
["L677",74,469.6,487.5,"Cipher Mall","Rockridge, Vice City",""],
["L679",74,509.5,451.7,"Gas Station","Stockyard, Vice City",""],
["L685",70,484.4,505.6,"Construction Site","Downtown, Vice City",""],
["L687",68,497.2,515,"Chariot Empire Suites","Catalan Blvd, Downtown, Vice City",""],
["L688",71,419.1,600.9,"Main Prison Building","Hamlet",""],
["L689",70,544.8,519.5,"Container Crane #9","Port Vice City",""],
["L690",70,547.7,522,"Container Crane #8","Port Vice City",""],
["L691",70,550.8,524.7,"Container Crane #7","Port Vice City",""],
["L692",70,554.2,527.4,"Container Crane #6","Port Vice City",""],
["L693",70,558.4,530.8,"Container Crane #5","Port Vice City",""],
["L694",70,554.6,535.2,"Container Crane #4","Port Vice City",""],
["L695",70,551.4,536,"Container Crane #3","Port Vice City",""],
["L696",70,546.6,536.9,"Container Crane #2","Port Vice City",""],
["L697",70,541.6,537.9,"Container Crane #1","Port Vice City",""],
["L702",70,494.9,466.2,"Status Auto Resort","Crosstown, Vice City",""],
["L704",70,456.1,527.1,"Judith's","Vice City",""],
["L706",70,492.6,509.5,"Arcadia Towers (S)","Downtown, Vice City",""],
["L707",73,310.1,344.7,"Bridge","Port Gellhorn",""],
["L708",73,430.6,514.3,"Autograph Hangar 1","Vice City International Airport",""],
["L710",70,497.1,502.1,"Break Inn","Catalan Blvd, Downtown, Vice City",""],
["L714",72,516.1,475.4,"Tennis Court","Rialto Islands",""],
["L726",74,357.2,616.8,"Hair salon","Watson Bay",""],
["L733",70,396.9,543.5,"Goliath","Mariana County",""],
["L734",72,592,446.5,"Submerged Tank","Vice-Dale County",""],
["L744",70,498.6,476.7,"Archipelago (S)","Bayside, Vice City",""],
["L745",70,475.6,508.5,"Calle Creativa","Little Cuba, Vice City",""],
["L747",70,481.9,538.3,"Temple Park","Tequesta, Vice City",""],
["L748",69,480.4,492.5,"Lake","Crosstown, Vice City",""],
["L761",70,446.3,679.5,"Donovan Roeder Jr. Community Center","Key Lento",""],
["L762",74,423.6,710.2,"Supermarket","Key Lento",""],
["L802",73,344,347.3,"Train Tunnel","Kelly County",""],
["L803",71,304,397.9,"Water Tower","Port Gellhorn",""],
["L804",70,302.8,392.4,"Water Tank","Port Gellhorn",""],
["L805",72,297.9,397.9,"Soccer Field","Port Gellhorn",""],
["L810",73,306.4,433.8,"Bridge","Port Gellhorn",""],
["L811",70,303.4,395.2,"Repair & Salvage","Port Gellhorn",""],
["L820",70,312.6,431.1,"Guardhouse","Port Gellhorn",""],
["L824",71,501.9,516.8,"Shoreline Park","Downtown, Vice City",""],
["L825",73,440.4,661,"Bridge","Key Lento",""],
["L826",73,456,672.8,"Bridge","Key Lento",""],
["L827",71,303.6,715.2,"Control Tower","Mariana County",""],
["L828",71,302.6,711.6,"Radar Tower","Mariana County",""],
["L829",71,305,710.3,"Hangar","Mariana County",""],
["L830",71,301.9,709.5,"Weather Radar","Mariana County",""],
["L835",72,454.5,277.6,"Giant Fish Building","Leonida",""],
["L836",70,517.7,506.3,"Watson Island Sea Port","Vice-Dale County",""],
["L843",73,523.3,418.7,"Bridge","Vice-Dale County",""],
["L844",69,371.4,316.5,"Domed Hills","Lummox County",""],
["L848",70,418.8,720.3,"Cal's House","Key Lento",""],
["L879",71,463,622.7,"Fuzzard Power Station (S)","Peregrine Bay",""],
["L880",71,465.5,627.5,"Fuzzard Power Station (1)","Peregrine Bay",""],
["L881",71,465.4,628.6,"Fuzzard Power Station (2)","Peregrine Bay",""],
["L882",71,465.4,630.1,"Fuzzard Power Station (3)","Peregrine Bay",""],
["L883",70,502.6,522.8,"Sculpture","Shoreline, Vice City",""],
["L884",71,427.9,463.9,"Water Tower","Leonard County",""],
["L885",70,441.6,484.6,"Water Tower","Balsero, Vice City",""],
["L886",73,425.7,360,"Bridge","Ambrosia",""],
["L887",70,431.8,355.2,"Parking Lot","Ambrosia",""],
["L888",71,447.7,409,"Radio Tower","Ambrosia",""],
["L893",70,572.7,465.9,"Parking Lot","Ocean Beach, Vice Beach",""],
["L902",72,362.9,619.7,"Outdoor Movie Screen","Watson Bay",""],
["L905",73,373.2,280.1,"Train Bridge","Leonida",""],
["L906",69,376.5,281,"River","Leonida",""],
["L907",71,482.2,580.6,"Vice City Hall","Peacock Bay, Vice City",""],
["L909",70,492.4,482.1,"Empty Lot","Crosstown, Vice City",""],
["L913",70,484.3,516.6,"Limit HQ","Downtown, Vice City",""],
["L914",71,421,597.4,"Prison Tower (1)","Prison, Hamlet",""],
["L915",71,426.1,598.2,"Prison Tower (2)","Prison, Hamlet",""],
["L916",71,430.4,600.7,"Prison Tower (3)","Prison, Hamlet",""],
["L917",71,428.9,603,"Prison Tower (4)","Prison, Hamlet",""],
["L918",71,420.7,603.6,"Prison Tower (5)","Prison, Hamlet",""],
["L919",71,417.8,600.3,"Prison Tower (6)","Prison, Hamlet",""],
["L921",70,425.2,387.8,"Office Building","Allied Crystal, Ambrosia",""],
["L922",70,425.9,393.4,"Warehouse","Allied Crystal, Ambrosia",""],
["L926",72,412.4,374.9,"Football Stadium","Ambrosia",""],
["L943",75,307.8,376.7,"Mason's Shrimp Shack","Port Gellhorn",""],
["L945",70,305.7,404,"Pier","Port Gellhorn",""],
["L946",70,304.5,405.4,"Pier","Port Gellhorn",""],
["L947",70,306.9,398.1,"Juice Fruit Sign","Port Gellhorn",""],
["L952",74,314.1,409.1,"Hair salon","Port Gellhorn",""],
["L955",70,313.2,413.8,"Park","Port Gellhorn",""],
["L959",70,315.3,422.9,"Welcome to Port Gellhorn Sign","Port Gellhorn",""],
["L977",70,478.9,498.2,"Lake","Crosstown, Vice City",""],
["L982",75,484.2,545.6,"Cafe Carraway","SW 4th Ave, Tequesta, Vice City",""],
["L990",69,297.9,392.6,"Canal","Port Gellhorn",""],
["L996",72,383.4,295,"MacAlister Gold Mine","Leonida",""],
["L1006",74,424.9,489.6,"Tisha-Wocka Flea Market","Tisha-Wocka, Vice City",""],
["L1007",69,283.9,634.2,"Mariana Island","Mariana County",""],
["L1015",72,575.2,499.9,"Muscle Sands","Ocean Beach, Vice Beach",""],
["L1017",70,442.7,683,"Yellow House","Key Lento",""],
["L1019",70,443.2,682.2,"White House","Key Lento",""],
["L1025",70,557.4,473.8,"Parking Garage","Ocean Beach, Vice Beach",""],
["L1030",70,492.8,512.2,"Parking Lot","Downtown, Vice City",""],
["L1042",71,452.9,674.7,"Cell Tower","Key Lento",""],
["L1043",70,463.3,563,"Wholesale Furniture Outlet","Calderone Ave, Southside, Vice City",""],
["L1049",70,426.3,402.6,"Warehouse","Allied Crystal, Ambrosia",""],
["L1050",70,424.5,402.7,"Warehouse","Allied Crystal, Ambrosia",""],
["L1051",70,422.5,403.7,"Warehouse","Allied Crystal, Ambrosia",""],
["L1052",70,428,392.1,"Tank","Allied Crystal, Ambrosia",""],
["L1053",70,428.9,393.6,"Tank","Allied Crystal, Ambrosia",""],
["L1054",70,417.4,402,"Warehouse","Allied Crystal, Ambrosia",""],
["L1060",70,496.3,486.5,"Cospace","Bayside, Vice City",""],
["L1062",70,300.1,388.3,"Trailer Park","Port Gellhorn",""],
["L1063",72,528.6,594.8,"Underwater Ruins","Vice-Dale County",""],
["L1064",72,311.7,518.6,"Capri City Jackals Stadium","Capri",""],
["L1065",70,449.9,404.6,"Sugar Fields","Ambrosia",""],
["L1068",69,309.4,559.7,"Bobcat Key","Mariana County",""],
["L1069",69,324.9,443,"Corkscrew Hill","Port Gellhorn",""],
["L1086",70,266.1,366.1,"Container Crane (2)","Port Gellhorn",""],
["L1087",70,272.7,368.5,"Container Crane (3)","Port Gellhorn",""],
["L1092",73,462.8,532.5,"Bus Parking Lot","Vice City",""],
["L1098",75,469,487.6,"Bite","Rockridge, Vice City",""],
["L1099",74,468.9,487.1,"Bump & Grind","Rockridge, Vice City",""],
["L1100",74,469.2,486.9,"Harmon & Fenix","Rockridge, Vice City",""],
["L1102",74,469.9,487,"ShoreFront","Rockridge, Vice City",""],
["L1104",8,313.2,391.9,"Pawn Shop","Port Gellhorn",""],
["L1108",74,497.3,458.6,"Marco Wholesale Footwear","Stockyard, Vice City",""],
["L1112",70,425.7,390,"Guard Booth","Allied Crystal, Ambrosia",""],
["L1113",73,436.2,515.5,"Autograph Flight Support Building","Vice City International Airport",""],
["L1119",71,311.8,405.6,"Radio Tower","Port Gellhorn",""],
["L1127",73,308.2,356.9,"Train Bridge","Port Gellhorn",""],
["L1139",70,567.4,469.5,"Sandeep Plaza","Thompson Ave, Ocean Beach, Vice Beach",""],
["L1149",73,505.9,482.7,"Marina","Bayside, Vice City",""],
["L1159",70,346.1,403.7,"Pool","Starlet Motel, Kelly County",""],
["L1188",11,384.5,586.6,"Gas Station","Mariana County",""],
["L1203",70,309.3,711.6,"Water Tower","Mariana County",""],
["L1235",70,513.5,402.3,"Lake Bonner","Waning Sands",""],
["L1240",70,442.5,614.7,"Whiz","Hamlet",""],
["L1274",73,444.8,536.3,"Metromover station","Vice City International Airport",""],
["L1275",70,428.2,514.6,"Autograph","Vice City International Airport",""],
["L1279",73,486.1,509.9,"Metro station","Downtown, Vice City",""],
["L1289",70,422.6,520.5,"Runway","Vice City International Airport",""],
["L1290",70,422.9,544.5,"Runway","Vice City International Airport",""],
["L1303",70,432.2,614.8,"Parking Lot","Hamlet",""],
["L1309",70,303.1,435,"Golf Carts","Port Gellhorn",""],
["L1310",69,494.6,390.6,"Canal","Leonard County",""],
["L1311",69,563.1,463.5,"Canal","Vice Beach",""],
["L1312",73,549.9,423.7,"Bridge","Vice Beach",""],
["L1313",73,545,435.7,"Bridge","Vice Beach",""],
["L1315",70,449.2,678.9,"Marbles","Key Lento",""],
["L1316",73,465.6,653.5,"Bridge","Mariana County",""],
["L1320",7,491.4,474.2,"Liquor Store","Miramar Dr, Crosstown, Vice City",""],
["L1322",69,534.2,432.2,"Lake","Leaf Links, Vice Beach",""],
["L1328",73,432.2,353.6,"Boat Ramp","Ambrosia",""],
["L1336",73,435,391.5,"Bridge","Ambrosia",""],
["L1337",70,440.3,685.5,"Intersection","Key Lento",""],
["L1338",72,408.6,381.6,"Baseball Field","Ambrosia",""],
["L1340",69,346.4,314.6,"Maple Syrup Hill","Lummox County",""],
["L1341",69,356.1,351.8,"Manifest Canyon","Kelly County",""],
["L1344",71,419.5,599.2,"Prison Building","Hamlet",""],
["L1346",71,423.2,597.8,"Prison Building","Hamlet",""],
["L1347",71,421.8,600.3,"Prison Building","Hamlet",""],
["L1350",69,385.3,356.9,"River","Kelly County",""],
["L1353",68,459.1,537.4,"Banner Hotel & Spa","Vice City",""],
["L1354",70,485.6,487.2,"Parking Garage","Crosstown, Vice City",""],
["L1356",69,428.1,340.5,"River","Leonida",""],
["L1357",70,447.8,594.8,"Fuzzard Drain Canal","Vice-Dale County",""],
["L1362",70,499.5,601.1,"Lighthouse","Catalan Key",""],
["L1366",70,575.9,465.2,"Parking Lot","Ocean Beach, Vice Beach",""],
["L1373",70,556.8,455,"P","SW 4th St, Vice Beach",""],
["L1377",72,515.5,463.2,"Piano","Vice-Dale County",""],
["L1378",70,503.5,453,"162°S","Stockyard, Vice City",""],
["L1379",70,500.4,457.8,"Bohemia","Stockyard, Vice City",""],
["L1381",70,419,713.9,"Chip's Body Shop","Key Lento",""],
["L1382",35,460.4,586.2,"Peewees","Southside, Vice City",""],
["L1383",70,315.9,389.7,"Gellhorn Roadhouse","Port Gellhorn",""],
["L1385",71,421.7,602,"Prison Building","Hamlet",""],
["L1406",73,423.2,334.3,"Bridge","Leonida",""],
["L1407",73,426.7,336.2,"Escher Bridge","Leonida",""],
["L1408",73,381.2,614.7,"Bridge","Mariana County",""],
["L1409",73,370.1,611.6,"Bridge","Watson Bay",""],
["L1412",21,570.3,461.2,"Bus Stop","Washington Beach, Vice Beach",""],
["L1414",21,570.4,463.5,"Bus Stop","Vice Beach",""],
["L1415",21,566.1,500,"Bus Stop","Ocean Beach, Vice Beach",""],
["L1416",21,499.3,495.7,"Bus Stop","Catalan Blvd, Shoreline, Vice City",""],
["L1417",21,470.6,488.6,"Bus Stop","Rockridge, Vice City",""],
["L1419",21,500.8,456.2,"Bus Stop","Stockyard, Vice City",""],
["L1427",70,358.7,736.5,"Boat Ramp","Abismo Key",""],
["L1432",73,312.5,419.6,"Parking Lot","Port Gellhorn",""],
["L1442",70,423.3,397.3,"Tank","Allied Crystal, Ambrosia",""],
["L1458",73,414.3,627.5,"Bridge","Mariana County",""],
["L1461",69,399.3,759.8,"Vake Island","Mariana County",""],
["L1469",76,559,514.5,"Tennis Court","Ocean Beach, Vice Beach",""],
["L1470",72,559.1,517.8,"Pool","Ocean Beach, Vice Beach",""],
["L1472",70,546.2,512.7,"National Coast Guard","Vice-Dale County",""],
["L1480",70,528,532.3,"Tunnel Entrance","Port Vice City",""],
["L1491",70,458.4,569.1,"PTT YOUNGIN$ Illegal Goods Store","Southside, Vice City",""],
["L1495",70,384.3,587.8,"Paradise Garage","Watson Bay",""],
["L1504",74,504.3,442.9,"Clothes shop","Vice Decor District, Vice City",""],
["L1506",21,502.4,480.9,"Bus Stop","Rialto Cswy, Bayside, Vice City",""],
["L1507",72,505.7,444.6,"Fake Tunnel Mural","Vice Decor District, Vice City",""],
["L1522",70,419.1,394.1,"Tank","Allied Crystal, Ambrosia",""],
["L1523",70,420.3,393.5,"Tank","Allied Crystal, Ambrosia",""],
["L1526",70,418.5,400.3,"Warehouse","Allied Crystal, Ambrosia",""],
["L1531",70,415.1,283.2,"Train Tunnel","Lummox County",""],
["L1536",74,444.9,675.3,"Arrow Gas Station","Route 1, Key Lento",""],
["L1540",70,492.8,489.7,"Big House","Crosstown, Vice City",""],
["L1543",74,313.3,402,"Supermarket","Port Gellhorn",""],
["L1544",70,329.1,443.8,"Turn 16","Gellhorn International Raceway",""],
["L1545",70,334.7,430.5,"Turn 18","Gellhorn International Raceway",""],
["L1546",70,320.8,442.7,"Turn 20","Gellhorn International Raceway",""],
["L1547",70,301.3,477.7,"Turn 32","Gellhorn International Raceway",""],
["L1548",73,320.9,500,"Bridge","Capri",""],
["L1550",69,432,315.2,"Mount Leonida","Lummox County",""],
["L1551",69,308.6,501.3,"Tortoise Lake","Capri",""],
["L1553",69,386.4,462.5,"Emerald Springs","",""],
["L1555",74,557.7,456.9,"Hobbs Milford","SW 4th St, Vice Beach",""],
["L1556",69,204.7,473.9,"Gulf of Leonida","",""],
["L1558",69,430.5,762,"Leonida Straits","",""],
["L1559",70,324,664.4,"Dudz Island","Mariana County",""],
["L1563",70,422.1,298.7,"Dawson Dam","Lummox County",""],
["L1567",72,501.6,357.6,"Racetrack","Leonard County",""],
["L1570",72,415.4,617.5,"Boone Speedway","Hamlet",""],
["L1571",70,423.3,612.2,"Church","Hamlet",""],
["L1574",74,425.9,617.3,"Supermarket","Hamlet",""],
["L1590",70,460,577.2,"Strip Mall","El Joven Blvd, Southside, Vice City",""],
["L1594",70,462.5,584.8,"Baller Dealership","El Joven Blvd, Southside, Vice City",""],
["L1596",70,450.6,582.5,"Juicy Joes","Southside, Vice City",""],
["L1598",74,454.9,588.4,"Gator Plaza","Southside, Vice City",""],
["L1601",70,446.4,574.6,"WLC Community Centre","Southside, Vice City",""],
["L1603",73,443.2,490.1,"Railyard","Balsero, Vice City",""],
["L1604",70,506.9,418.6,"Vice City Casino Racetrack","Vice-Dale County",""],
["L1605",70,448.8,576.2,"Schlott Construction","Calderone Ave, Southside, Vice City",""],
["L1608",74,447.5,577.9,"Motorcycle Customs Shop","Southside, Vice City",""],
["L1609",70,448.3,581,"Mattress Madness","Calderone Ave, Southside, Vice City",""],
["L1610",70,449.9,585.1,"Vapid Dealership","Southside, Vice City",""],
["L1614",74,316.5,533.9,"Clothes shop","Capri",""],
["L1615",70,309.9,522.7,"Welcome Sign","Capri",""],
["L1619",74,307.9,518.6,"Xero Gas Station","Capri",""],
["L1622",70,451.3,589.6,"Spender's","Southside, Vice City",""],
["L1625",73,473.2,521.2,"Bridge","Vice City",""],
["L1646",70,498.8,462.2,"Vice City Shopping Plaza","Crosstown, Vice City",""],
["L1654",73,481.9,529,"Parking Garage","Downtown, Vice City",""],
["L1655",70,500.5,454.5,"Redford Gallery","Stockyard, Vice City",""],
["L1656",70,499.6,453.6,"Avis","Stockyard, Vice City",""],
["L1660",70,501.1,453.6,"Lârss & Elbö","Stockyard, Vice City",""],
["L1668",70,499.5,457.1,"84","Stockyard, Vice City",""],
["L1669",70,499.2,460.8,"Bean Machine","Crosstown, Vice City",""],
["L1670",70,498.6,460.9,"247 Supermarket","Crosstown, Vice City",""],
["L1671",70,499.8,461.3,"Al Dentes","Crosstown, Vice City",""],
["L1672",70,498,461.9,"Allure Resort Services","Crosstown, Vice City",""],
["L1673",70,497.7,462.5,"Orion K","Crosstown, Vice City",""],
["L1676",74,412.9,294.4,"Gun shop","Lummox County",""],
["L1696",70,505.7,515.5,"Shoreline Market","Vice City",""],
["L1698",70,492.4,501,"Downtown Metro Station","NE 5th St, Downtown, Vice City",""],
["L1709",70,499.9,454.5,"The Hub Gallery","Stockyard, Vice City",""],
["L1717",74,313.4,390.2,"Tobacco","Port Gellhorn",""],
["L1724",70,498.9,458.2,"Deadzombie","Stockyard, Vice City",""],
["L1725",70,498.7,458.6,"Evoke","Stockyard, Vice City",""],
["L1726",71,308.8,516.7,"Footbridge","Capri",""],
["L1728",70,287.5,516.9,"Pier","Capri",""],
["L1734",70,311.2,513.3,"Water Tank","Capri",""],
["L1735",71,313.9,512.9,"Water Tower","Capri",""],
["L1742",69,462.3,574.2,"Park","El Joven Blvd, Southside, Vice City",""],
["L1743",70,468.9,542.9,"Church","SW 4th St, Salton, Vice City",""],
["L1745",75,456.9,590.6,"Chacey's","El Joven Blvd, Southside, Vice City",""],
["L1746",71,452.7,583.3,"Cell Tower Lot","Southside, Vice City",""],
["L1750",70,451.9,574,"Church","Southside, Vice City",""],
["L1751",73,442.7,630.4,"Lock","Peregrine Bay",""],
["L1752",73,449,592.4,"Lock","Vice-Dale County",""],
["L1753",73,457.1,565.8,"Lock","Vice City",""],
["L1756",73,311.2,538.7,"Bridge","Mariana County",""],
["L1782",73,380.9,483.2,"Marina","Buckskin",""],
["L1786",74,559.1,455.7,"Fleeca","SW 4th St, Vice Beach",""],
["L1789",74,558.7,456.9,"Eye & Dry","SW 4th St, Vice Beach",""],
["L1790",74,559.2,457,"Diamond Dawgs","SW 4th St, Vice Beach",""],
["L1797",70,558,455.5,"Glazin' Glory","SW 4th St, Vice Beach",""],
["L1817",69,222.7,411.6,"Sandbars","Kelly County",""],
["L1825",70,472.8,653.6,"Corsair Key","Mariana County",""],
["L1826",70,356.5,356.1,"Train Tunnel","Kelly County",""],
["L1829",72,381.2,486.3,"Casino","Buckskin",""],
["L1831",70,468.3,294.2,"Dam","Lummox County",""],
["L1846",70,294.2,464.4,"Turn 34","Gellhorn International Raceway",""],
["L1847",70,290.1,446.7,"Turn 2","Gellhorn International Raceway",""],
["L1848",70,404.2,336.2,"Ambrosia Hill","Kelly County",""],
["L1849",73,337.8,320.6,"Train Tunnel","Lummox County",""],
["L1850",70,381.3,388.2,"Bridge Ridge","Kelly County",""],
["L1851",69,377.1,411.4,"Lollipop Ridge","Kelly County",""],
["L1852",69,398.1,366.3,"Thrillbilly Hill","Kelly County",""],
["L1859",70,310.8,477.4,"Turn 27","Gellhorn International Raceway",""],
["L1860",73,411.2,578.6,"Train Bridge","Leonida",""],
["L1861",73,442.4,570.9,"Train Bridge","Vice-Dale County",""],
["L1862",71,575.8,467.1,"Public Restrooms","Ocean Beach, Vice Beach",""],
["L1863",73,289.2,494.1,"Drawbridge","Capri",""],
["L1867",70,557.2,456.8,"Catalyst Realty","SW 4th St, Vice Beach",""],
["L1868",70,556.8,456.8,"Lulu","SW 4th St, Vice Beach",""],
["L1870",74,558.7,457.5,"Papasco's","Vickery Dr, Vice Beach",""],
["L1871",70,540.3,410.9,"Bridge","Vice-Dale County",""],
["L1874",70,531.7,577,"Public Restrooms","Gloriana Key",""],
["L1875",70,525.5,473.9,"Bridge","Rialto Islands",""],
["L1876",70,532.7,471.9,"Bridge","Rialto Islands",""],
["L1886",70,529.8,576.2,"Parking Lot","Gloriana Key",""],
["L1892",70,295.3,521.3,"Breakwater","Capri",""],
["L1916",20,490.7,317.7,"Train Station","Millport",""],
["L1919",70,299.1,456.1,"Turn 31","Gellhorn International Raceway",""],
["L1920",69,441.1,273.3,"River","Lummox County",""],
["L1922",69,335.4,430.2,"Carousell Hill","Kelly County",""],
["L1926",70,338.6,418.7,"Kelly Hill","Kelly County",""],
["L1927",69,333.6,401,"Starlet Hill","Kelly County",""],
["L1928",70,382.2,400.5,"River","Kelly County",""],
["L1930",70,430.1,618.3,"Stage","Hamlet",""],
["L1933",74,500.6,463.2,"Josefina","Crosstown, Catalan Blvd, Vice City",""],
["L1934",74,500.8,462.9,"Bruiser? Skate Shop","Catalan Blvd, Crosstown, Vice City",""],
["L1947",73,403.5,274.3,"Railyard","Lummox County",""],
["L1954",71,472.8,556.8,"Police station","Tequesta, Vice City",""],
["L1984",70,488.2,294,"Port","Millport",""],
["L2000",70,391.9,269.7,"Mount Lummox","Moreau",""],
["L2026",70,512.3,566.9,"Vice City Oceanarium","Catalan Key",""],
["L2030",72,506.6,414.9,"Vice City Casino","Vice-Dale County",""],
["L2031",71,471.3,387.4,"Broadcast Tower","Leonard County",""],
["L2032",70,499.9,414.5,"Crys","Leonard County",""],
["L2033",69,259.4,681.3,"Riquezas Keys","Mariana County",""],
["L2034",70,559.7,457.1,"Parlor WO13","SW 4th St, Vice Beach",""],
["L2035",70,565.5,511.7,"The Anderson","Ocean Beach, Vice Beach",""],
["L2036",70,563.9,510.6,"Palometa Seafood Restaurant","Ocean Beach, Vice Beach",""],
["L2100",75,442.5,613.4,"Bite","Hamlet",""],
["L2150",74,565,510.6,"Fleeca","Ocean Beach, Vice Beach",""],
["L2151",74,562,495,"Frills & Fancy","Shorefront Ave, Ocean Beach, Vice Beach",""],
["L2155",70,563.9,511.5,"Lombank","Ocean Beach, Vice Beach",""],
["L2161",70,557.8,497.1,"Pharmacy","Ocean Beach, Vice Beach",""],
["L2165",70,563,497.3,"Bean Machine","Ocean Beach, Vice Beach",""],
["L2173",70,564.9,489.2,"Electrical","Ocean Beach, Vice Beach",""],
["L2178",74,563.7,486.8,"Hobbs Milford","Ocean Beach, Vice Beach",""],
["L2181",70,561.1,473.7,"Void","Ocean Beach, Vice Beach",""],
["L2183",70,567,471.9,"Ocean Beach Pharmacy","Thompson Ave, Ocean Beach, Vice Beach",""],
["L2187",70,386.2,376.4,"Train Tunnel","Kelly County",""],
["L2188",70,560.9,472.2,"Juxta Gallery","Ocean Beach, Vice Beach",""],
["L2193",70,567.8,469.9,"Pharaoh","Ocean Beach, Vice Beach",""],
["L2195",70,567.3,473,"Electrotoke","Ocean Beach, Vice Beach",""],
["L2198",73,425.3,459.1,"Train Bridge","Leonida",""],
["L2210",70,512,562.4,"Vice City Oceanarium","Catalan Key",""],
["L2211",70,515.2,562.5,"Vice City Oceanarium","Catalan Key",""],
["L2215",70,516.6,565.1,"Vice City Oceanarium","Catalan Key",""],
["L2216",70,511,565,"Vice City Oceanarium","Catalan Key",""],
["L2217",70,517.5,568.6,"Vice City Oceanarium","Catalan Key",""],
["L2219",70,512.7,568.3,"Vice City Oceanarium","Catalan Key",""],
["L2220",70,517.5,564,"Vice City Oceanarium","Catalan Key",""],
["L2224",70,517,567.4,"Vice City Oceanarium","Catalan Key",""],
["L2229",70,567.2,470,"Oceanside Style","Thompson Ave, Ocean Beach, Vice Beach",""],
["L2230",70,561,473.2,"Luna","Ocean Beach, Vice Beach",""],
["L2233",70,567.3,473.7,"City Picnic Market","Ocean Beach, Vice Beach",""],
["L2244",70,498.4,336.1,"Train Tunnel","Lummox County",""],
["L2245",11,346,477.8,"Gas Station","Kelly County",""],
["L2262",70,563.9,429.7,"Lifeguard Tower","Washington Beach, Vice Beach",""],
["L2263",70,558.8,423.2,"Lifeguard Tower","Washington Beach, Vice Beach",""],
["L2265",74,501.7,441.7,"Fufu","Vice Decor District, Vice City",""],
["L2276",70,468.2,546.6,"Car Park","SW 7th Ave, Salton, Vice City",""],
["L2291",70,486.7,516.4,"Parking Lot","Downtown, Vice City",""],
["L2292",70,483.5,519.7,"Excavator Parking Lot","Downtown, Vice City",""],
["L2301",70,474,512.3,"Café Coyote","Little Cuba, Vice City",""],
["L2311",70,465,507.2,"DJB Shipyard","Westbrook Dr, Salton, Vice City",""],
["L2324",70,488,515.4,"Parking Lot","Downtown, Vice City",""],
["L2326",70,485.2,520.2,"Parking Lot","Downtown, Vice City",""],
["L2337",70,486.8,511.7,"Parking Lot","Downtown, Vice City",""],
["L2351",70,469.7,533.3,"Partytown USA","Salton, Vice City",""],
["L2352",70,468,505,"Perfecto Boatyard & Marina","Little Cuba, Vice City",""],
["L2355",70,492.3,499.5,"Parking Lot","Downtown, Vice City",""],
["L2356",70,492.3,494.8,"Parking Lot","Downtown, Vice City",""],
["L2360",6,459.3,577.6,"Mami's Grocery Market","El Joven Blvd, Southside, Vice City",""],
["L2361",26,459.5,577.4,"A1 Fashions","El Joven Blvd, Southside, Vice City",""],
["L2376",70,486.1,481.9,"The Flamingrill","Crosstown, Vice City",""],
["L2377",70,486.1,482.9,"Carnicero","Crosstown, Vice City",""],
["L2380",74,294.9,506.7,"Hair salon","Capri",""],
["L2381",74,296.7,503.2,"Clothes shop","Capri",""],
["L2382",74,294.9,501.7,"Shoe shop","Capri",""],
["L2383",74,294.9,500,"Clothes shop","Capri",""],
["L2400",6,480.5,465.2,"Vetiver Minimarket","La Perle, Vice City",""],
["L2403",74,473.4,421.9,"Hair salon","Belville",""],
["L2404",74,471.1,421.8,"Electronics shop","Belville",""],
["L2406",74,360.7,617.5,"Gun shop","Watson Bay",""],
["L2420",70,559.5,502.2,"Construction Site","Ocean Beach, Vice Beach",""],
["L2423",70,459.8,533.7,"Banner Parking Garage","Salton, Vice City",""],
["L2424",70,462.7,532.9,"Gas Station","Salton, Vice City",""],
["L2425",70,456.7,534.8,"Parking Lot","Vice City International Airport",""],
["L2428",70,462.4,543.2,"G. Hanson","Salton, Vice City",""],
["L2431",70,422.8,551.7,"Hangars","Vice City International Airport",""],
["L2433",70,452.8,560.6,"Service Gate","Vice City International Airport",""],
["L2436",70,453.1,559.6,"Electric Substation","Vice City International Airport",""],
["L2440",75,450.4,574.7,"Food","SW 3rd Ave, Southside, Vice City",""],
["L2445",70,457.7,526.4,"X Hotel Parking Lot","Vice City",""],
["L2446",73,460,525.1,"Covered Parking Lot","Vice City",""],
["L2451",70,450.5,572.3,"Cash For Scrap Scrapyard","Southside, Vice City",""],
["L2452",70,451,592.7,"Gator Plaza Sign","Southside, Vice City",""],
["L2453",70,454.6,601.9,"Apollo Aggregates","Peregrine Bay",""],
["L2454",70,452.5,490.5,"Lake","Balsero, Vice City",""],
["L2467",70,345.2,369.9,"Train Bridge","Kelly County",""],
["L2471",68,451.9,511.1,"Break Inn","Salton, Vice City",""],
["L2473",73,468,510.3,"Bridge","Vice City",""],
["L2475",74,312.3,389.7,"Money Shift","Port Gellhorn",""],
["L2478",70,313.6,393.7,"Complete Tools","Port Gellhorn",""],
["L2483",73,430.3,345.1,"Train Bridge","Leonida",""],
["L2485",70,493.9,311.5,"Lake","Millport, Lummox County",""],
["L2487",69,419.8,654.2,"Lake","Mariana County",""],
["L2488",70,451.6,322,"Lake","Lummox County",""],
["L2489",70,421.3,302,"Kalaga Reservoir","Lummox County",""],
["L2490",69,458.3,289.4,"Lake Tallaloko","Lummox County",""],
["L2492",73,486.6,538.1,"Metro Station","Tequesta, Vice City",""],
["L2494",69,407.7,285,"Lake","Lummox County",""],
["L2495",70,493.7,488.6,"Bus Loop","Bayside, Vice City",""],
["L2497",69,423.2,315.4,"Lake","Lummox County",""],
["L2498",70,398.6,284.9,"Train Bridge","Redhill",""],
["L2501",70,496.6,512.3,"Park","Downtown, Vice City",""],
["L2503",69,410.3,563,"Lake","Mariana County",""],
["L2505",70,471.2,493.7,"Vicycle","Rockridge, Vice City",""],
["L2506",70,472.1,493,"Go Postal","Rockridge, Vice City",""],
["L2507",70,442.6,612.5,"Welcome to Hamlet\" Sign","Hamlet",""],
["L2517",74,501.8,442.8,"R","Vice Decor District, Vice City",""],
["L2518",70,499.9,443.3,"Infinity Tower","Vice Decor District, Vice City",""],
["L2537",70,565.8,516.7,"Alpha","Ocean Beach, Vice Beach",""],
["L2541",70,456.9,508.8,"Ride & Glide","Salton, Vice City",""],
["L2552",70,451,518.2,"Electric Substation","Vice City International Airport",""],
["L2553",70,453.8,515.2,"Parking Lot","Salton, Vice City",""],
["L2558",70,461.6,515.4,"Parking Lot","Salton, Vice City",""],
["L2559",70,463.3,514,"Gas Station","Salton, Vice City",""],
["L2565",70,479.8,510.6,"Park","Vice City",""],
["L2573",70,498.3,511.7,"Parking Lot","Downtown, Vice City",""],
["L2574",70,498.1,508.2,"Parking Lot","Downtown, Vice City",""],
["L2575",70,496.2,508.5,"Parking Lot","Downtown, Vice City",""],
["L2584",70,556.7,474.2,"Go Postal Office","Ocean Beach, Vice Beach",""],
["L2585",70,486.9,550.1,"Ficroth Capital Garage","Tequesta, Vice City",""],
["L2591",73,466,516.8,"Bus Station","Salton, Vice City",""],
["L2598",70,475.3,273.9,"Overkeel","Lummox County",""],
["L2599",70,567.1,516.9,"Adelphila? Jewelry","Ocean Beach, Vice Beach",""],
["L2600",70,447.8,681.1,"Key Lento Sign","Key Lento",""],
["L2603",71,296.8,498.7,"Cell Tower","Capri",""],
["L2604",71,461.3,563.1,"Cell Tower","Calderone Ave, Southside, Vice City",""],
["L2606",70,440.8,612.3,"Welcome to Hamlet\" Sign","Hamlet",""],
["L2607",70,441.8,613.3,"Hamlet Platinum(?) Plaza","Hamlet",""],
["L2608",70,560.9,497.7,"Park","Ocean Beach, Vice Beach",""],
["L2609",70,442.5,615.1,"Binco","Hamlet",""],
["L2611",70,442.5,613.7,"Mio","Hamlet",""],
["L2612",70,442.5,614.3,"Fleeca","Hamlet",""],
["L2613",70,442.1,615.3,"Cash...","Hamlet",""],
["L2615",74,442.5,614,"Paperclips","Hamlet",""],
["L2616",70,461.1,595.9,"Construction Site","Peregrine Bay",""],
["L2620",69,295.2,372.1,"Bocamar Bay","Port Gellhorn",""],
["L2624",70,556.6,473.5,"Third Eye","Ocean Beach, Vice Beach",""],
["L2628",70,575.3,461.1,"Y Vice City","Washington Beach, Vice Beach",""],
["L2640",70,564,484.3,"Paño Rojo","Ocean Beach, Vice Beach",""],
["L2643",73,444,395.4,"Train Bridge","Ambrosia",""],
["L2644",73,473.6,366.9,"Train Bridge","Leonard County",""],
["L2645",73,321.4,359.5,"Bridge","Port Gellhorn",""],
["L2646",73,431,314.7,"Tunnel","Lummox County",""],
["L2647",69,394.4,294.4,"River","Lummox County",""],
["L2649",73,335.2,306,"Train Tunnel","Lummox County",""],
["L2650",73,350.6,293.2,"Train Tunnel","Lummox County",""],
["L2651",73,364,287.1,"Train Tunnel","Lummox County",""],
["L2652",73,382.3,278.6,"Train Tunnel","Lummox County",""],
["L2653",69,413.3,246.1,"Saint Attaway Islands","Lummox County",""],
["L2654",73,430.8,282.3,"Train Bridge","Lummox County",""],
["L2655",73,432.9,346.9,"Bridge","Leonida",""],
["L2656",69,440.7,316.5,"River","Lummox County",""],
["L2657",73,314.5,355.8,"Train Bridge","Port Gellhorn",""],
["L2658",73,300.5,354.5,"Train Bridge","Port Gellhorn",""],
["L2659",73,317.3,360.2,"Train Bridge","Port Gellhorn",""],
["L2660",69,475.1,298.6,"River","Lummox County",""],
["L2661",73,354.6,370.1,"Bridge","Kelly County",""],
["L2662",73,347.9,378,"Bridge","Kelly County",""],
["L2663",73,370.8,397.2,"Bridge","Kelly County",""],
["L2664",70,303.3,453.3,"Turn 6B","Gellhorn International Raceway",""],
["L2668",70,319.9,426.9,"Turn 5","Gellhorn International Raceway",""],
["L2670",70,323.9,425.8,"Turn 6","Gellhorn International Raceway",""],
["L2671",70,337.6,435.7,"Turn 10","Gellhorn International Raceway",""],
["L2672",70,338,439.7,"Turn 11","Gellhorn International Raceway",""],
["L2673",70,335.8,442.8,"Turn 12","Gellhorn International Raceway",""],
["L2674",70,337,445.7,"Turn 13","Gellhorn International Raceway",""],
["L2675",70,331.3,446.5,"Turn 14","Gellhorn International Raceway",""],
["L2676",70,328.2,447.7,"Turn 15","Gellhorn International Raceway",""],
["L2677",70,315.5,432.3,"Turn","Gellhorn International Raceway",""],
["L2678",70,329.1,426.6,"Turn 7","Gellhorn International Raceway",""],
["L2679",70,305.6,449.1,"Turn 3","Gellhorn International Raceway",""],
["L2680",70,313.2,435.1,"Turn 4","Gellhorn International Raceway",""],
["L2681",70,304.8,432.3,"Turn 41","Gellhorn International Raceway",""],
["L2682",70,306.7,436.5,"Turn 42","Gellhorn International Raceway",""],
["L2683",70,297.4,447.8,"Turn 1","Gellhorn International Raceway",""],
["L2684",70,317.7,449.4,"Turn 22","Gellhorn International Raceway",""],
["L2685",70,286.7,449.7,"Turn 37","Gellhorn International Raceway",""],
["L2686",70,287.8,445.8,"Turn 38","Gellhorn International Raceway",""],
["L2687",70,291.2,443,"Turn 39","Gellhorn International Raceway",""],
["L2688",70,294.4,443.4,"Turn 40","Gellhorn International Raceway",""],
["L2689",70,311.3,443.1,"Turn 4B","Gellhorn International Raceway",""],
["L2690",70,312.6,438,"Turn 4C","Gellhorn International Raceway",""],
["L2691",70,315.3,472.2,"Turn 25","Gellhorn International Raceway",""],
["L2692",70,313.3,473.7,"Turn 26","Gellhorn International Raceway",""],
["L2693",70,306.9,476.4,"Turn 28","Gellhorn International Raceway",""],
["L2694",70,305.4,473.7,"Turn 29","Gellhorn International Raceway",""],
["L2695",70,304.1,472.7,"Turn 30","Gellhorn International Raceway",""],
["L2696",70,293.2,470.1,"Turn 33","Gellhorn International Raceway",""],
["L2697",70,290.5,459,"Turn 35","Gellhorn International Raceway",""],
["L2698",70,285.2,455.9,"Turn 36","Gellhorn International Raceway",""],
["L2699",70,293.5,445.6,"Turn","Gellhorn International Raceway",""],
["L2700",70,292.3,451.2,"Turn","Gellhorn International Raceway",""],
["L2701",70,312.2,454.9,"Turn 5B","Gellhorn International Raceway",""],
["L2702",70,311.1,467.8,"Turn 8C","Gellhorn International Raceway",""],
["L2703",70,306.3,469.3,"Turn 9C","Gellhorn International Raceway",""],
["L2704",70,305.2,467.6,"Turn 10C","Gellhorn International Raceway",""],
["L2705",70,303.6,465.8,"Turn 11C","Gellhorn International Raceway",""],
["L2706",70,316.5,458.1,"Turn 23","Gellhorn International Raceway",""],
["L2707",70,317,464.5,"Turn 24","Gellhorn International Raceway",""],
["L2708",71,425.1,603,"Prison Building","Hamlet",""],
["L2709",71,423.2,602.9,"Prison Building","Hamlet",""],
["L2710",71,423.4,599.3,"Prison Building","Hamlet",""],
["L2711",71,425.2,599.3,"Prison Building","Hamlet",""],
["L2712",71,426.6,601.5,"Prison Building","Hamlet",""],
["L2713",71,426.5,600.1,"Prison Building","Hamlet",""],
["L2714",71,427.9,600.3,"Prison Building","Hamlet",""],
["L2715",71,429,601.5,"Prison Building","Hamlet",""],
["L2716",71,423.4,601.2,"Prison Building","Hamlet",""],
["L2717",71,425.2,601.2,"Prison Building","Hamlet",""],
["L2721",71,421.8,598.7,"Prison Building","Hamlet",""],
["L2723",71,420.4,602.8,"Prison Building","Hamlet",""],
["L2731",70,540.3,491.3,"Vercetti Estate","Starfish Island",""],
["L2732",73,521.3,385.5,"Bridge","Waning Sands",""],
["L2733",73,518.7,379.7,"Bridge","Waning Sands",""],
["L2734",70,336.4,426.5,"Turn 8","Gellhorn International Raceway",""],
["L2735",70,338.7,429.1,"Turn 9","Gellhorn International Raceway",""],
["L2737",73,434.9,396.1,"Train Bridge","Ambrosia",""],
["L2738",70,428.9,398,"Guard Booth","Allied Crystal, Ambrosia",""],
["L2739",70,423.6,476.9,"Lake","Vice-Dale County",""],
["L2740",70,471.7,456.7,"Lake","Leonard County",""],
["L2742",70,445.6,673.9,"Welcome to The Keys\" Sign","Route 1, Key Lento",""],
["L2743",70,572.7,497.8,"Fruitshots","Huevo St, Ocean Beach, Vice Beach",""],
["L2744",70,497.3,522.6,"The Grain of Truth","Downtown, Vice City",""],
["L2745",70,495.6,522.6,"Diangelo","Downtown, Vice City",""],
["L2747",70,473.1,491.8,"Little Gems Jewellery","Rockridge, Vice City",""],
["L2755",70,274.1,451.5,"Berth","Kelly County",""],
["L2757",9,476.2,480.6,"Zeke's Gadgets","Rockridge, Vice City",""],
["L2758",70,476.3,480.8,"Video Forever","Rockridge, Vice City",""],
["L2759",70,476.1,480.4,"Joyeria Empenos","Rockridge, Vice City",""],
["L2761",73,520.1,559.7,"Bridge","Vice-Dale County",""],
["L2762",72,504,575.7,"Tennis Court","Catalan Key",""],
["L2763",72,499.2,573.3,"Tennis Court","Catalan Key",""],
["L2764",72,500.1,575.2,"Tennis Court","Catalan Key",""],
["L2781",70,382.8,482.9,"Bridge","Buckskin",""],
["L2784",70,327.1,493.4,"Interchange","Kelly County",""],
["L2785",70,487.5,457.6,"Fire Station","La Perle",""],
["L2805",70,397.1,352.1,"Train Bridge","Kelly County",""],
["L2814",70,495.7,519.5,"Parking Lot","Downtown, Vice City",""],
["L2816",70,421.5,299.6,"Bridge","Lummox County",""],
["L2824",70,475.5,511.5,"El Rincón Notorio","Little Cuba, Vice City",""],
["L2852",70,247.1,437.1,"Crude Islands","Kelly County",""],
["L2867",74,506.7,443.5,"Hair salon","Vice Decor District, Vice City",""],
["L2875",74,307.5,414.5,"Gas station","Port Gellhorn",""],
["L2881",70,414.7,419.5,"Train Bridge","Kelly County",""],
["L2882",70,417.5,420.2,"Train Bridge","Kelly County",""],
["L2883",70,359.4,347.5,"Tunnel","Kelly County",""],
["L2884",73,316.4,717,"Marina","Goose Key",""],
["L2888",70,338.7,431.1,"Tunnel","Port Gellhorn International Raceway",""],
["L2890",69,311.7,589.5,"Cove","Bobcat Key",""],
["L2891",73,431.7,657.8,"Marina","Mariana County",""],
["L2894",36,579.6,512.9,"Tamarro","Ocean Beach, Vice Beach",""],
["L2895",70,329.8,440.7,"Turn 17","Gellhorn International Raceway",""],
["L2896",70,321.7,444.5,"Turn 21","Gellhorn International Raceway",""],
["L2897",70,332,434.7,"Turn 19","Gellhorn International Raceway",""],
["L2898",70,289.4,463.4,"Turn 33B","Gellhorn International Raceway",""],
["L2899",70,370.4,428.3,"Cave","Emerald Springs",""],
["L2904",70,497.7,522.6,"Copyshop","Downtown, Vice City",""],
["L2905",70,444.1,676.9,"The Captain's Cabins","Key Lento",""],
["L2911",20,485.4,524.9,"Metro Station","Downtown, Vice City",""],
["L2936",70,435.3,690.2,"Parking Lot","Key Lento",""],
["L2937",70,423.6,325.6,"Footbridge","Lummox County",""],
["L2939",70,422.6,323.6,"Footbridge","Lummox County",""],
["L2941",69,423.3,324.6,"Waterfall","Lummox County",""],
["L2942",70,387.4,242.5,"Lighthouse","Lummox County",""],
["L2972",70,496.5,463.8,"Nirvana Spa","Crosstown, Vice City",""],
["L2973",70,560.6,471.5,"Royals","Ocean Beach, Vice Beach",""],
["L2975",69,476.5,460.4,"La Perle River","Leonida",""],
["L2976",70,357.8,505.7,"River","Leonida",""],
["L2977",70,376.7,527.1,"Canal","Leonida",""],
["L2995",73,542,457.8,"Marina","Vice Beach",""],
["L2996",70,356.7,598.3,"Bridge","Mariana County",""],
["L2997",70,371.5,588.6,"Bridge","Mariana County",""],
["L2998",70,388.4,611.6,"Bridge","Mariana County",""],
["L2999",70,404.5,609.3,"Bridge","Leonida",""],
["L3000",70,522.5,514.8,"Port VC Tunnel","Vice-Dale County",""],
["L3001",70,412.9,586.7,"Bridge","Leonida",""],
["L3002",70,470.2,495.7,"Peewees","Rockridge, Vice City",""],
["L3018",70,485.1,499.5,"Park","Downtown, Vice City",""],
["L3019",70,486.8,513.8,"Park","Downtown, Vice City",""],
["L3020",70,294.1,450.7,"Grandstands","Gellhorn International Raceway",""],
["L3021",70,300.4,453.1,"Grandstands","Gellhorn International Raceway",""],
["L3023",70,300.5,446.2,"Covered Grandstands","Gellhorn International Raceway",""],
["L3042",73,512.5,353.4,"Bridge","Leonard County",""],
["L3044",70,440.4,684.7,"Shirley's House","Key Lento",""],
["L3046",70,454.8,591.4,"Parking Lot","Southside, Vice City",""],
["L3078",70,474.3,513.3,"Farmacia","Little Cuba, Vice City",""],
["L3079",74,474,511.5,"Little Cuba Souvenir Shop","Little Cuba, Vice City",""],
["L3081",70,474.6,515.9,"Riverbank","Little Cuba, Vice City",""],
["L3094",75,516.1,382,"Billie Bob's","Waning Sands",""],
["L3098",70,506.2,435.4,"Flash FM","Vice-Dale County",""],
["L3099",70,511.2,443.3,"Gas Station","Vice Decor District, Vice City",""],
["L3102",70,477.4,527.7,"Construction Site","Downtown, Vice City",""],
["L3103",70,463.6,431.4,"Lake","Belville",""],
["L3104",70,463,432.7,"Leonard County Sheriff's Office","Belville",""],
["L3107",21,463.3,505.8,"Bus Stop","Westbrook Dr, Salton, Vice City",""],
["L3108",21,510.2,444.9,"Bus Stop","Vice Decor District, Vice City",""],
["L3109",21,508.6,449.5,"Bus Stop","Vice Decor District, Vice City",""],
["L3110",21,494.9,481.5,"Bus Stop","Catalan Blvd, Crosstown",""],
["L3111",21,533.9,510.4,"Bus Stop","Admiral Cswy, Ferry Island",""],
["L3112",21,566.7,465.1,"Bus Stop","Ocean Beach, Vice Beach",""],
["L3113",21,455.2,584.1,"Bus Stop","Cicada Ave, Southside, Vice City",""],
["L3114",21,457,584.4,"Bus Stop","Cicada Ave, Southside, Vice City",""],
["L3116",21,456.4,567.9,"Bus Stop","Calderone Ave, Southside, Vice City",""],
["L3117",21,454.7,570.1,"Bus Stop","Calderone Ave, Southside, Vice City",""],
["L3119",21,491.9,473.3,"Bus Stop","Mirimar Dr, Crosstown, Vice City",""],
["L3121",21,494.5,490,"Bus Stop","Crosstown, Vice City",""],
["L3122",21,497.7,460.9,"Bus Stop","Crosstown, Vice City",""],
["L3123",21,497,462.8,"Bus Stop","Crosstown, Vice City",""],
["L3128",70,512.8,428.4,"Interchange","Vice-Dale County",""],
["L3129",70,474,510.9,"Park","Little Cuba, Vice City",""],
["L3133",21,453.6,571.7,"Bus Stop","Calderone Ave, Southside, Vice City",""],
["L3135",70,547.3,428.9,"Bridge","Vice-Dale County",""],
["L3145",20,472.8,559.1,"Metro Station","Peacock Bay, Vice City",""],
["L3166",6,458.9,579.8,"Gas Station","Southside, Vice City",""],
["L3189",76,572.4,461.9,"Tennis Court","Y Vice Beach, Washington Beach, Vice Beach",""],
["L3196",70,499.3,503,"Bus Stop","Catalan Blvd, Shoreline, Vice Beach",""],
["L3208",70,492.2,535,"Construction Site","Tequesta, Vice City",""],
["L3213",70,483.1,549.3,"Parking Lot","Tequesta, Vice City",""],
["L3214",70,334.6,391.3,"Construction Site","Port Gellhorn",""],
["L3215",70,496.2,527.3,"Roasters Coffee Cafe","Downtown, Vice City",""],
["L3217",71,492.8,539.5,"Fenestra Plaza","Tequesta, Vice City",""],
["L3219",70,428.8,599.8,"Gate Building","Prison, Hamlet",""],
["L3239",70,503.3,424.2,"Billie Bob's","Vice-Dale County",""],
["L3240",70,500.3,433,"August Hill Farm","Leonard County",""],
["L3245",73,451.9,489.2,"Docks","Balsero, Vice City",""],
["L3246",21,492.4,538.9,"Bus Stop","Tequesta",""],
["L3252",70,430.2,622.4,"Hamlet Police Department","Route 61, Hamlet",""],
["L3264",69,334.9,297.3,"Peninsula","Yorktown",""],
["L3290",74,446.4,682.8,"Tattoo parlour","Key Lento",""],
["L3291",75,449.8,678.2,"Fast food","Key Lento",""],
["L3294",75,456.6,588.7,"Food","Southside, Vice City",""],
["L3295",74,459,567.3,"Gas station","Southside, Vice City",""],
["L3298",21,479.5,545.5,"Bus Stop","SW 4th St, Tequesta",""],
["L3302",74,505.3,442.1,"Shoe shop","Vice Decor District, Vice City",""],
["L3303",74,504.6,439.5,"Clothes shop","Vice Decor District, Vice City",""],
["L3305",69,417.6,291.3,"Mount Redhill","Lummox County",""],
["L3312",21,566.4,469,"Bus Stop","Thompson Ave, Ocean Beach, Vice City",""],
["L3331",70,404.3,279.9,"Bridge","Lummox County",""],
["L3332",70,483.7,444.8,"Train Bridge","Leonard County",""],
["L3338",75,579.4,511.8,"Street vendor","Ocean Beach, Vice Beach",""],
["L3339",75,578.6,503.1,"Street vendor","Ocean Beach, Vice Beach",""],
["L3340",75,578.4,501.9,"Street vendor","Ocean Beach, Vice Beach",""],
["L3341",75,580.7,478.1,"Street vendor","Ocean Beach, Vice Beach",""],
["L3343",75,558.5,422.7,"Street vendor","Washington Beach, Vice Beach",""],
["L3344",70,580.9,469.6,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L3345",70,581,465,"Lifeguard Tower","Ocean Beach, Vice Beach",""],
["L3352",70,575.2,501.4,"Beach Volleyball","Ocean Beach, Vice Beach",""],
["L3355",70,296.4,454.6,"Turn 7B","Gellhorn International Raceway",""],
["L3356",70,288.7,449.6,"Turn 8B","Gellhorn International Raceway",""],
["L3357",70,311.6,456.6,"Turn 6C","Gellhorn International Raceway",""],
["L3358",70,312,458.2,"Turn 7C","Gellhorn International Raceway",""],
["L3389",70,416.5,671,"Bridge","Grassrivers",""],
["L3390",70,467.4,637.3,"Bridge","Peregrine Bay",""],
["L3396",28,477.9,309.3,"The Old Mill Barber Shop","Millport",""],
["L3397",6,478.4,309.2,"Trotman's Super Market","Millport",""],
["L3398",37,478.9,309.2,"Jacob's Tavern Bar","Millport",""],
["L3399",74,479.5,309.3,"Reynold's Pharmacy","Millport",""],
["L3400",70,452.5,584.2,"Gator Plaza Sign","Southside, Vice City",""],
["L3401",70,499,602.6,"Bridge","Leonida",""],
["L3402",76,527.1,528,"Tennis Courts","Port Vice City",""],
["L3408",70,480.8,471,"Ricardo's Tires","La Perle, Vice City",""],
["L3411",70,481.9,472.2,"RES TRADE PAINT","La Perle, Vice City",""],
["L3416",70,577.4,476,"The Atoll Bar & Grill","Ocean Beach, Vice Beach",""],
["L3434",70,275.7,409.6,"Wild Hog Point","Kelly County",""],
["L3435",70,444.5,233,"Partridge Bay","Lummox County",""],
["L3436",70,370.7,238.5,"Okchiloha Bay","Lummox County",""],
["L3437",70,505.8,298.2,"Millport Basin","Lummox County",""],
["L3438",70,331.3,290.1,"San Malo Bay","Lummox County",""],
["L3439",70,331.6,710.7,"Permit Keys","Mariana County",""],
["L3440",70,316.4,551.2,"Tola Bay","Mariana County",""],
["L3441",70,345.3,565.1,"Big Pine","Mariana County",""],
["L3442",70,318.4,525.8,"Nehrling River","Mariana County",""],
["L3443",70,285.8,553.3,"Bobcat Bight","Mariana County",""],
["L3444",70,281.8,481.8,"Capri Sound","Leonida",""],
["L3445",70,265.6,433.3,"Borrachero Sound","Kelly County",""],
["L3446",70,375.1,661.1,"Wetman Bay","Mariana County",""],
["L3447",70,397,624.5,"Gullet Marsh","Mariana County",""],
["L3448",70,395.9,608.4,"Pelican River","Mariana County",""],
["L3450",70,425.1,675.7,"Gambit Bay","Mariana County",""],
["L3451",70,436.6,663.9,"Shoeless Keys","Mariana County",""],
["L3492",74,415.3,719.2,"Mod shop","Key Lento",""],
["L3658",70,306.7,387.7,"Gellhorn Drive-In Theatre","Port Gellhorn",""],
["L3744",70,500,444,"Effete","Decor District, Vice City",""],
["L3745",75,502.1,440.2,"Food","Decor District, Vice City",""],
["L3746",75,503.4,440,"Food","Decor District, Vice City",""],
["L3747",74,504.4,444.2,"Clothes shop","Decor District, Vice City",""],
["L3748",69,403.2,661.6,"Cottonmouth Lake","Mariana County",""],
["L3749",70,516.9,346.7,"Sharktooth Island","Leonard County",""],
["L3750",70,474.5,639.9,"Peregrine Bay","Leonida",""],
["L3751",70,520,382.6,"Leith River","Leonard County",""],
["L3752",70,430.1,254.6,"Moreau River","Lummox County",""],
["L3754",70,328.8,338.8,"The Monument of Leonidan Supremacy","Leonida",""]
];
const areas6={keys:'Leonida Keys',vice:'Vice City',grassrivers:'Grassrivers',watson:'Watson Bay',capri:'Capri',hamlet:'Hamlet',gellhorn:'Port Gellhorn',ambrosia:'Ambrosia',kalaga:'Mount Kalaga',kelly:'Kelly County'};
for(const [,symbol,label] of meta6){labels.push(label);symbols.push(symbol);totals.push(0)}
// Keep IDs in the save vocabulary even when entries are excluded from browsing.
for(const p of locations){
 p.suppressed=omit6.has(p.id)||[4,10,17].includes(p.g);
 if(p.g>2){p.desc='';p.photo='';p.region=areas6[p.region]||p.region}
}
for(const [id,c,x,y,title,area,edition] of directory6){
 const g=18+c;
 locations.push({id,g,x,y,pos:[206-y,x-202],title,region:areas6[area]||area||'Leonida',edition:edition==='ultimate'?'Ultimate Edition':'',chapter:0,n:++totals[g],poi:true})
}
const byId=new Map(locations.map(p=>[p.id,p])),known=new Set(byId.keys());
// Las fichas del catálogo guardan su avance con el prefijo cat: sin cambiar el formato.
known.has=id=>Set.prototype.has.call(known,id)||typeof id==='string'&&/^cat:[a-z0-9][a-z0-9-]{2,79}$/.test(id);
// Vehículos, armas y cartas aparecen en varios puntos: cada nombre cuenta una sola vez.
function units66(rows){
 const m=new Map();for(const p of rows){const k=[5,6].includes(p.g)?p.g+p.title.replace(/\s*\(.*$/,'').trim():p.g===15&&p.title.includes(':')?'c'+p.title:p.id;(m.get(k)||m.set(k,[]).get(k)).push(p)}
 return [...m.values()].map(a=>a.some(p=>found.has(p.id)))
}
const tags=L.layerGroup().addTo(map),names=L.layerGroup().addTo(map);
const catalog=$('catalog'),info=$('info'),results=$('results'),prefKey=key+'-preferences';
function unpack(data){
 const o=JSON.parse(data||'{}'),valid=a=>new Set(Array.isArray(a)?a.filter(i=>known.has(i)):[]);
 return {stars:valid(o.favorites),found:valid(o.found),notes:Object.fromEntries(Object.entries(o.notes||{}).filter(([id,v])=>known.has(id)&&typeof v==='string'&&v.length<=500))}
}
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
const initial=unpack(blocked?null:raw),oldPrefs=read(prefKey);
let found=initial.found,favorites=initial.stars,notes=initial.notes,chosen,picking=false;
const opts={personal:true,pending:false,labels:true,stars:false,chapter:3,unknown:false,only:[0,1],...oldPrefs.opts};
if(!oldPrefs.opts&&!oldPrefs.filters)opts.only.push(18,18+26,18+16,18+44);
if(!oldPrefs.opts&&oldPrefs.filters){opts.only=[0,1,2].filter(i=>oldPrefs.filters[i+1]);opts.personal=oldPrefs.filters[4];opts.pending=oldPrefs.filters[0]}
function storePrefs(){
 try{localStorage.setItem(prefKey,JSON.stringify({opts,theme,center:map.getCenter(),zoom:map.getZoom()}))}catch{}
}
function allowed(p){return !p.suppressed&&(p.poi||opts.chapter===0||(p.chapter?p.chapter<=opts.chapter:opts.catUnknown!=='mask'))}
function eligible(p){return allowed(p)&&(!opts.pending||!found.has(p.id))&&(!opts.stars||favorites.has(p.id))}
function visible(){return locations.filter(p=>eligible(p)&&(opts.stars||opts.only.includes(p.g)))}
function el(type,value,cls=''){const e=document.createElement(type);e.textContent=value;e.className=cls;return e}
function btn(value,fn,parent=results,cls='item'){const b=el('button',value,cls);b.onclick=fn;parent.append(b);return b}
function heading(value){results.append(el('h3',value))}
function focusTags(a){
 if(!a.length){fit();return}
 map.fitBounds(a.map(p=>p.pos),{paddingTopLeft:[42,Math.min(100,innerHeight*.24)],paddingBottomRight:[74,Math.min(112,innerHeight*.28)],maxZoom:5.5,animate:false})
}
const conAcento7=/[^\x00-\x7f]/;
function textKey(s){return conAcento7.test(s)?s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase():s.toLowerCase()}
function locate(p){
 if(!opts.only.includes(p.g))opts.only.push(p.g);
 opts.pending=false;opts.stars=false;catalog.close();info.close();applyFilters();focusTags([p])
}
function detail(p){
 if(!allowed(p))return;
 chosen=p;catalog.close();tip.hidden=true;
 $('kind').textContent=labels[p.g]+' · '+p.n+' / '+totals[p.g];
 $('tagname').textContent=p.title;
 $('hint').textContent=p.hint||[p.region,p.edition,p.poi?meta6[p.g-18][2]:''].filter(Boolean).join(' · ')||'Ubicación comunitaria';
 $('check').textContent=found.has(p.id)?'Desmarcar':'✓ Encontrado';
 $('star').textContent=favorites.has(p.id)?'★ Favorito':'☆ Favorito';
 $('addroute').textContent=stops.includes(p.id)?'Quitar de ruta':'+ Ruta';
 $('more').hidden=!p.photo&&!p.poi;$('more').querySelector('summary').textContent=p.poi?'Referencia en el mapa':'Ver foto de referencia';
 $('memo').value=notes[p.id]||'';$('more').open=false;$('extra').replaceChildren();$('warning').textContent='';info.showModal()
}
$('more').ontoggle=()=>{
 const p=chosen;if(!$('more').open||!p)return;
 const extra=$('extra');extra.replaceChildren(el('p',p.title));
 if(p.poi){
 const near=atlasNames.filter(a=>a[3]<=2).map(([name,x,y])=>[name,Math.hypot(x-p.x,y-p.y)]).sort((a,b)=>a[1]-b[1])[0];
 extra.append(el('p','Referencia aproximada: '+near[0]),el('small','Coordenadas del mapa · X '+p.x.toFixed(2)+' · Y '+p.y.toFixed(2)));
 return
 }
 if(p.photo&&/^screenshots\/[a-zA-Z0-9._-]+$/.test(p.photo)){
 const img=new Image();img.alt='Referencia de '+p.title;img.referrerPolicy='no-referrer';
 img.onerror=()=>img.replaceWith(el('p','La foto no está disponible en este momento.'));
 img.src='https://gta6.fbritoferreira.com/'+p.photo;const pie=el('small',''),a=el('a','Open GTA 6 Map · captura comunitaria');a.href='https://github.com/fbritoferreira/gta6';a.target='_blank';a.rel='noopener noreferrer';pie.append(a);extra.append(img,pie)
 }else extra.append(el('p','Sin fotografía en la fuente.'))
};
function change(fn){
 const prev=unpack(pack(points));try{fn();save(points);refresh();return true}
 catch(e){found=prev.found;favorites=prev.stars;notes=prev.notes;$('warning').textContent=e.message;return false}
}
function toggle(set,id){if(set.has(id))set.delete(id);else set.add(id)}
$('memo').onchange=()=>change(()=>{if($('memo').value.trim())notes[chosen.id]=$('memo').value.trim();else delete notes[chosen.id]});
$('check').onclick=()=>{if(change(()=>toggle(found,chosen.id))){info.close();completeStop(chosen)}};
$('star').onclick=()=>{if(change(()=>toggle(favorites,chosen.id)))$('star').textContent=favorites.has(chosen.id)?'★ Favorito':'☆ Favorito'};
$('locate').onclick=()=>locate(chosen);
// Nombres del mapa del juego: GTADB.ORG (place_labels.json) y Open GTA 6 Map, CC BY 4.0. [nombre, x, y, zoom, agua]
const nombres7=[["Gulf of Leonida",193.0,422.0,1.5,1],["Leonida Straits",411.5,781.5,1.5,1],["Atlantic Ocean",612.2,447.5,1.5,1],["Leonida Keys",364.1,705.1,1.5],["Grassrivers",373.8,615.6,1.5],["Leonida Bay",328.5,662.1,1.5,1],["Mount Kalaga National Park",400.4,305.3,1.6],["Zephyr Islands",293.4,318.9,2],["West Gellhorn",296.0,452.1,2],["Shoeless Keys",423.1,675.0,2],["Pelican Valley",392.5,645.9,2],["Featherstone Islands",345.5,252.2,2],["Draper Island",269.1,363.4,2],["Corsair Key",485.6,634.2,2],["Breakwater Quarry",370.1,548.5,2],["Bobcat Key",312.5,571.2,2],["Big Pine",353.8,575.9,2],["Sandbars",230.4,420.3,2.0],["Emerald Springs",389.0,430.4,2.1],["Goose Key",294.7,720.0,2.2],["Frogswater",381.4,380.1,2.3],["Riquezas Keys",260.2,698.6,2.4],["Belpoint",249.6,506.3,2.4],["Buckskin Swamp",394.0,468.9,2.5],["Abismo Key",377.7,745.1,2.5],["North Kelly Vineyards",395.6,344.5,2.5],["Moreau",400.9,267.7,2.6],["North Belville",471.1,396.6,2.6],["North Gellhorn",336.3,396.2,2.6],["South Leonard County",450.6,447.4,2.6],["South Kelly County",334.7,489.3,2.6],["Tortoise Head",463.5,616.3,2.7],["South Gellhorn",348.8,446.4,2.7],["West Vice-Dale County",384.7,511.0,2.8],["Manifest Canyon",341.0,347.9,2.9],["Wild Hog Point",273.7,412.1,3.0],["Vinewood Beach",528.4,379.9,3.0],["Mount Hailes",478.6,340.9,3.1],["Hyde Island",439.1,230.0,3.1],["Bluegrass",429.4,578.7,3.2],["Dudz Island",324,664.4,3.2],["Mariana Island",283.9,634.2,3.2],["Vake Island",399.3,759.8,3.2],["Lake Leonida",450.0,361.2,3.3,1],["Permit Keys",330.5,708.3,3.4],["Stone Hills",377.1,316.1,3.4],["Frampton Islands",463.8,251.9,3.5],["Sabal Palms",498.5,368.0,3.5],["Dalton Island",569.8,554.7,3.5],["North Leonard County",444.5,329.7,3.6],["East Moreau",465.6,272.2,3.7],["Waxman Island",527.5,503.0,3.7],["South Grayson",332.5,320.3,3.7],["East Belville",504.2,424.2,3.7],["Little Hardin Island",526.5,326.1,3.7],["North Grayson",358.4,292.9,3.8],["Richard Barebone State Park",504.9,332.4,3.9],["Crude Islands",246.7,442.2,3.9],["Maroon Key",370.4,723.6,3.9],["Tallaloko",452.8,284.7,4.0],["Millport Forest",457.8,304.6,4.1],["Leaf Links",529.7,434.0,4.2],["Mount Kalaga",406.8,318.3,4.2],["Grayson",339.1,296.3,4.3],["Tisha-Wocka",424.4,481.9,4.4],["Stiltside",507.8,612.6,4.7],["East Capri",324.0,513.6,4.8],["Penmarch Isle",545.0,450.6,4.8],["Saint Attaway Islands",412.4,241.9,4.9],["Washington Island",556.0,444.8,5.1],["Bonanza",390.0,240.9,5.2],["Starfish Island",536.1,496.0,5.3],["Peacock Estates",476.7,593.3,5.4],["Southwind",312.5,714.7,5.6],["Moreau Cove",434.0,259.9,6.0],["Switchback Point",429.3,317.9,6.0],["Oldby Island",560.8,458.3,6.0],["Moreau Point",400.7,262.1,6.0],["Atlantic Island",537.7,419.6,6.1],["Piedmont",420.6,279.4,6.2],["Vespucci Island",529.0,472.7,6.3],["Buck Creek",410.8,261.2,6.3],["Sharktooth Island",516.8,346.9,6.3],["Salton Memorial Island",536.9,482.6,6.3],["Flamingo Island",545.8,415.9,6.3],["Catalan Island",518.8,474.6,6.3],["Casanova Island",538.4,470.1,6.3],["Vice City River",466.4,507.1,3,1],["Tybee Channel",493.6,388.2,3,1],["Tola Bay",325.0,567.7,3,1],["Saputka River",365.5,369.9,3,1],["San Malo Bay",324.0,300.0,3,1],["S-17 Canal",468.2,467.5,3,1],["Pelican River",378.5,623.7,3,1],["Okchiloha Bay",372.0,244.0,3,1],["Muspachee River",342.3,506.1,3,1],["Moreau River",428.0,252.0,3,1],["Millport Basin",505.6,300.2,3,1],["Kelly River",376.0,398.5,3,1],["Kalaga River",434.9,277.8,3,1],["Kalaga River",423.6,324.9,3,1],["Gambit Bay",427.1,681.1,3,1],["Fuzzard Drain Canal",434.2,587.0,3,1],["Draper Bay",278.3,375.8,3,1],["Catalan Bay",530.9,515.9,3,1],["Caprice City Canal",401.7,542.5,3,1],["Capri Sound",266.5,493.5,3,1],["Borrachero Sound",254.6,422.6,3,1],["Belville Canal",457.5,433.5,3,1],["Partridge Bay",448.0,234.7,3.0,1],["Leith River",516.3,358.8,3.0,1],["Emerald River",374.7,447.8,3.0,1],["Gooseneck Channel",273.0,716.0,3.4,1],["Leonida Canal",425.6,431.2,3.5,1],["Gullet Marsh",393.6,632.8,3.6,1],["Peregrine Pass",470.9,617.5,3.9,1],["Cannon Sound",426.3,651.1,3.9,1],["Big Pine Creek",370.1,582.4,3.9,1],["Nehrling River",341.5,522.9,4.0,1],["Atlee River",411.1,637.0,4.1,1],["Bobcat Bight",297.2,548.9,4.1,1],["Southwind Creek",306.1,712.6,4.1,1],["Waste Services",450.1,446.1,4.2],["Thrillbilly Mud Club",386.2,368.2,4.2],["Mount Hailes Country Club",478.4,342.4,4.2],["Mile Zero Air Station",289.7,723.2,4.2],["MacAlister Gold Mine",400.5,273.5,4.2],["Wetman Bay",381.2,655.4,4.3,1],["Cottonmouth Lake",402.4,664.1,4.5,1],["Lake Tallaloko",457.8,289.3,4.7,1],["Manatee Bay",529.5,564.2,4.7,1],["North Heron River",376.2,601.4,4.8,1],["Edge Canal",430.8,379.2,4.8,1],["Bright Maw Pass",440.6,636.6,4.8,1],["Gavin's Creek",367.2,610.3,4.9,1],["Leaf Links Country Club",531.1,432.5,5.0],["Tortoise Head Power Station",464.0,624.5,5.1],["Sundown Private Airfield",485.4,372.9,5.2],["Vice City Oceanarium",512.9,563.2,5.2],["Bobcat Creek",327.3,593.9,5.2,1],["Tallaloko Lakeside Resort",450.0,288.5,5.2],["Woodland Cabins",398.8,294.7,5.3],["Chateau Cellerica",462.6,408.3,5.3],["Elysian Creek",458.0,564.8,5.3,1],["Moreau Pass State Park",423.4,259.2,5.4],["Adler Creek",385.0,280.3,5.4,1],["Leonida State Prison",351.8,459.6,5.5],["Paradise RV Park",384.3,607.0,5.6],["Pike River",392.6,298.9,5.7,1],["Emerald Springs Ranch",396.7,435.0,5.7],["Evergreen Mall",504.6,387.4,5.7],["Sahara Network Data Center",376.4,567.8,5.8],["Cortland Park",498.6,571.0,5.8],["Hamlet Correctional Institution",423.4,600.1,6.0],["Wild Hog Inlet",281.3,402.9,6.0,1],["Camp Moonflower",378.7,452.6,6.0],["Three Toe Lake",390.8,523.3,6.1,1],["Turkey Creek",418.1,629.5,6.3,1],["Tortoise Lake",308.8,501.0,6.3,1],["Tallaloko River",479.3,299.8,6.3,1],["Shell Bayou",367.2,622.1,6.3,1],["Purkiss Pool",386.4,326.2,6.3,1],["Pavo Canal",469.7,587.4,6.3,1],["Manifest Reservoir",368.8,330.3,6.3,1],["Manifest Creek",339.8,358.3,6.3,1],["Lonely Creek",432.1,312.4,6.3,1],["Kalaga Reservoir",421.3,302.0,6.3,1],["Fotheringham Inlet",301.2,390.4,6.3,1],["Burial Creek",331.0,469.0,6.3,1],["Y Hotel",574.1,462.0,6.3],["Willard Center",558.0,472.8,6.3],["Vice Shores Mall",573.6,481.7,6.3],["Vice Gardens Plaza",469.7,530.3,6.3],["Vice Civic Center",484.2,509.4,6.3],["Vice City Plaza",498.4,462.5,6.3],["Tisha-Wocka Flea Market",424.7,489.4,6.3],["Sun International Mall",492.6,515.0,6.3],["Southside Plaza",459.7,577.0,6.3],["Sixth & Harper",562.4,504.0,6.3],["Shoreline Market",503.2,509.7,6.3],["Shady Grove Mall",488.3,520.8,6.3],["Rusty Town",297.2,492.5,6.3],["Rimini Mall",502.0,444.2,6.3],["Pegassi Residences",511.8,541.2,6.3],["Panos Plaza",502.0,489.5,6.3],["Ondas Court",561.3,492.5,6.3],["Morale's Mini Mall",456.8,580.8,6.3],["Leonida RC Raceway",381.7,605.9,6.3],["Jules Shopping",480.5,464.6,6.3],["Hot Skidz Go-Karting",506.1,395.9,6.3],["Hamlet Plaza",442.0,614.2,6.3],["Gator Plaza",454.2,587.8,6.3],["Galaxy Mall",496.6,362.5,6.3],["G. Gemstone Plaza",492.6,517.1,6.3],["Excelsior Plaza",431.0,611.1,6.3],["Elwood Lewis Village",482.1,544.4,6.3],["Delfin Mall",476.2,480.4,6.3],["Decor Plaza",504.9,443.4,6.3],["Crossroad Park Minimall",312.5,391.1,6.3],["Cipher Mall",469.1,487.0,6.3],["Centro Shopping Mall",471.3,498.9,6.3],["Cellerica",470.0,424.2,6.3],["Bounty Plaza Mall",470.7,563.1,6.3],["Boone Speedway",414.5,617.6,6.3],["Belville Strip Mall",472.1,421.9,6.3],["Artist Village",420.6,711.4,6.3],["Ambrosia Raceway Park",420.0,364.4,6.3],["Abajo Village",486.3,519.7,6.3]];
// Zonas grandes, ciudades y barrios: lo que queda con «Menos». Sin calles, canales ni cayos pequeños.
const calle7=/\b(blvd|boulevard|ave|avenue|dr|drive|road|route|st|street)\b/i;
const rotulos7=[...atlasNames.map(n=>[n[0],n[1],n[2],n[3],n[4]||0,n[3]===0||n[3]===2&&!calle7.test(n[0])]),...nombres7.map(n=>[n[0],n[1],n[2],n[3],n[4]||0,n[3]<1.7])];
const nivel7=()=>opts.labels===false?'no':opts.nombres==='pocos'?'pocos':'todos';
// Con «Menos» los barrios esperan a estar más cerca y se deja más aire entre nombres.
const visible7=(r,z)=>nivel7()==='pocos'?r[5]&&z>=(r[3]===2?2.6:r[3]-.7):z>=r[3]-.7;
function nombrar7(v){opts.labels=v!=='no';if(opts.labels)opts.nombres=v;applyFilters();window.vista7?.schedule()}
function elegirNombres7(){
 const box=el('section','','quality62 nombres7'),g=el('div','','qualityOptions62');box.append(el('h3','Nombres de zonas'),g,el('p','«Menos» deja las ciudades y las zonas grandes. Los barrios salen al acercarte.'));
 g.setAttribute('role','group');g.setAttribute('aria-label','Nombres de zonas');
 for(const [v,t] of [['todos','Todos'],['pocos','Menos'],['no','Ninguno']]){const b=btn(t,()=>{nombrar7(v);for(const c of g.children)c.setAttribute('aria-pressed',c===b)},g,'');b.setAttribute('aria-pressed',nivel7()===v)}
 return box
}
const vivos7=new Map(),puestos7=new Map();
function renovar7(capa,vivos,quiere){
 for(const [k,m] of vivos)if(!quiere.has(k)){capa.removeLayer(m);vivos.delete(k)}
 for(const [k,[crear,tocar]] of quiere){
  let m=vivos.get(k);if(!m){vivos.set(k,m=crear());if(tocar)m.on('click',()=>m.tocar7())}
  m.tocar7=tocar
 }
}
function plot(){
 const ancho=innerWidth,alto=innerHeight,quiere=new Map(),rotulos=new Map(),occupied=[],cells=new Map(),groups=[];
 const inside=map.getBounds().pad(.18),cell=Math.max(46,(window.rosaPinSize||34)+6);
 // Same inclusive bounds as Leaflet, without constructing thousands of LatLngs.
 const south=inside.getSouth(),north=inside.getNorth(),west=inside.getWest(),east=inside.getEast();
 const enabled=new Set(opts.only),cero=map.latLngToContainerPoint([0,0]),esc=2**map.getZoom(),ox=cero.x,oy=cero.y,cell2=cell*cell;
 for(const p of locations){
 const lat=p.pos[0],lng=p.pos[1];
 if(lat<south||lat>north||lng<west||lng>east||(!opts.stars&&!enabled.has(p.g))||!eligible(p))continue;
 const px=Math.round(lng*esc)+ox,py=Math.round(-lat*esc)+oy,x=Math.floor(px/cell),y=Math.floor(py/cell);let group;
 for(let i=x-1;i<=x+1&&!group;i++)for(let j=y-1;j<=y+1&&!group;j++){const c=cells.get(i*65536+j);if(c)for(const q of c){const dx=q.pt.x-px,dy=q.pt.y-py;if(dx*dx+dy*dy<cell2){group=q;break}}}
 if(group)group.items.push(p);else{
 const pt={x:px,y:py},g={pt,items:[p]},k=x*65536+y;groups.push(g);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(g);occupied.push([pt,28])
 }}
 for(const {items} of groups){
 const p=items[0],many=items.length>1,done=found.has(p.id);
 const icon=L.divIcon({className:'tag '+(many?'group':(p.g>2?'extraPin':'g'+p.g)+(done?' hecho7':'')),iconSize:many?[42,42]:[window.rosaPinSize||34,window.rosaPinSize||34],html:many?'+'+items.length:(p.g>2?(window.rosaArtwork?.[p.g]||symbols[p.g]):String(p.n))+(done?'<b class="ok7">✓</b>':'')});
 const title=many?items.length+' lugares':labels[p.g]+' '+p.n+(p.poi?' · '+p.title:'');
 quiere.set([p.id,title,done,icon.options.iconSize[0],icon.options.className].join('|'),[()=>{
 const marker=L.marker(p.pos,{icon,title,bubblingMouseEvents:false,zIndexOffset:-100}).addTo(tags);
 marker.getElement().setAttribute('aria-label',title+(!many&&done?' · hecho':''));
 if(p.poi&&!many){marker.getElement().classList.add('new6');marker.getElement().style.setProperty('--pin6',['#75ede1','#ffb469','#ff92c8','#f6dd77','#8ee59a','#c39aff','#89bfff'][families.indexOf(meta6[p.g-18][0])])}
 return marker},()=>{if(!many)return detail(p);
 if(map.getZoom()>=5.4||items.every(i=>i.x===p.x&&i.y===p.y)){openCatalog('cluster');list(items)}else focusTags(items)}])
 }
 renovar7(tags,vivos7,quiere);const nivel=nivel7(),zoom=map.getZoom(),aire=nivel==='pocos'?1.35:1;
 // Los tres últimos: fotos del mapa del juego y puntos que ya están en la app.
 if(nivel!=='no')for(const r of rotulos7){
 const [name,x,y,z,water]=r,lat=206-y,lng=x-202;if(!visible7(r,zoom)||lat<south||lat>north||lng<west||lng>east)continue;const pos=[lat,lng];
 const pt=map.latLngToContainerPoint(pos),w=Math.max(40,name.length*(z===0?5.6:4));
 if(pt.x<w||pt.x>ancho-w||pt.y<75||pt.y>alto-72)continue;
 if(occupied.some(([q,r])=>Math.abs(pt.x-q.x)<(w+r)*aire&&Math.abs(pt.y-q.y)<31*aire))continue;
 occupied.push([pt,w]);const icon=L.divIcon({className:'placeName '+(water?'water67':z===0?'city':z===4?'street67':''),html:el('span',name).outerHTML,iconSize:[w*2+18,24]});
 rotulos.set(name+'|'+x+'|'+y,[()=>L.marker(pos,{interactive:false,keyboard:false,icon,zIndexOffset:-1200}).addTo(names)])
 }
 renovar7(names,puestos7,rotulos)
}
function applyFilters(){
 if(opts.personal)markers.addTo(map);else markers.remove();
 refresh();storePrefs()
}
function refresh(){
 const total=locations.filter(p=>allowed(p)&&(opts.stars?favorites.has(p.id):opts.only.includes(p.g)));
 $('score').textContent=total.filter(p=>found.has(p.id)).length+' / '+total.length;plot()
}
function checkLabel(title,value,change,small=''){
 const l=el('label','','switch'),i=el('input','');i.type='checkbox';i.checked=value;
 i.onchange=()=>{change(i.checked);applyFilters()};l.append(i,document.createTextNode(title),el('small',small));results.append(l)
}
function list(rows){
 for(const p of rows.slice(0,60)){
 const b=btn((found.has(p.id)?'✓ ':symbols[p.g]+' ')+(p.title),()=>detail(p));b.append(el('small',[labels[p.g],p.n,p.region].filter(Boolean).join(' · ')))
 }
 if(rows.length>60){const next=btn('Ver más · '+(rows.length-60)+' pendientes',()=>{next.remove();list(rows.slice(60))})}
}
const families=['Servicios','Vehículos y transporte','Estilo y equipo','Comida y ocio','Deportes y naturaleza','Colecciones','Lugares'];
const familyIcon=['🏥','🚘','👕','🍽️','🏀','💎','🏨'];
const categories6=labels.map((title,g)=>({g,title,section:meta6[g-18]?.[0]||([5].includes(g)?families[1]:g===6?families[2]:[8,14].includes(g)?families[4]:families[5]),rows:[]}));
for(const p of locations)if(!p.suppressed)categories6[p.g].rows.push(p);
function switchCategory(g,v){
 opts.stars=false;
 opts.only=v?[...new Set([...opts.only,g])]:opts.only.filter(i=>i!==g);
 applyFilters();
}
function poiRow(c,box){
 const {g,title}=c;
 const a=c.rows.filter(allowed);if(!a.length)return;
 const row=el('div','','poi6'),l=el('label','','switch'),i=el('input','');
 i.type='checkbox';i.checked=opts.only.includes(g);i.setAttribute('aria-label',title);
 const symbol=el('span',symbols[g]);symbol.setAttribute('aria-hidden','true');
 if(window.rosaArtwork?.[g])symbol.innerHTML=window.rosaArtwork[g];
 l.append(i,symbol,el('span',title),el('small',a.filter(p=>found.has(p.id)).length+' / '+a.length));
 row.append(l);box.append(row);
 i.onchange=()=>{switchCategory(g,i.checked);const stars=$('stars6');if(stars)stars.checked=false;updateFamilyCounts()};
 const zoom=btn('⌖',()=>{switchCategory(g,true);const rows=a.filter(eligible);if(rows.length){catalog.close();focusTags(rows)}else{ i.checked=true;updateFamilyCounts();alert('No quedan ubicaciones con estos filtros.')}},row,'focus6');
 zoom.setAttribute('aria-label','Encuadrar '+title)
}
function updateFamilyCounts(){
 for(const el of results.querySelectorAll('[data-family]')){
 const gs=el.dataset.family.split(',').map(Number);
 el.textContent=gs.filter(g=>opts.only.includes(g)).length+' / '+gs.length
 }
}
function renderLayers(){
 const quick=el('div','','quick6');results.append(quick);
 btn('Cerca del centro',()=>nearby6(),quick,'');btn('Limpiar capas',()=>{opts.only=[];opts.stars=false;applyFilters();openCatalog('layers')},quick,'');
 checkLabel('Solo favoritos',opts.stars,v=>opts.stars=v,'★ '+favorites.size);
 results.lastElementChild.querySelector('input').id='stars6';
 checkLabel('Ocultar encontrados',opts.pending,v=>opts.pending=v);
 checkLabel('Mis puntos',opts.personal,v=>opts.personal=v,points.length);
 const total=locations.filter(allowed).length;
 results.append(el('p',total.toLocaleString('es-ES')+' lugares disponibles · Toca una sección para elegir iconos o ⌖ para acercarte.'));
 for(const [index,section] of families.entries()){
 const cats=categories6.filter(c=>c.section===section&&c.rows.some(allowed));
 if(!cats.length)continue;
 const group=el('details','','family6'),summary=el('summary',''),n=el('small','');
 n.dataset.family=cats.map(c=>c.g).join(',');
 summary.append(el('span',familyIcon[index]),el('span',section),n);group.append(summary);results.append(group);
 const tools=el('div','','quick6');group.append(tools);
 for(const [label,value] of [['Mostrar sección',true],['Ocultar',false]])btn(label,()=>{
 const gs=cats.map(c=>c.g);opts.only=value?[...new Set([...opts.only,...gs])]:opts.only.filter(g=>!gs.includes(g));
 opts.stars=false;$('stars6').checked=false;group.querySelectorAll('input').forEach(i=>i.checked=value);applyFilters();updateFamilyCounts()
 },tools,'');
 for(const c of cats)poiRow(c,group)
 }
 updateFamilyCounts();
 btn('Lista de la selección',()=>{openCatalog('cluster');list(visible())});
}
function nearby6(){
 openCatalog('cluster');heading('Cerca del centro del mapa');
 results.append(el('p','Hasta 50 lugares por cercanía al centro de la pantalla, aunque su capa esté oculta. No se usa tu ubicación real.'));
 const center=map.getCenter();
 list(locations.filter(eligible).map(p=>[p,Math.hypot(center.lat-p.pos[0],center.lng-p.pos[1])]).sort((a,b)=>a[1]-b[1]).slice(0,50).map(x=>x[0]))
}
function renderStats(){
 const a=locations.filter(allowed);function bar(label,rows){if(!rows.length)return;
 const all=units66(rows),n=all.filter(Boolean).length;const pct=Math.round(100*n/all.length);
 const progress=el('progress','');progress.max=all.length;progress.value=n;
 results.append(el('p',label+' · '+n+' / '+all.length+' · '+pct+' %'),progress)}
 heading('Lugares y coleccionables');results.append(el('p','Vehículos, armas y cartas cuentan una vez aunque aparezcan en varios lugares. El avance por ficha está en Capas → Catálogo.'));bar('Total',a);
 labels.forEach((l,i)=>bar(l,a.filter(p=>p.g===i)));
 heading('Por región de la fuente');const byRegion=new Map();for(const p of a){const r=p.region||'Sin región';if(!byRegion.has(r))byRegion.set(r,[]);byRegion.get(r).push(p)}for(const [region,rows] of byRegion)bar(region,rows)
}
function settings(){
 heading('Protección de spoilers');const select=el('select','');select.id='chapter';select.setAttribute('aria-label','Capítulo');
 for(const i of [1,2,3,4,5,0])select.add(new Option(i?'Capítulo '+i:'Todos los capítulos',i));
 select.value=opts.chapter;select.onchange=()=>{if(opts.chapter)opts.capAnt=opts.chapter;opts.chapter=Number(select.value);applyFilters();clearTrip();openCatalog('settings')};results.append(select);
 results.append(el('p','Las marcas de No Flushers y los murales 1010 se muestran desde el capítulo 3.'));
 results.append(elegirNombres7());
 heading('Copias de seguridad');btn('Restaurar guardado anterior',restorePrevious);
 cloudSettings(results)
}
function search(){
 const q=textKey($('query').value.trim());if(!q){openCatalog('layers');return}
 results.replaceChildren();$('controls').hidden=true;
 const terms=q.split(/\s+/),match=s=>{const v=textKey(s);return terms.every(t=>v.includes(t))};
 const matching=categories6.filter(c=>c.rows.some(allowed)&&match(c.title+' '+(meta6[c.g-18]?.[3]||'')));
 if(matching.length){heading('Capas');for(const c of matching)poiRow(c,results)}
 for(const [name,x,y] of atlasNames.filter(row=>match(row[0])))btn('⌖ '+name,()=>{catalog.close();map.setView([206-y,x-202],4)});
 for(const p of points.filter(p=>match(p.name+' '+p.note)))btn('● '+p.name,()=>{catalog.close();map.setView(coord(p),5);openPoint(p)});
 const matches=locations.filter(p=>eligible(p)&&match([labels[p.g],meta6[p.g-18]?.[3],p.n,p.region,notes[p.id],p.title].join(' ')));
 if(matches.length){
 const center=map.getCenter(),distance=p=>Math.hypot(center.lat-p.pos[0],center.lng-p.pos[1]);
 heading('Lugares · '+matches.length);list(matches.sort((a,b)=>distance(a)-distance(b)))
 }
 if(!results.children.length)results.append(el('p','Sin resultados. Revisa los filtros de capítulo y favoritos.'))
}
function openCatalog(tab){
 if(!catalog.open)catalog.showModal();tip.hidden=true;$('query').value='';results.replaceChildren();results.scrollTop=0;
 $('controls').hidden=tab!=='layers';
 for(const id of ['layers','stats','settings'])$(id).classList.toggle('on',id===tab);
 if(tab==='layers')renderLayers();if(tab==='stats')renderStats();if(tab==='settings')settings()
}
$('query').oninput=search;
for(const id of ['layers','stats','settings'])$(id).onclick=()=>openCatalog(id);
$('guide').onclick=()=>openCatalog('layers');$('lookup').onclick=()=>{openCatalog('layers');$('query').focus()};
$('focus').onclick=()=>{catalog.close();focusTags(visible())};
$('theme').onclick=()=>{setTheme(1-theme);storePrefs()};
if(oldPrefs.theme===0)setTheme(0);
if(oldPrefs.center&&Number.isFinite(oldPrefs.zoom))map.setView(oldPrefs.center,oldPrefs.zoom,{animate:false});else focusTags(visible());
let moved7=0;map.on('moveend',()=>{moved7||=requestAnimationFrame(()=>{moved7=0;plot();storePrefs()})});applyFilters();

const meshInfo=[["L113",785.0,923.0,2.0,4262,24444,18,684,17,683,1372],["L438",-1.0,99.0,1.0,1759,9030,25,2191,45,3111,3496],["L382",750.0,471.0,4.0,302,1797,40,1140,0,955,1405],["L118",1434.0,52.0,0.0,435,2283,16,3882,21,5134,6989],["L70",1663.0,574.0,1.0,1278,7752,0,1595,10,3015,2545],["L184",-488.0,842.0,-4.0,1941,11664,15,5190,0,4720,10325],["L182",-433.0,785.0,-3.0,2058,12573,40,9735,0,10495,9140],["L205",-659.0,65.0,0.0,1114,6306,25,6175,0,4775,8850],["L211",-932.0,7.0,0.0,357,1992,25,4675,25,6100,7875],["L187",-409.0,344.0,-3.0,3139,14472,2,12407,26,9103,2411],["L188",-557.0,521.0,1.0,368,2049,25,4600,0,2700,9100],["L206",-573.0,4.0,-1.0,236,1311,25,3600,25,2550,6200],["L189",-554.0,368.0,1.0,329,1818,0,4375,25,3950,8575],["L191",-553.0,461.0,1.0,215,1221,0,3750,0,2425,6650],["L3031",-1906.0,731.0,1.0,732,4014,25,4225,0,5975,4750],["L1548",-6238.0,256.0,-5.0,989,8274,10,12755,30,13585,3280],["L9",1822.0,2027.0,-1.0,443,2643,15,2885,45,2820,7630],["L10",1847.0,1898.0,1.0,901,4455,23,10187,45,11256,5838],["L179",-502.0,1088.0,-3.0,440,2460,0,5150,0,4525,10300],["L181",-449.0,1024.0,-3.0,478,2910,30,3915,25,4355,8375],["L196",-1705.0,952.0,2.0,1626,7962,26,11672,39,9426,3503],["L487",-1130.0,1454.0,2.0,840,6384,45,3510,35,2035,1980],["L5110",-5941.0,1437.0,60.0,897,5394,40,455,30,635,1120],["L8",1775.0,2098.0,0.0,801,4794,0,2840,20,2665,7520],["L2",1402.0,2601.0,1.0,1180,6294,50,7485,31,6737,7354],["L4",1549.0,2442.0,-1.0,781,4437,25,7000,0,7200,10300],["L1",1312.0,2670.0,-1.0,1608,10122,30,8610,45,10535,5315],["L472",-2458.0,2504.0,8.0,1690,7944,0,10823,42,10639,4386],["L5291",-4191.0,2623.0,1.0,765,4791,5,645,20,665,2010],["L1977",315.0,3407.0,-2.0,539,2958,0,3275,0,8150,3625],["L400",-2702.0,3874.0,21.0,302,1800,20,830,25,890,2760],["L6227",-5931.0,3586.0,73.0,1322,6972,17,514,27,524,609],["L285",-6568.0,3185.0,1.0,1762,8016,26,3049,26,2662,1427],["L806",-6912.0,3906.0,0.0,152,768,0,4050,0,4900,975],["L3789",-7541.0,3222.0,35.0,2907,10443,6,3259,4,2772,1629],["L317",-6896.0,3979.0,-12.0,1536,11778,10,14850,25,57300,6760],["L833",-4433.0,5352.0,169.0,1558,7599,50,606,47,631,561],["L3754",-5887.0,5527.0,89.0,2708,15618,27,1542,23,1538,1807],["L3422",657.0,6325.0,5.0,1943,10230,26,694,39,707,2385],["L4792",-744.0,6511.0,3.0,1068,7053,10,2480,10,3400,5305],["L3819",-3059.0,7096.0,160.0,221,1734,0,485,40,570,1255],["L3821",-2561.0,6283.0,213.0,212,1674,5,525,25,545,1315],["L3820",-4258.0,6538.0,277.0,207,1665,30,650,15,675,1230],["L3802",-2732.0,7438.0,60.0,283,1785,15,2035,45,1305,870],["L822",-3492.0,7547.0,69.0,841,4638,0,2575,25,4450,2650],["L3579",-3797.0,7778.0,146.0,195,1605,10,525,10,515,1175],["L2942",-3993.0,8614.0,3.0,776,4641,35,350,10,280,670],["L119",1436.0,-105.0,-9.0,459,2811,0,4255,15,5950,7940],["L122",1689.0,-274.0,0.0,944,4920,3,10175,34,6323,7483],["L705",1941.0,-221.0,6.0,350,1899,25,2250,0,3000,5875],["L121",1570.0,-197.0,0.0,296,1767,10,4145,20,2000,4615],["L61",1949.0,-346.0,6.0,307,1677,25,2975,0,3975,7050],["L227",-755.0,-817.0,2.0,126,684,25,2775,0,4750,6900],["L524",-494.0,-177.0,0.0,1092,6582,40,2095,45,4050,4860],["L523",-566.0,-323.0,1.0,720,4248,41,8190,0,16150,7241],["L208",-500.0,-317.0,-1.0,174,921,0,2475,0,2325,5625],["L1539",-888.0,-587.0,1.0,207,1128,25,4075,0,3950,7025],["L461",-939.0,-889.0,0.0,689,3786,0,4500,25,5800,5675],["L228",-719.0,-847.0,-1.0,508,2940,25,6750,25,4450,6650],["L229",-781.0,-1020.0,1.0,309,1689,0,3425,25,4575,8150],["L458",-534.0,-895.0,1.0,751,4206,0,6825,0,6350,9325],["L221",-825.0,-457.0,1.0,198,1140,3,3276,29,3654,7979],["L223",-609.0,-616.0,1.0,469,2613,0,5025,0,4325,9475],["L209",-761.0,-36.0,2.0,1159,7173,45,2725,30,3165,5865],["L222",-546.0,-509.0,1.0,790,4467,25,4000,0,4325,12300],["L462",-403.0,-621.0,0.0,501,2817,0,8225,25,7225,9375],["L226",-712.0,-618.0,1.0,322,1734,0,4200,25,3775,7300],["L131",-68.0,-1114.0,-4.0,1955,10983,0,10500,0,11725,10300],["L383",-195.0,-955.0,1.0,652,3591,0,5550,0,5975,9075],["L526",-653.0,-985.0,-1.0,414,2313,0,4700,25,4175,7350],["L225",-697.0,-488.0,1.0,807,4677,0,5000,25,3350,9250],["L210",-1153.0,-366.0,0.0,780,4791,20,4845,30,4790,6955],["L1735",-6361.0,-35.0,6.0,217,1662,5,940,35,970,2920],["L509",536.0,-1863.0,-3.0,1243,5670,19,5436,36,3146,1164],["L241",-1040.0,-1423.0,0.0,366,2058,0,3825,25,4475,8175],["L127",-505.0,-2055.0,3.0,2744,12084,31,13673,36,14034,1165],["L232",-837.0,-1157.0,0.0,572,3063,0,4700,0,5900,8350],["L236",-917.0,-1401.0,-4.0,1370,7743,25,9675,0,7325,13175],["L240",-1103.0,-1385.0,-1.0,422,2679,10,4290,25,6945,7710],["L242",-1331.0,-1567.0,2.0,623,3540,14,15350,15,11302,8872],["L442",-1382.0,-2206.0,1.0,1879,9675,17,7000,32,10833,4785],["L264",-2557.0,-2340.0,0.0,300,1797,25,705,20,1170,21030],["L609",-3835.0,-2725.0,12.0,2782,12789,8,5813,16,5051,2313],["L430",-6551.0,-2416.0,-5.0,5679,30234,10,850,24,1799,664],["L262",-2992.0,-3092.0,4.0,302,1794,15,1025,35,1045,3845],["L330",-2659.0,-6038.0,1.0,1487,6993,25,2353,36,1583,2706],["L4000",-8100.0,-6812.0,2.0,204,1686,45,1275,5,1375,1460],["L345",-2391.0,-781.0,40.0,301,1791,0,855,40,890,2795],["L1067",-7983.0,-506.0,1.0,181,1653,20,570,25,615,1745],["L914",-2927.0,-2744.0,10.0,286,1794,40,595,0,550,1060],["L915",-2767.0,-2769.0,10.0,287,1788,30,615,35,610,1075],["L916",-2631.0,-2852.0,10.0,291,1788,30,1005,35,615,1110],["L917",-2674.0,-2923.0,10.0,287,1785,35,605,15,600,1100],["L918",-2924.0,-2946.0,10.0,285,1788,35,590,25,580,1100],["L919",-3025.0,-2839.0,10.0,285,1782,40,625,45,615,1090],["L3814",-4598.0,6191.0,288.0,298,1659,40,565,45,575,870],["L569",-301.0,-534.0,0.0,404,2400,20,2965,35,3370,6890],["L1778",-4309.0,2237.0,3.0,238,1725,5,865,10,685,1070],["L3330",-4258.0,4325.0,56.0,267,1791,15,305,20,265,875],["L224",-446.0,-531.0,0.0,1040,6543,40,3785,0,3645,7690]];
const roofPads=[[157.5,281.59375,304.0625,"L211"],[183.0,293.96875,288.375,"L188"],[117.8,368.25,245.125,"L10"],[198.0,360.6875,227.4375,"L4"],[147.0,371.9375,316.15625,"L61"],[92.6,295.1875,311.125,"L524"],[145.8,295.3125,313.4375,"L523"],[107.0,295.25,315.4375,"L208"],[33.0,282.75,332.03125,"L461"],[132.0,290.75,330.5,"L228"],[159.5,286.53125,336.875,"L229"],[165.0,294.1875,330.78125,"L458"],[182.5,294.96875,332.65625,"L458"],[160.6,284.96875,319.4375,"L221"],[190.5,292.125,323.4375,"L223"],[202.0,309.875,335.84375,"L131"],[155.5,311.46875,339.59375,"L131"],[146.0,290.40625,335.03125,"L526"],[158.5,285.125,341.0625,"L232"],[96.2,267.71875,371.4375,"L442"],[153.0,297.5625,321.96875,"L224"]];
const outlines={"L113":[[[334.746,277.146],[334.902,277.146],[334.965,276.802],[334.605,276.724],[334.527,277.083],[334.746,277.146]]],"L438":[[[310.218,302.878],[310.312,302.847],[310.468,302.503],[310.562,302.472],[310.703,302.144],[310.75,302.316],[310.687,302.41],[310.781,302.472],[310.75,302.597],[310.844,302.628],[310.844,302.535],[311.031,302.285],[310.781,302.16],[310.953,301.863],[311.234,301.707],[311.297,301.738],[311.344,301.66],[311.265,301.582],[311.14,301.707],[310.844,301.847],[311.218,301.066],[311.14,300.957],[311.0,301.003],[310.875,301.285],[310.703,301.488],[310.531,301.378],[310.594,301.222],[310.515,301.175],[310.437,301.285],[310.437,301.41],[310.328,301.363],[310.25,301.503],[310.031,301.972],[310.156,302.097],[310.015,302.113],[309.968,302.191],[310.047,302.269],[310.203,302.113],[310.375,302.222],[310.281,302.316],[310.281,302.441],[310.094,302.785],[310.218,302.878]],[[310.297,302.707],[310.218,302.66],[310.265,302.582],[310.344,302.628],[310.297,302.707]],[[310.359,302.488],[310.406,302.316],[310.484,302.332],[310.437,302.472],[310.359,302.488]],[[310.89,301.55],[310.844,301.441],[310.922,301.332],[311.0,301.378],[310.89,301.55]],[[311.047,301.269],[310.968,301.191],[311.015,301.113],[311.094,301.16],[311.047,301.269]]],"L382":[[[333.572,291.281],[333.9,291.172],[334.166,290.906],[334.025,290.672],[333.712,290.766],[333.447,291.062],[333.572,291.281]]],"L118":[[[355.557,304.362],[356.229,304.377],[356.26,303.784],[356.323,303.784],[356.542,304.065],[356.948,303.784],[357.245,303.768],[357.245,302.112],[357.12,301.768],[356.823,301.502],[356.479,301.346],[355.667,301.252],[355.604,301.159],[355.01,301.159],[354.87,301.268],[354.807,301.424],[354.87,303.768],[355.542,303.784],[355.557,304.362]]],"L70":[[[362.578,288.056],[362.922,288.056],[362.984,287.525],[362.938,287.353],[362.891,287.931],[362.844,288.009],[362.641,287.994],[362.828,287.962],[362.922,287.275],[362.953,286.244],[362.453,286.212],[362.391,287.088],[362.359,287.275],[362.281,287.291],[362.109,287.15],[362.109,287.056],[362.203,286.962],[362.172,286.744],[362.234,286.681],[362.172,286.588],[362.234,286.462],[362.141,286.4],[362.172,286.306],[362.312,286.291],[362.359,286.181],[362.125,286.166],[361.953,287.994],[362.578,288.056]],[[362.219,287.978],[362.047,287.869],[362.141,287.838],[362.172,287.744],[362.109,287.65],[362.203,287.588],[362.109,287.431],[362.344,287.384],[362.328,287.931],[362.578,287.962],[362.219,287.978]],[[362.031,287.822],[362.016,287.744],[362.094,287.728],[362.031,287.822]],[[362.031,287.603],[362.062,287.509],[362.141,287.525],[362.031,287.603]],[[362.062,287.291],[362.062,287.228],[362.203,287.244],[362.188,287.291],[362.062,287.291]]],"L184":[[[295.65,279.688],[295.728,279.547],[296.166,279.547],[296.322,279.703],[296.462,279.562],[296.4,279.344],[296.478,279.266],[296.603,279.328],[297.15,278.688],[297.088,278.625],[297.619,277.75],[297.619,277.5],[297.869,277.375],[297.291,277.047],[297.103,277.078],[296.962,276.969],[297.134,276.859],[297.322,276.859],[297.884,277.109],[298.009,277.016],[297.259,276.734],[296.947,276.828],[296.853,276.953],[296.666,276.891],[295.759,276.891],[295.712,276.938],[295.681,277.25],[295.525,277.375],[295.494,278.062],[295.166,278.078],[294.744,278.5],[294.744,278.594],[295.119,279.0],[295.447,279.328],[295.556,279.344],[295.494,279.531],[295.65,279.688]]],"L182":[[[296.916,281.469],[297.212,281.484],[297.4,281.359],[297.9,281.328],[298.556,281.109],[298.838,281.203],[298.931,281.047],[299.181,280.984],[299.775,280.953],[299.931,281.016],[300.088,280.828],[300.806,280.734],[301.088,280.641],[301.212,280.641],[301.369,280.766],[301.9,280.609],[301.947,280.469],[302.166,280.344],[302.291,280.031],[302.447,279.906],[302.447,279.625],[302.572,279.406],[302.462,279.078],[302.197,279.344],[301.947,277.938],[302.009,277.875],[301.962,277.359],[302.072,277.438],[302.134,277.844],[302.353,277.75],[302.322,277.25],[302.384,277.031],[302.103,275.625],[302.072,275.188],[301.9,274.891],[301.588,275.078],[301.494,275.078],[301.462,275.016],[300.338,275.203],[299.994,275.453],[299.306,275.516],[299.275,275.578],[299.041,275.656],[299.103,276.031],[299.072,276.312],[299.197,276.594],[299.197,276.75],[299.119,276.828],[298.838,276.859],[298.791,277.0],[299.009,278.219],[298.962,278.297],[298.744,278.359],[298.244,278.422],[298.041,278.812],[297.259,279.844],[296.478,280.562],[296.478,280.781],[296.556,280.828],[296.806,280.797],[296.978,280.562],[297.072,281.031],[296.697,281.156],[296.728,281.438],[296.916,281.469]],[[296.962,281.328],[297.103,281.25],[296.962,281.328]],[[301.681,280.297],[301.744,280.172],[301.791,280.25],[301.681,280.297]],[[302.025,279.828],[302.056,279.734],[302.072,279.812],[302.025,279.828]],[[299.994,277.828],[299.931,277.516],[300.025,277.516],[300.103,277.688],[300.103,277.812],[299.994,277.828]],[[300.994,277.359],[300.962,277.109],[301.509,277.031],[301.525,277.297],[300.994,277.359]]],"L205":[[[290.094,303.969],[290.734,303.984],[290.766,303.797],[292.922,303.797],[292.953,303.734],[293.125,303.719],[293.281,303.406],[293.25,301.656],[292.812,301.25],[292.797,301.078],[292.578,301.078],[292.547,300.953],[292.047,300.953],[292.016,301.078],[291.828,301.078],[291.828,301.141],[290.828,301.141],[291.359,301.203],[290.797,301.172],[289.609,301.203],[289.562,301.25],[289.438,301.438],[289.406,302.812],[289.609,302.828],[289.625,302.906],[289.469,303.094],[289.469,303.469],[289.625,303.562],[289.672,303.797],[290.078,303.797],[290.094,303.969]],[[291.953,301.266],[291.906,301.219],[292.016,301.141],[292.031,301.25],[291.953,301.266]],[[292.578,301.266],[292.578,301.141],[292.75,301.25],[292.578,301.266]]],"L211":[[[281.625,305.766],[282.078,305.781],[282.344,305.516],[282.344,305.078],[282.031,304.828],[282.031,304.641],[282.641,304.625],[282.969,304.203],[282.984,303.969],[283.234,303.969],[283.344,304.047],[283.344,304.641],[283.422,304.656],[283.484,304.594],[283.516,304.719],[283.547,304.594],[283.562,304.734],[283.641,304.75],[283.672,304.5],[283.719,304.703],[283.719,303.984],[283.812,303.953],[283.812,303.516],[283.656,303.484],[283.594,302.484],[283.812,302.453],[283.812,301.984],[283.766,301.938],[282.578,301.938],[282.547,302.062],[280.875,302.078],[280.875,302.828],[281.406,302.859],[281.406,303.516],[281.062,303.922],[281.062,304.203],[281.391,304.625],[281.688,304.641],[281.688,304.828],[281.375,305.078],[281.375,305.516],[281.625,305.766]]],"L187":[[[303.423,295.234],[303.705,295.234],[303.408,295.187],[303.314,295.093],[303.298,295.14],[303.423,295.234]],[[302.298,294.984],[302.361,294.984],[302.408,294.781],[302.298,294.984]],[[303.205,294.89],[303.22,294.624],[303.205,294.89]],[[301.267,294.827],[301.33,294.734],[301.392,294.265],[301.47,294.281],[301.533,294.187],[301.751,294.187],[301.892,294.265],[301.876,294.437],[302.189,294.499],[302.267,294.484],[302.267,294.327],[302.376,294.312],[302.548,294.39],[302.533,294.562],[302.58,294.421],[302.72,294.374],[303.314,294.499],[303.236,294.546],[303.251,294.624],[303.564,294.624],[303.564,294.562],[303.658,294.562],[304.392,294.702],[304.455,294.484],[304.455,293.952],[304.611,293.671],[304.58,293.327],[304.736,293.265],[304.83,293.077],[304.798,292.859],[304.986,292.577],[304.923,292.421],[304.986,292.109],[304.517,291.984],[304.486,291.609],[304.705,291.546],[304.642,290.702],[304.001,290.749],[302.97,290.562],[302.908,290.468],[302.658,290.406],[302.595,290.468],[302.064,290.406],[301.189,289.906],[301.033,289.906],[300.845,289.812],[300.033,289.812],[299.533,289.906],[298.001,289.531],[298.111,289.702],[297.845,289.906],[297.548,290.265],[297.361,290.577],[297.298,290.859],[297.205,290.921],[297.33,293.64],[297.533,293.656],[297.533,293.406],[298.314,292.999],[298.658,292.624],[299.017,293.077],[298.767,293.109],[298.736,293.359],[298.798,293.39],[298.767,293.64],[298.814,293.687],[299.126,293.687],[299.189,293.781],[299.283,293.718],[299.345,293.781],[299.814,293.843],[299.798,293.984],[299.876,294.124],[299.955,294.109],[300.001,293.874],[300.345,293.937],[300.345,293.999],[300.501,294.062],[300.751,293.999],[300.97,294.062],[301.001,294.124],[301.251,294.093],[301.361,294.171],[301.236,294.734],[301.267,294.827]],[[300.892,294.64],[300.908,294.468],[300.892,294.64]],[[303.376,294.562],[303.486,294.546],[303.376,294.562]],[[300.923,294.452],[300.939,294.312],[300.923,294.452]],[[299.08,294.296],[299.095,294.124],[299.08,294.296]],[[300.955,294.296],[300.97,294.124],[300.955,294.296]],[[302.126,294.312],[302.236,294.296],[302.126,294.312]],[[299.111,294.109],[299.126,293.968],[299.111,294.109]],[[299.142,293.952],[299.158,293.781],[299.142,293.952]]],"L188":[[[294.844,289.719],[295.297,289.734],[295.375,289.656],[295.344,289.5],[295.406,289.375],[295.484,288.266],[295.328,288.266],[295.297,288.141],[295.281,288.281],[295.406,288.312],[295.141,288.328],[295.25,288.281],[295.234,288.141],[295.141,288.203],[295.078,288.109],[294.266,288.109],[294.109,288.016],[293.547,288.016],[293.516,288.078],[292.797,288.016],[292.703,288.141],[292.594,288.156],[292.594,288.25],[292.688,288.312],[292.594,288.875],[292.672,289.422],[293.453,289.484],[293.516,289.547],[294.078,289.547],[294.141,289.609],[294.703,289.609],[294.703,289.672],[294.844,289.719]],[[295.297,289.422],[295.281,289.344],[295.328,289.328],[295.297,289.422]]],"L206":[[[292.125,305.859],[292.859,305.875],[292.891,305.25],[293.266,305.25],[293.359,305.5],[293.547,305.375],[293.703,305.375],[293.734,305.25],[294.297,305.25],[294.375,304.734],[294.312,304.359],[293.734,304.406],[293.703,304.281],[293.297,304.281],[293.266,304.406],[292.109,304.344],[292.125,305.859]]],"L189":[[[293.641,294.484],[293.969,294.5],[294.031,294.438],[294.25,294.438],[294.281,294.375],[294.906,294.375],[294.938,294.438],[295.156,294.438],[295.188,294.375],[295.422,294.359],[295.453,293.109],[295.312,293.094],[295.234,293.016],[295.328,292.984],[295.328,292.797],[295.109,292.297],[294.781,292.031],[294.219,292.094],[294.25,292.188],[294.312,292.125],[294.609,292.109],[294.219,292.344],[294.109,292.234],[294.062,292.031],[293.094,292.031],[293.031,292.25],[292.672,292.266],[292.672,294.047],[293.281,294.062],[293.297,294.328],[293.344,294.375],[293.688,294.375],[293.609,294.453],[293.641,294.484]]],"L191":[[[293.516,291.594],[294.031,291.609],[294.062,291.484],[295.062,291.484],[295.078,290.625],[294.922,290.594],[294.922,290.406],[294.812,290.391],[294.75,290.297],[294.062,290.266],[294.0,290.078],[293.594,290.078],[293.531,290.203],[292.812,290.203],[292.703,290.344],[292.703,291.469],[293.5,291.484],[293.516,291.594]]],"L3031":[[[251.906,283.156],[252.219,282.906],[252.031,282.719],[252.344,282.469],[252.188,282.438],[252.188,282.25],[252.047,282.109],[251.891,282.172],[251.844,282.094],[252.141,281.859],[252.422,282.203],[253.031,281.562],[252.969,281.469],[253.094,281.344],[252.828,281.047],[252.703,281.172],[252.594,281.094],[252.781,280.844],[252.5,280.562],[252.469,280.344],[252.031,279.938],[252.156,279.719],[252.078,279.672],[251.859,279.859],[251.969,279.688],[251.938,279.625],[251.891,279.578],[251.766,279.734],[251.688,279.688],[251.781,279.531],[251.703,279.391],[251.547,279.516],[251.391,279.453],[251.266,279.578],[251.203,279.547],[251.0,279.844],[250.562,280.281],[250.75,280.5],[250.75,280.625],[251.125,280.969],[251.047,281.047],[250.828,281.016],[250.812,281.125],[250.438,281.5],[250.812,281.938],[250.938,282.25],[251.531,282.812],[251.734,283.109],[251.828,283.047],[251.906,283.156]],[[251.391,282.453],[251.062,282.156],[251.0,281.969],[251.047,281.859],[251.203,282.109],[251.469,282.188],[251.5,282.281],[251.391,282.453]],[[251.766,282.047],[251.656,281.938],[251.656,281.781],[251.469,281.562],[251.469,281.375],[251.312,281.25],[251.328,281.172],[251.969,281.812],[251.766,282.047]],[[252.234,281.484],[252.125,281.406],[252.219,281.281],[252.156,281.156],[252.328,281.297],[252.516,281.109],[252.594,281.188],[252.484,281.203],[252.234,281.484]],[[251.703,281.422],[251.625,281.312],[251.766,281.172],[251.875,281.25],[251.703,281.422]],[[251.984,281.234],[251.906,281.156],[251.953,281.078],[252.031,281.094],[251.984,281.234]],[[251.266,281.172],[251.203,281.078],[251.266,281.172]]],"L1548":[[[115.741,297.981],[116.772,296.825],[117.491,296.138],[117.819,295.716],[117.944,295.809],[118.084,295.669],[117.991,295.575],[118.084,295.419],[120.788,292.528],[120.912,292.591],[121.053,292.481],[120.991,292.325],[121.241,292.012],[121.866,291.388],[122.147,291.012],[122.944,290.216],[123.053,290.169],[122.991,290.044],[122.412,289.497],[122.241,289.544],[122.303,289.638],[120.444,291.653],[120.288,291.778],[120.162,291.684],[120.116,291.731],[120.084,291.825],[120.147,291.95],[118.459,293.825],[117.959,294.262],[117.709,294.606],[117.35,294.966],[117.256,294.903],[117.116,294.919],[117.116,295.044],[117.178,295.106],[117.147,295.2],[115.741,296.762],[115.194,297.309],[115.053,297.356],[115.741,297.981]]],"L9":[[[367.619,242.628],[368.072,242.362],[368.744,241.847],[368.525,241.347],[368.338,241.097],[368.041,240.862],[367.478,241.269],[367.228,241.019],[366.994,241.253],[367.181,241.503],[366.931,241.691],[366.962,241.941],[367.244,242.347],[367.619,242.628]]],"L10":[[[369.343,246.659],[369.452,246.675],[369.468,246.503],[369.53,246.472],[369.53,246.284],[369.468,246.253],[369.468,245.628],[369.812,245.472],[369.843,245.034],[369.968,245.034],[369.968,245.441],[370.108,245.456],[370.124,245.003],[370.296,244.894],[370.312,245.441],[370.421,245.456],[370.436,244.847],[370.733,244.581],[370.796,244.644],[371.015,244.581],[371.046,244.644],[371.077,244.55],[371.28,244.534],[371.28,243.941],[371.186,243.503],[371.062,243.284],[371.155,243.159],[370.999,242.909],[370.483,242.456],[370.265,242.394],[370.171,242.3],[369.796,242.269],[369.546,242.113],[369.483,242.206],[369.233,242.238],[369.046,242.488],[368.936,242.441],[368.936,242.816],[369.108,243.019],[369.483,242.738],[369.64,242.706],[369.796,242.738],[369.89,242.925],[370.14,242.925],[369.812,243.503],[370.14,243.8],[370.671,243.456],[370.718,243.597],[370.686,243.753],[371.03,243.941],[371.03,244.159],[370.671,244.238],[370.233,244.581],[369.921,244.675],[369.702,244.644],[369.452,244.488],[368.108,244.488],[368.046,244.613],[367.749,244.816],[367.718,244.941],[367.78,245.972],[368.108,246.3],[369.343,246.659]],[[373.593,243.941],[374.03,243.941],[373.968,242.691],[373.858,242.675],[373.843,242.566],[374.093,242.534],[374.093,242.066],[373.874,242.034],[373.858,241.738],[373.655,241.753],[373.655,241.941],[373.718,241.972],[373.655,242.066],[373.655,242.534],[373.718,242.566],[373.718,243.441],[373.546,243.456],[373.53,243.659],[373.436,243.691],[373.436,243.847],[373.577,243.863],[373.593,243.941]],[[369.624,241.753],[369.921,241.769],[370.03,241.691],[370.155,241.441],[370.077,241.206],[369.499,241.597],[369.624,241.753]],[[371.936,240.128],[372.405,239.816],[372.296,239.644],[371.843,239.972],[371.936,240.128]]],"L179":[[[295.922,272.0],[297.094,271.453],[297.344,271.453],[297.359,271.312],[297.453,271.281],[297.453,271.156],[297.547,271.062],[297.547,270.875],[297.453,270.781],[297.391,270.438],[297.156,270.484],[297.078,270.281],[296.25,269.328],[295.969,269.172],[295.656,269.172],[295.406,269.359],[294.297,270.531],[294.5,270.766],[294.719,270.766],[294.766,270.969],[295.922,272.0]]],"L181":[[[296.691,273.984],[297.675,273.969],[297.738,273.875],[298.112,273.875],[298.378,273.578],[298.441,273.359],[298.316,273.172],[298.284,272.984],[298.378,272.891],[298.378,272.734],[298.191,271.984],[297.925,271.406],[297.644,271.469],[297.519,271.25],[297.144,271.281],[296.956,271.438],[296.206,271.719],[295.972,271.922],[296.191,273.078],[296.097,273.203],[296.159,273.453],[296.316,273.828],[296.691,273.984]]],"L196":[[[259.813,276.226],[260.735,276.21],[260.798,276.148],[261.391,276.054],[262.126,275.663],[261.985,275.429],[264.032,275.413],[264.016,275.054],[261.907,275.038],[262.251,274.507],[262.47,273.851],[262.532,273.444],[262.501,272.757],[262.407,272.413],[262.157,271.819],[261.938,271.507],[264.016,271.491],[264.016,271.085],[261.548,271.085],[261.235,270.835],[260.766,270.585],[260.141,270.398],[259.423,270.335],[259.36,270.398],[258.61,270.523],[258.298,270.679],[257.704,271.085],[257.188,271.632],[256.845,272.351],[256.72,273.069],[256.72,273.476],[256.845,274.163],[257.157,274.788],[257.704,275.429],[258.141,275.741],[258.704,276.023],[259.298,276.179],[259.813,276.226]]],"L487":[[[275.981,260.541],[276.794,260.541],[276.794,259.728],[276.888,259.697],[276.872,259.462],[276.466,259.462],[276.466,259.306],[276.153,259.275],[276.091,259.337],[276.028,259.275],[275.966,259.337],[275.122,259.337],[275.059,259.619],[274.778,259.619],[274.7,259.697],[274.716,260.431],[275.981,260.541]]],"L5110":[[[124.384,261.075],[124.494,261.091],[124.509,260.981],[124.603,260.95],[124.634,260.762],[124.588,260.716],[124.431,260.684],[124.384,260.731],[124.384,261.075]]],"L8":[[[366.016,240.425],[366.219,240.441],[367.062,239.816],[367.219,239.909],[367.266,239.862],[367.172,239.488],[366.984,239.175],[366.656,238.816],[366.531,238.753],[365.453,239.519],[365.547,239.831],[366.016,240.425]]],"L2":[[[356.453,224.7],[356.765,224.325],[356.89,224.262],[356.984,224.137],[356.984,224.012],[357.094,223.997],[357.25,223.747],[357.5,223.747],[357.734,223.45],[357.375,223.184],[357.219,222.934],[357.031,222.872],[356.765,222.606],[356.828,222.481],[356.687,222.34],[355.594,221.403],[355.5,221.403],[355.328,221.606],[355.297,221.762],[353.828,223.512],[354.937,224.434],[355.281,224.028],[355.5,224.215],[355.656,224.028],[356.453,224.7]],[[358.297,222.95],[358.515,222.731],[358.328,222.575],[358.156,222.309],[357.953,222.606],[358.14,222.856],[358.297,222.95]],[[357.265,221.887],[357.484,221.668],[357.297,221.512],[357.359,221.45],[357.281,221.465],[357.25,221.34],[357.125,221.34],[357.14,221.293],[356.984,221.137],[357.015,221.075],[356.937,221.059],[356.906,220.965],[356.812,220.965],[356.64,220.7],[356.437,220.528],[356.234,220.762],[356.265,220.825],[356.422,220.918],[356.422,221.012],[356.609,221.168],[356.609,221.231],[356.687,221.309],[356.75,221.278],[356.765,221.387],[357.109,221.793],[357.265,221.887]]],"L4":[[[360.281,229.688],[362.609,228.047],[362.781,228.094],[362.562,227.75],[362.625,227.688],[362.469,227.5],[362.5,227.375],[362.125,226.938],[362.156,226.875],[361.844,226.594],[361.656,226.188],[361.719,226.125],[361.344,225.406],[361.266,225.359],[361.078,225.484],[360.922,225.266],[358.406,227.062],[358.578,227.328],[358.906,227.125],[359.062,227.375],[359.094,227.938],[359.344,228.438],[359.734,228.828],[360.203,228.984],[360.344,229.188],[360.375,229.25],[360.094,229.5],[360.281,229.688]]],"L1":[[[353.347,222.534],[353.566,222.378],[352.941,221.691],[353.034,221.566],[353.206,221.456],[353.644,221.956],[353.956,221.988],[355.941,219.659],[356.409,219.191],[356.253,218.847],[356.284,218.753],[355.941,218.097],[355.972,217.878],[355.909,217.722],[356.066,217.409],[356.128,216.847],[355.831,216.394],[355.081,215.956],[354.909,215.972],[355.05,216.081],[354.894,216.081],[354.909,216.003],[354.8,215.988],[354.331,216.55],[354.269,216.519],[354.081,216.706],[353.894,216.738],[353.612,216.956],[353.456,217.175],[352.316,218.128],[352.331,218.394],[352.081,218.3],[351.003,219.316],[351.206,219.519],[351.159,219.347],[351.331,219.175],[351.472,219.472],[351.628,219.628],[351.488,219.8],[351.3,219.706],[351.378,219.878],[351.425,219.925],[351.738,219.738],[351.972,220.034],[351.784,220.253],[352.128,220.659],[352.191,221.097],[352.597,221.534],[352.503,221.628],[352.722,221.691],[352.597,221.784],[353.034,222.284],[353.347,222.534]],[[353.144,222.3],[352.8,221.769],[353.222,222.253],[353.144,222.3]],[[353.675,221.8],[353.503,221.659],[353.581,221.644],[353.675,221.8]],[[352.675,221.362],[352.441,220.972],[352.472,220.534],[352.55,220.394],[352.659,220.566],[352.659,220.753],[352.941,221.128],[352.675,221.362]],[[353.019,221.05],[352.691,220.722],[352.738,220.644],[353.019,221.05]],[[352.175,220.519],[352.128,220.472],[352.175,220.425],[352.175,220.519]],[[355.331,220.144],[355.159,220.003],[355.284,219.909],[355.409,219.659],[355.409,219.503],[356.05,218.925],[356.191,219.191],[355.862,219.55],[355.769,219.488],[355.628,219.628],[355.503,219.784],[355.597,219.878],[355.331,220.144]],[[355.331,219.612],[355.128,219.191],[355.331,218.988],[355.644,218.894],[355.784,219.003],[355.519,219.269],[355.362,219.112],[355.253,219.316],[355.378,219.409],[355.331,219.612]],[[351.738,219.488],[351.566,219.222],[352.112,218.706],[352.738,218.206],[352.8,218.175],[352.831,218.238],[352.956,218.238],[353.362,218.144],[353.503,217.941],[353.362,218.269],[352.956,218.3],[352.456,218.519],[352.238,218.706],[352.034,218.909],[351.738,219.488]],[[355.925,218.894],[355.988,218.8],[355.925,218.894]],[[354.925,218.862],[354.941,218.628],[354.831,218.738],[354.722,218.597],[354.909,218.066],[354.988,218.019],[355.081,218.112],[355.191,218.097],[355.128,218.253],[355.378,218.597],[355.144,218.8],[354.925,218.862]],[[355.831,218.55],[355.644,218.238],[355.831,218.55]],[[352.925,218.112],[353.019,217.988],[353.034,218.066],[352.925,218.112]],[[355.706,218.112],[355.269,217.675],[355.034,217.534],[354.972,217.253],[354.753,217.159],[354.722,217.003],[354.581,216.831],[354.331,216.894],[354.238,216.988],[354.066,216.909],[354.675,216.581],[354.784,216.472],[354.659,216.378],[354.925,216.206],[355.05,216.206],[355.3,216.362],[355.581,216.394],[355.769,216.488],[355.878,216.628],[355.597,216.503],[355.784,216.659],[355.894,216.894],[355.769,216.894],[355.55,216.738],[355.472,216.659],[355.488,216.488],[355.362,216.706],[354.925,216.488],[354.847,216.722],[354.925,217.019],[355.019,217.081],[355.222,217.066],[355.284,217.191],[355.253,217.409],[355.362,217.612],[355.659,217.441],[355.738,217.081],[356.003,217.003],[356.003,217.128],[355.753,217.534],[355.706,218.112]],[[355.269,218.05],[355.331,217.862],[355.441,218.003],[355.269,218.05]],[[352.769,217.988],[352.691,217.941],[352.738,217.862],[352.769,217.988]],[[353.519,217.831],[353.409,217.659],[353.738,217.362],[353.722,217.441],[353.628,217.472],[353.659,217.566],[353.519,217.831]],[[354.894,217.8],[354.956,217.55],[355.191,217.753],[354.894,217.8]],[[353.394,217.362],[353.488,217.238],[353.534,217.316],[353.394,217.362]],[[353.8,217.175],[353.894,217.05],[353.8,217.175]],[[355.503,216.472],[355.597,216.472],[355.519,216.425],[355.503,216.472]]],"L472":[[[239.016,227.724],[239.703,227.724],[239.688,225.552],[239.031,225.521],[238.734,225.567],[238.734,225.817],[238.828,225.849],[238.828,226.13],[239.016,226.161],[239.016,227.724]],[[235.203,227.411],[235.875,227.427],[235.906,227.333],[235.969,227.396],[236.125,227.333],[236.156,227.427],[236.406,227.427],[236.438,227.333],[236.594,227.396],[236.672,227.224],[236.563,227.114],[236.438,227.208],[236.406,227.114],[236.156,227.114],[236.125,227.208],[236.0,227.114],[235.906,227.208],[235.875,226.927],[235.219,226.927],[235.203,227.411]],[[237.078,227.192],[237.453,227.192],[237.438,225.802],[237.141,225.817],[237.078,227.192]],[[236.359,226.974],[236.5,226.989],[236.641,226.786],[236.531,226.614],[236.344,226.614],[236.266,226.724],[236.266,226.849],[236.359,226.974]],[[235.578,226.817],[235.75,226.833],[235.797,226.786],[235.828,226.692],[235.75,226.521],[235.547,226.567],[235.516,226.724],[235.578,226.817]],[[236.109,226.505],[236.422,226.474],[236.422,226.38],[236.328,226.349],[236.344,226.114],[236.766,226.099],[236.766,225.13],[235.75,225.114],[235.734,225.067],[236.719,225.052],[236.766,224.849],[236.734,224.567],[235.719,224.552],[235.672,224.88],[235.563,224.958],[234.906,224.958],[234.891,224.474],[237.063,224.458],[237.094,224.896],[237.875,224.896],[237.891,224.661],[237.734,224.63],[237.734,224.224],[237.891,224.192],[237.891,223.755],[238.047,223.724],[238.047,223.224],[238.156,223.239],[238.234,223.161],[238.156,223.052],[238.047,223.067],[238.047,222.567],[237.734,222.536],[237.734,221.849],[238.594,221.833],[238.609,221.442],[237.75,221.427],[237.719,221.083],[234.313,221.083],[234.281,221.427],[233.188,221.427],[233.188,221.833],[234.297,221.849],[234.297,222.536],[233.953,222.567],[233.953,223.724],[235.453,223.755],[235.438,224.052],[234.563,223.989],[234.531,224.083],[234.313,224.083],[234.281,223.927],[233.969,223.927],[233.953,224.724],[234.25,224.739],[234.266,224.474],[234.5,224.458],[234.516,225.067],[234.391,225.099],[234.406,225.271],[235.625,225.208],[235.641,226.099],[236.094,226.114],[236.109,226.505]],[[239.797,225.786],[239.953,225.724],[239.953,225.567],[239.813,225.489],[239.766,225.536],[239.797,225.786]],[[235.422,225.63],[235.531,225.614],[235.578,225.536],[235.5,225.427],[235.406,225.427],[235.359,225.505],[235.422,225.63]],[[234.734,225.536],[234.813,225.552],[234.859,225.474],[234.781,225.364],[234.703,225.411],[234.734,225.536]],[[239.891,225.474],[239.953,225.474],[239.938,225.364],[239.859,225.411],[239.891,225.474]],[[239.266,225.442],[239.375,225.458],[239.391,225.38],[239.313,225.364],[239.266,225.442]],[[239.422,225.442],[239.547,225.411],[239.438,225.364],[239.422,225.442]],[[235.203,225.411],[235.359,225.411],[235.344,225.239],[235.172,225.286],[235.203,225.411]],[[234.594,225.239],[234.578,224.474],[234.656,224.458],[234.672,225.192],[234.922,225.224],[234.594,225.239]],[[239.266,225.224],[239.531,225.239],[239.547,225.067],[239.703,225.036],[239.703,224.817],[239.281,224.802],[239.266,225.224]],[[239.859,225.036],[239.938,225.052],[239.953,224.974],[239.875,224.958],[239.859,225.036]],[[238.828,224.099],[238.953,224.099],[238.938,223.958],[238.828,223.974],[238.828,224.099]],[[239.578,224.099],[239.703,224.099],[239.688,223.958],[239.578,223.974],[239.578,224.099]],[[238.141,222.974],[238.234,222.942],[238.188,222.802],[238.078,222.849],[238.078,222.942],[238.141,222.974]],[[239.047,222.911],[239.313,222.927],[239.328,222.755],[239.063,222.739],[239.047,222.911]],[[238.109,222.755],[238.234,222.724],[238.188,222.614],[238.078,222.661],[238.109,222.755]],[[237.984,222.474],[238.063,222.489],[238.203,222.317],[238.047,222.13],[238.109,222.036],[238.031,221.927],[237.938,221.927],[237.859,222.036],[237.984,222.161],[237.859,222.317],[237.984,222.474]]],"L5291":[[[179.144,224.019],[179.347,224.003],[179.456,223.894],[179.456,223.8],[179.394,223.769],[179.425,223.706],[179.284,223.597],[179.097,223.628],[179.081,223.738],[179.019,223.738],[179.019,223.831],[179.081,223.862],[179.019,223.894],[179.144,224.019]]],"L1977":[[[321.734,199.531],[321.859,199.469],[321.922,198.969],[321.859,198.719],[321.781,198.641],[321.641,198.688],[321.766,198.469],[321.766,198.312],[321.734,198.094],[321.547,198.0],[321.547,197.781],[321.734,197.469],[321.547,197.156],[321.547,197.031],[321.656,197.016],[321.703,196.906],[321.641,196.094],[321.484,195.469],[321.547,195.094],[321.406,194.984],[321.25,194.984],[321.234,195.062],[321.172,195.062],[321.172,194.594],[321.062,194.422],[320.656,194.422],[320.578,194.5],[320.578,194.844],[320.641,194.938],[320.547,195.188],[320.578,195.312],[320.047,195.344],[320.016,196.031],[320.469,196.047],[320.516,196.219],[320.453,196.562],[320.203,197.031],[320.234,197.062],[319.828,197.406],[319.828,198.094],[319.891,198.219],[320.031,198.297],[320.047,197.844],[320.266,198.0],[320.203,198.969],[320.078,199.0],[320.125,199.203],[320.25,199.297],[320.406,199.297],[320.438,199.203],[321.406,199.203],[321.531,199.359],[321.688,199.234],[321.641,199.469],[321.734,199.531]],[[319.938,198.141],[319.859,198.0],[319.859,197.719],[319.891,197.469],[319.969,197.391],[319.938,198.141]],[[320.312,197.047],[320.438,196.703],[320.484,196.906],[320.312,197.047]],[[320.719,195.141],[320.688,194.859],[320.766,194.875],[320.766,195.125],[320.719,195.141]]],"L400":[[[225.747,184.922],[225.919,184.938],[226.091,184.734],[226.091,184.609],[225.919,184.375],[225.762,184.375],[225.559,184.609],[225.591,184.828],[225.747,184.922]]],"L6227":[[[124.745,193.921],[124.854,193.936],[124.995,193.796],[124.854,193.592],[124.761,193.592],[124.651,193.733],[124.682,193.889],[124.745,193.921]]],"L285":[[[105.344,206.452],[105.704,206.468],[105.719,206.421],[105.204,206.405],[105.344,206.452]],[[105.719,206.39],[105.829,206.405],[106.157,206.265],[106.047,206.155],[106.016,206.28],[105.719,206.39]],[[104.782,206.359],[105.157,206.359],[104.797,206.312],[104.766,206.187],[104.782,206.359]],[[104.782,206.171],[104.797,205.937],[104.782,206.171]],[[105.626,206.015],[105.719,205.952],[105.547,205.843],[105.501,205.921],[105.626,206.015]],[[106.563,206.015],[106.626,206.015],[106.61,205.905],[106.563,206.015]],[[104.813,205.921],[104.829,205.78],[104.813,205.921]],[[106.626,205.859],[106.641,205.249],[106.626,205.859]],[[105.282,205.609],[105.344,205.609],[105.251,205.484],[105.376,205.359],[105.376,204.984],[105.266,204.905],[105.047,204.874],[104.985,205.03],[104.954,204.905],[104.969,205.14],[104.907,205.109],[104.876,205.421],[105.235,205.53],[105.282,205.609]],[[104.844,205.577],[104.86,205.437],[104.844,205.577]],[[105.532,205.327],[105.594,205.327],[105.547,205.218],[105.469,205.296],[105.532,205.327]],[[106.594,205.234],[106.61,205.062],[106.594,205.234]],[[105.501,205.14],[106.454,205.155],[106.469,204.859],[106.626,204.859],[106.641,205.062],[106.657,204.827],[104.985,204.78],[104.985,204.874],[105.016,204.812],[105.485,204.843],[105.501,205.14]]],"L806":[[[94.172,183.938],[94.562,183.953],[94.641,183.75],[94.516,183.656],[94.625,183.516],[94.766,183.5],[94.797,183.312],[94.984,183.031],[95.203,182.938],[95.203,182.75],[95.344,182.609],[95.297,182.688],[95.375,182.766],[95.422,182.75],[95.359,182.688],[95.406,182.641],[95.625,182.766],[95.859,182.406],[95.969,182.422],[96.172,182.188],[96.234,182.062],[95.953,181.844],[96.547,181.062],[96.438,180.922],[96.312,180.859],[96.219,180.984],[96.062,180.859],[95.578,181.406],[95.453,181.688],[95.234,181.812],[95.109,182.125],[95.062,182.172],[95.0,182.109],[94.922,182.188],[94.859,182.281],[94.922,182.375],[94.859,182.469],[93.984,183.562],[94.109,183.688],[94.047,183.844],[94.172,183.938]]],"L3789":[[[75.707,205.31],[75.91,205.294],[75.926,205.123],[75.629,205.107],[75.582,205.185],[75.613,205.279],[75.707,205.31]],[[75.082,204.966],[75.222,204.982],[75.426,204.873],[75.519,204.654],[75.457,204.529],[75.613,204.435],[75.535,204.419],[75.441,204.263],[75.285,204.388],[75.254,204.326],[75.097,204.326],[74.894,204.466],[74.832,204.716],[74.926,204.904],[75.082,204.966]],[[74.551,204.529],[74.566,204.263],[74.332,204.404],[74.551,204.529]],[[75.894,204.498],[76.191,204.388],[76.332,204.279],[76.301,204.216],[76.394,204.123],[76.254,203.919],[75.972,204.044],[75.926,203.935],[75.988,203.873],[75.926,203.748],[75.754,203.607],[75.691,203.638],[75.597,203.576],[75.457,203.654],[75.457,203.779],[75.738,204.279],[75.613,204.404],[75.816,204.357],[75.894,204.498]]],"L317":[[[103.678,181.641],[103.741,181.641],[103.803,180.797],[103.741,178.047],[103.584,177.266],[103.459,176.078],[102.959,173.859],[101.459,168.297],[101.506,168.188],[101.709,168.078],[101.959,167.703],[101.803,167.172],[101.506,166.938],[101.1,166.938],[100.959,166.516],[100.803,165.766],[100.116,163.453],[99.741,161.797],[99.084,159.578],[98.428,156.922],[98.147,156.047],[97.522,153.516],[96.803,151.047],[96.803,150.828],[96.709,150.641],[96.428,149.391],[96.241,148.953],[96.178,148.391],[95.897,147.641],[95.741,146.859],[95.616,146.578],[95.491,145.922],[95.412,145.812],[95.038,145.938],[94.975,146.062],[94.662,146.031],[94.616,146.172],[95.147,148.203],[94.788,147.469],[94.491,147.672],[94.897,148.609],[95.241,149.641],[95.553,150.297],[95.772,150.984],[96.116,152.484],[96.303,152.984],[96.866,155.234],[97.084,155.859],[97.553,157.828],[97.866,158.797],[98.147,160.047],[98.553,161.328],[98.991,163.172],[100.022,166.891],[100.084,167.203],[99.616,167.641],[99.616,168.078],[100.006,168.406],[100.459,168.516],[101.678,173.234],[101.991,174.172],[102.022,174.547],[102.147,174.797],[102.241,175.547],[102.428,176.234],[102.491,176.953],[102.709,177.953],[103.053,181.578],[103.678,181.641]]],"L833":[[[171.641,138.721],[171.781,138.705],[171.859,138.596],[171.859,138.408],[171.75,138.33],[171.594,138.361],[171.484,138.502],[171.484,138.627],[171.641,138.721]]],"L3754":[[[126.376,133.267],[126.642,133.283],[127.001,132.955],[127.001,132.642],[126.673,132.314],[126.361,132.314],[126.126,132.517],[126.032,132.736],[126.126,133.08],[126.376,133.267]]],"L3422":[[[330.657,108.319],[330.892,108.303],[330.97,108.194],[330.97,108.038],[330.86,107.897],[330.642,107.897],[330.532,108.038],[330.563,108.257],[330.657,108.319]]],"L4792":[[[287.053,102.525],[287.225,102.478],[288.006,101.978],[288.194,101.916],[288.272,101.838],[288.209,101.681],[288.303,101.588],[287.928,101.025],[287.991,100.962],[287.834,100.712],[287.788,100.666],[287.569,100.791],[287.288,100.384],[286.741,100.712],[286.866,100.994],[286.803,101.056],[286.959,101.181],[286.928,101.275],[287.1,101.353],[287.209,101.525],[287.162,101.634],[286.772,101.869],[286.897,102.056],[286.834,102.212],[287.053,102.525]],[[286.912,100.822],[286.866,100.775],[286.912,100.728],[286.959,100.775],[286.912,100.822]]],"L3819":[[[214.641,84.225],[214.734,84.194],[214.703,83.912],[214.656,83.866],[214.406,83.897],[214.391,84.162],[214.641,84.225]]],"L3821":[[[230.175,109.641],[230.3,109.578],[230.3,109.359],[230.003,109.312],[229.956,109.609],[230.175,109.641]]],"L3820":[[[177.159,101.678],[177.284,101.678],[177.347,101.334],[177.019,101.256],[176.941,101.397],[176.941,101.584],[177.159,101.678]]],"L3802":[[[225.712,73.534],[225.869,73.503],[225.775,73.378],[225.9,73.316],[225.681,73.284],[225.806,73.191],[225.416,73.144],[225.275,73.347],[225.306,73.409],[225.416,73.519],[225.712,73.534]],[[224.65,72.972],[224.947,72.925],[224.994,72.847],[224.884,72.769],[224.666,72.738],[224.619,72.784],[224.65,72.972]]],"L822":[[[201.891,70.047],[201.906,69.875],[201.891,70.047]],[[201.859,69.859],[201.906,69.781],[202.062,69.781],[202.219,69.625],[202.344,69.625],[202.391,69.484],[202.516,69.453],[202.359,69.047],[202.391,68.828],[202.266,68.547],[202.266,67.953],[201.969,67.938],[201.844,67.812],[201.625,67.812],[201.547,67.703],[201.578,67.641],[201.531,67.594],[201.781,67.562],[201.859,67.766],[201.938,67.781],[201.969,67.375],[201.812,67.375],[201.75,67.438],[201.219,67.375],[201.109,67.484],[201.109,67.672],[201.297,67.797],[201.297,67.891],[201.156,68.0],[200.859,67.984],[201.062,68.094],[201.172,68.266],[201.422,69.734],[201.562,69.844],[201.859,69.859]],[[202.094,68.562],[202.078,68.422],[202.156,68.344],[202.234,68.547],[202.094,68.562]]],"L3579":[[[191.397,62.931],[191.678,62.9],[191.6,62.603],[191.334,62.619],[191.397,62.931]]],"L2942":[[[185.288,36.806],[185.444,36.775],[185.397,36.634],[185.225,36.712],[185.288,36.806]]],"L119":[[[355.266,309.272],[357.219,309.288],[357.297,309.241],[357.266,309.178],[357.422,308.897],[357.266,308.647],[357.391,308.303],[357.484,308.209],[357.484,307.897],[357.297,307.616],[357.297,307.178],[356.922,307.116],[356.984,306.366],[356.953,305.959],[357.531,305.819],[357.547,305.741],[357.438,305.538],[356.297,305.616],[356.297,305.834],[356.359,305.928],[356.641,306.116],[356.625,306.725],[356.375,306.256],[356.125,306.444],[356.078,306.397],[355.969,305.881],[355.844,305.881],[355.625,305.756],[355.344,305.756],[355.078,305.959],[355.047,306.116],[354.922,306.272],[354.922,306.522],[355.016,306.866],[355.062,306.944],[355.141,306.928],[355.172,307.084],[355.031,307.038],[354.891,307.116],[354.859,307.241],[354.859,309.241],[355.266,309.272]],[[355.281,309.1],[355.047,308.928],[355.078,308.616],[355.188,308.538],[355.281,309.1]],[[356.719,309.1],[356.703,308.741],[356.578,308.709],[356.594,308.6],[356.812,308.631],[356.906,308.788],[357.203,308.803],[357.156,309.1],[356.719,309.1]],[[355.688,309.069],[355.719,308.975],[355.797,308.991],[355.688,309.069]],[[356.031,308.944],[356.047,308.803],[356.156,308.694],[356.172,308.928],[356.031,308.944]],[[355.469,308.725],[355.234,308.522],[355.281,308.162],[355.438,308.256],[355.672,308.178],[355.578,308.553],[355.672,308.709],[355.469,308.725]],[[356.0,308.569],[355.938,308.256],[356.172,308.428],[356.0,308.569]],[[355.375,307.975],[355.203,307.928],[355.281,307.85],[355.375,307.975]],[[355.062,307.756],[354.953,307.491],[355.125,307.412],[355.219,307.288],[355.375,307.288],[355.422,307.397],[355.062,307.756]],[[356.688,307.444],[356.609,307.272],[356.359,307.053],[356.438,306.944],[356.594,306.912],[356.625,306.819],[356.641,307.084],[356.797,307.334],[356.688,307.444]]],"L122":[[[365.611,314.541],[366.298,314.541],[366.392,313.979],[366.111,313.916],[366.283,313.182],[367.127,313.307],[367.189,313.369],[367.361,313.354],[367.658,312.088],[368.298,312.26],[368.048,313.479],[368.627,313.557],[368.689,313.619],[368.861,313.604],[369.142,311.979],[368.173,311.76],[368.205,311.072],[368.002,310.713],[367.752,310.588],[366.502,310.588],[366.47,311.088],[366.002,311.088],[365.939,310.932],[365.72,310.932],[365.627,310.869],[365.595,311.057],[364.595,311.057],[364.564,310.901],[363.97,310.901],[363.939,310.994],[362.767,311.135],[363.048,311.916],[363.423,312.416],[363.892,312.854],[363.861,312.947],[363.939,313.026],[364.033,312.994],[364.486,313.479],[364.517,313.604],[364.783,313.869],[364.892,313.854],[364.97,314.057],[365.158,314.057],[365.611,314.541]]],"L705":[[[371.094,312.906],[371.484,312.922],[371.578,312.797],[372.0,312.688],[372.062,312.188],[372.062,311.281],[371.641,311.172],[371.578,311.016],[371.234,311.016],[371.047,311.203],[370.719,311.281],[370.656,312.625],[371.047,312.734],[371.094,312.906]]],"L121":[[[359.897,312.144],[360.975,312.159],[361.631,312.034],[361.678,311.862],[361.522,310.988],[360.756,311.034],[360.756,310.878],[359.975,310.878],[359.975,311.034],[359.256,310.972],[359.147,311.3],[359.053,311.988],[359.288,312.097],[359.897,312.144]]],"L61":[[[371.5,316.812],[371.672,316.828],[371.828,316.734],[372.609,316.516],[372.781,316.125],[372.688,315.688],[372.594,315.625],[372.281,315.062],[371.953,314.766],[371.797,314.797],[371.234,314.297],[371.094,314.406],[371.062,315.094],[370.906,315.188],[370.906,315.656],[371.094,316.344],[371.312,316.719],[371.5,316.812]]],"L227":[[[286.969,331.531],[287.172,331.547],[287.203,331.484],[287.312,331.469],[287.328,331.359],[287.406,331.344],[287.625,330.219],[287.562,330.031],[288.156,329.719],[287.969,329.125],[287.609,328.547],[287.234,328.609],[286.75,328.938],[286.812,329.312],[286.531,330.906],[286.406,331.188],[286.484,331.359],[286.703,331.484],[286.969,331.531]]],"L524":[[[294.603,311.503],[295.884,311.503],[295.353,309.441],[295.181,308.988],[295.134,309.097],[295.322,309.722],[294.994,309.706],[294.666,309.784],[294.759,311.222],[294.728,311.409],[294.619,311.425],[294.603,311.503]]],"L523":[[[293.354,316.094],[295.807,316.109],[296.307,316.016],[296.713,315.766],[297.104,315.281],[297.322,314.75],[297.447,313.25],[297.354,309.719],[297.166,309.0],[296.979,308.625],[296.619,308.203],[296.088,307.859],[295.494,307.672],[295.057,307.672],[294.869,307.578],[294.65,307.578],[294.213,307.422],[293.947,307.156],[293.791,306.875],[293.713,305.984],[293.572,306.0],[293.572,307.0],[293.494,307.703],[293.447,306.0],[293.291,306.0],[293.291,307.156],[293.385,308.25],[293.385,311.531],[293.291,311.844],[292.572,312.531],[292.322,313.188],[292.322,315.031],[292.385,315.312],[292.65,315.766],[293.15,316.078],[293.354,316.094]],[[293.369,315.859],[292.932,315.703],[292.729,315.5],[292.572,315.156],[292.572,313.156],[292.76,312.688],[293.416,312.094],[293.572,311.844],[293.635,311.5],[293.635,308.219],[293.9,307.891],[294.15,307.766],[294.932,307.828],[294.994,307.891],[295.307,307.891],[295.494,307.984],[295.775,307.984],[296.275,308.234],[296.729,308.656],[296.947,309.094],[297.104,309.688],[297.072,311.5],[296.854,314.906],[296.541,315.5],[296.307,315.703],[296.025,315.828],[293.369,315.859]],[[296.65,315.609],[296.713,315.516],[296.65,315.609]],[[296.807,315.422],[296.979,315.031],[297.072,314.562],[297.213,311.516],[297.291,312.219],[297.229,314.312],[297.166,314.719],[296.807,315.422]],[[294.166,314.406],[294.869,314.422],[294.9,314.359],[295.822,314.344],[295.807,312.516],[294.182,312.453],[294.104,312.531],[294.104,314.344],[294.166,314.406]],[[293.682,307.859],[293.744,307.109],[293.822,307.25],[294.229,307.594],[293.932,307.672],[293.682,307.859]]],"L208":[[[295.109,315.906],[295.219,315.922],[295.281,315.797],[295.438,315.734],[295.812,315.672],[295.797,315.562],[295.953,315.5],[295.828,314.719],[295.781,314.641],[295.641,314.625],[295.75,314.484],[295.219,314.453],[295.156,314.516],[294.438,314.578],[294.359,314.656],[294.359,315.875],[294.688,315.891],[294.719,315.828],[295.0,315.828],[295.109,315.906]],[[294.438,314.703],[294.656,314.609],[294.797,314.625],[294.438,314.703]],[[295.281,314.547],[295.422,314.5],[295.281,314.547]]],"L1539":[[[284.344,324.344],[284.516,324.359],[284.562,324.219],[284.812,322.656],[284.688,322.312],[284.516,322.266],[284.328,321.953],[284.109,322.078],[283.203,321.922],[283.141,321.859],[282.922,321.859],[282.672,321.953],[282.469,323.125],[282.25,323.406],[282.531,323.875],[282.609,323.922],[282.672,323.859],[282.734,323.984],[282.891,323.922],[282.922,323.984],[283.891,324.141],[283.953,324.203],[284.078,324.203],[284.141,324.297],[284.344,324.344]]],"L461":[[[282.453,333.766],[282.703,333.234],[282.672,333.141],[282.734,332.922],[282.672,332.734],[282.859,332.828],[283.203,331.766],[283.328,331.703],[283.328,331.484],[283.453,331.359],[283.484,331.141],[283.391,330.922],[283.234,330.797],[283.328,330.766],[283.078,330.641],[283.344,330.656],[283.125,330.594],[283.094,330.531],[282.875,330.531],[282.797,330.453],[282.859,330.391],[282.781,330.312],[282.625,330.25],[282.25,330.25],[282.156,330.125],[282.062,330.125],[282.031,330.188],[281.688,330.188],[281.484,330.422],[281.547,330.484],[281.453,330.672],[281.484,330.797],[281.297,331.109],[280.984,331.984],[281.016,332.047],[280.953,332.078],[280.953,332.203],[281.016,332.234],[280.906,332.25],[280.859,332.328],[280.641,333.078],[282.094,333.625],[282.219,333.719],[282.375,333.688],[282.453,333.766]],[[282.781,330.562],[282.297,330.359],[282.594,330.344],[282.781,330.562]],[[281.656,330.438],[281.719,330.25],[281.656,330.438]]],"L228":[[[288.344,332.453],[288.672,332.344],[291.547,330.844],[291.5,330.703],[291.719,330.547],[291.75,330.391],[291.406,329.703],[291.203,329.688],[291.047,329.781],[290.984,329.688],[290.891,329.688],[287.797,331.25],[287.812,331.422],[287.609,331.531],[287.531,331.703],[287.953,332.438],[288.109,332.438],[288.297,332.344],[288.344,332.453]]],"L229":[[[286.391,337.859],[286.516,337.859],[286.594,337.625],[286.781,337.75],[287.047,337.609],[287.109,337.484],[287.078,337.391],[287.234,337.203],[287.172,337.078],[287.328,336.891],[287.297,336.766],[287.391,336.672],[287.391,336.484],[287.516,336.391],[287.516,336.203],[287.672,335.984],[287.641,335.891],[287.734,335.703],[287.672,335.422],[287.562,335.344],[287.344,335.406],[286.906,335.25],[286.75,335.156],[286.656,335.0],[286.438,335.0],[286.266,335.172],[286.266,335.391],[286.141,335.484],[286.109,335.609],[286.172,335.703],[286.016,336.141],[285.859,336.547],[285.703,336.734],[285.734,336.828],[285.641,336.891],[285.578,337.047],[285.672,337.359],[285.922,337.391],[285.828,337.641],[286.391,337.859]]],"L458":[[[295.828,333.969],[296.0,333.984],[296.453,333.5],[296.484,333.375],[296.391,333.281],[296.453,333.219],[296.391,333.156],[296.828,332.75],[297.047,332.406],[297.234,331.812],[297.328,331.125],[297.391,331.094],[297.422,330.906],[297.578,330.781],[297.125,330.203],[297.031,330.203],[296.156,330.734],[296.0,330.766],[295.188,330.453],[295.266,330.156],[294.844,329.984],[294.766,330.0],[294.656,330.328],[294.281,330.266],[294.328,330.094],[294.281,330.016],[294.031,330.016],[293.969,330.172],[293.688,330.172],[293.297,331.219],[293.641,331.406],[293.609,331.531],[293.656,331.609],[293.828,331.562],[293.797,331.688],[293.672,331.719],[293.766,331.781],[293.672,331.844],[293.734,331.938],[293.562,331.953],[293.547,332.031],[294.0,332.141],[294.125,332.203],[294.125,332.266],[294.531,332.328],[294.609,332.438],[294.359,332.719],[295.828,333.969]],[[293.781,331.516],[293.781,331.453],[293.859,331.469],[293.781,331.516]],[[297.281,331.047],[297.344,330.922],[297.359,331.031],[297.281,331.047]],[[294.156,330.266],[294.016,330.188],[294.062,330.078],[294.266,330.125],[294.234,330.25],[294.156,330.266]]],"L221":[[[285.455,320.263],[285.627,320.279],[285.658,320.185],[285.955,320.232],[286.267,318.294],[285.252,318.123],[285.189,318.06],[285.033,318.06],[285.002,318.123],[284.908,317.998],[284.595,317.998],[284.486,318.388],[284.517,318.482],[284.408,318.498],[284.33,318.669],[284.205,319.482],[284.627,320.091],[285.455,320.263]]],"L223":[[[292.859,325.25],[293.469,325.266],[293.609,324.688],[293.719,324.672],[293.781,324.734],[293.953,324.688],[294.109,323.5],[294.109,323.375],[294.047,323.312],[294.047,323.188],[294.109,323.125],[294.047,323.062],[294.078,322.969],[294.031,322.922],[293.594,322.922],[293.469,322.797],[292.719,322.734],[292.094,322.609],[292.062,322.547],[291.469,322.609],[291.266,322.938],[291.172,323.594],[291.016,323.875],[291.078,323.969],[291.016,324.094],[291.078,324.25],[290.953,324.375],[291.016,324.469],[290.953,324.781],[291.312,324.953],[292.094,325.141],[292.156,325.203],[292.812,325.203],[292.859,325.25]]],"L209":[[[286.419,307.106],[287.716,307.122],[287.731,306.981],[287.919,306.919],[287.919,305.294],[287.778,305.278],[287.716,305.122],[286.434,305.122],[286.419,305.262],[286.262,305.294],[286.231,306.7],[286.262,306.919],[286.419,306.981],[286.419,307.106]]],"L222":[[[294.906,321.906],[295.109,321.922],[295.25,321.75],[295.469,320.594],[295.469,320.531],[295.281,320.375],[295.344,320.344],[295.312,320.188],[295.406,320.094],[295.344,319.938],[295.438,319.719],[294.828,319.641],[294.766,319.578],[294.703,319.641],[294.672,319.453],[293.516,319.203],[293.5,319.312],[293.375,319.344],[293.5,319.406],[293.375,319.438],[293.312,319.656],[293.312,319.781],[293.406,319.812],[293.375,320.062],[293.25,320.156],[293.125,320.688],[292.984,320.641],[292.938,320.75],[292.938,320.812],[293.062,320.875],[293.0,321.281],[293.0,321.406],[293.125,321.438],[293.062,321.594],[294.203,321.734],[294.906,321.906]],[[295.234,321.328],[295.297,320.859],[295.312,321.125],[295.234,321.328]],[[295.234,320.578],[295.234,320.516],[295.312,320.531],[295.234,320.578]],[[295.109,320.297],[295.156,320.156],[294.969,320.125],[295.031,320.0],[294.875,319.969],[294.906,319.844],[294.797,319.828],[294.797,319.734],[295.312,319.812],[295.25,320.219],[295.203,320.297],[295.109,320.297]],[[294.547,319.609],[294.547,319.547],[294.625,319.562],[294.547,319.609]]],"L462":[[[297.391,325.391],[297.812,325.219],[297.906,325.344],[298.125,325.406],[299.375,324.812],[299.359,324.703],[299.469,324.625],[299.906,324.469],[299.797,323.641],[299.062,323.969],[299.0,323.875],[298.875,323.906],[297.656,324.5],[297.641,324.609],[297.484,324.797],[297.391,325.391]],[[300.672,324.328],[300.781,324.344],[301.844,323.844],[302.031,323.75],[302.125,323.562],[302.547,323.391],[302.484,322.641],[302.406,322.562],[301.75,322.906],[301.562,322.844],[300.422,323.359],[300.672,322.297],[300.719,322.219],[300.844,322.281],[301.109,321.922],[301.047,321.797],[301.172,321.484],[301.156,320.875],[300.703,320.984],[300.797,321.141],[300.766,321.516],[300.359,322.172],[300.172,322.203],[300.078,322.547],[300.203,322.734],[299.984,323.797],[300.031,323.844],[300.312,323.844],[300.547,324.297],[300.656,324.281],[300.672,324.328]]],"L226":[[[288.953,325.297],[289.531,325.312],[289.859,325.016],[289.953,324.828],[290.016,324.422],[290.328,324.422],[290.391,324.016],[290.078,323.953],[290.172,323.453],[290.109,323.266],[289.984,323.203],[290.0,323.0],[289.625,322.938],[289.578,323.141],[289.375,323.219],[288.375,323.062],[288.344,323.0],[288.172,323.016],[287.984,324.141],[287.797,324.422],[287.734,324.922],[288.094,325.125],[288.953,325.297]]],"L131":[[[311.453,340.812],[311.562,340.828],[313.25,339.797],[313.641,339.469],[313.984,339.0],[314.328,338.281],[314.453,337.688],[314.391,336.812],[314.266,336.438],[313.312,335.609],[309.531,333.672],[309.062,333.484],[308.375,333.484],[307.953,333.812],[307.859,334.0],[307.859,334.281],[308.734,337.125],[311.453,340.812]]],"L383":[[[306.578,335.844],[306.734,335.844],[306.859,335.156],[307.141,334.938],[307.297,334.656],[307.391,333.375],[307.281,333.141],[307.125,333.203],[306.953,333.062],[306.906,332.922],[306.5,332.922],[306.516,332.656],[306.312,332.391],[305.594,332.078],[305.562,332.203],[305.219,332.203],[305.094,332.266],[304.953,332.469],[304.859,332.906],[304.672,332.969],[304.609,333.281],[304.344,333.328],[304.266,333.406],[304.141,333.75],[303.891,334.969],[304.203,335.062],[304.219,335.328],[306.406,335.766],[306.578,335.844]],[[305.062,333.703],[305.062,333.641],[305.141,333.656],[305.062,333.703]],[[304.469,333.453],[304.578,333.438],[304.469,333.453]],[[306.062,333.016],[306.125,332.828],[306.359,332.906],[306.344,332.953],[306.25,332.891],[306.141,332.969],[306.156,333.016],[306.062,333.016]]],"L526":[[[292.453,336.766],[292.531,336.781],[292.531,336.688],[291.469,336.312],[291.359,336.234],[291.422,336.078],[291.172,335.922],[291.25,335.656],[291.531,335.781],[291.641,335.734],[291.297,335.547],[291.578,334.766],[291.344,334.688],[291.219,334.562],[291.031,334.594],[289.938,334.156],[289.578,335.047],[289.641,335.359],[289.844,335.438],[289.969,335.625],[290.688,335.875],[290.672,336.016],[290.844,336.188],[292.453,336.766]],[[290.875,336.125],[290.891,336.078],[290.734,335.953],[290.812,335.844],[291.016,335.984],[290.984,336.078],[290.875,336.125]]],"L225":[[[290.484,321.234],[291.0,321.188],[291.109,320.984],[291.109,320.766],[291.234,320.641],[291.359,320.109],[291.359,319.859],[291.266,319.828],[291.281,319.594],[291.094,319.594],[291.062,319.531],[290.906,319.531],[290.906,319.469],[289.344,319.219],[289.344,319.156],[288.688,319.156],[288.391,319.422],[288.484,319.516],[288.328,319.547],[288.203,320.234],[288.219,320.312],[288.328,320.328],[288.203,320.391],[288.406,320.75],[288.562,320.75],[288.594,320.875],[290.484,321.234]]],"L210":[[[275.184,317.419],[276.356,317.434],[276.419,317.309],[276.95,317.278],[276.997,317.231],[276.997,316.419],[276.497,314.888],[276.356,314.622],[275.638,314.622],[275.606,314.466],[274.356,314.466],[274.122,314.7],[273.966,314.981],[273.966,315.419],[274.122,315.731],[274.309,315.825],[274.341,315.888],[274.278,315.981],[274.528,316.325],[274.591,316.45],[274.559,316.544],[274.841,316.95],[274.809,317.075],[274.934,317.325],[275.184,317.419]],[[274.731,315.622],[274.559,315.388],[274.45,315.028],[274.716,315.044],[274.841,315.544],[274.731,315.622]]],"L1735":[[[111.425,307.072],[111.8,306.947],[111.831,306.634],[111.472,306.462],[111.206,306.791],[111.425,307.072]]],"L509":[[[327.028,364.196],[327.293,364.212],[327.418,364.118],[327.668,364.118],[327.793,363.993],[328.075,363.993],[328.2,363.899],[328.45,363.899],[328.465,364.04],[328.606,364.087],[328.871,363.977],[328.809,363.821],[328.95,363.681],[329.231,363.681],[329.356,363.587],[329.981,363.493],[330.153,363.352],[330.09,363.102],[330.153,363.04],[330.059,362.696],[329.934,362.571],[329.871,362.29],[329.731,362.243],[329.668,362.306],[326.762,363.056],[326.84,363.477],[326.746,363.54],[326.84,363.884],[326.965,363.977],[327.028,364.196]]],"L241":[[[279.109,350.453],[279.203,350.328],[279.484,349.422],[279.547,349.391],[279.547,349.547],[279.859,348.766],[279.891,348.547],[279.812,348.625],[279.797,348.484],[279.891,348.234],[278.312,347.656],[278.188,347.906],[278.0,347.906],[277.953,347.984],[277.797,348.422],[277.984,348.547],[277.922,348.578],[277.953,348.703],[277.484,349.953],[277.562,350.031],[279.0,350.344],[279.109,350.453]]],"L127":[[[299.097,370.196],[300.269,370.212],[300.285,369.79],[299.113,369.774],[299.097,370.196]],[[301.191,370.134],[301.816,370.134],[301.191,370.134]],[[301.879,370.134],[302.504,370.134],[301.879,370.134]],[[301.097,370.071],[301.16,370.071],[301.129,368.884],[301.207,368.806],[302.488,368.806],[302.566,368.884],[302.535,370.071],[302.582,370.087],[302.629,370.04],[302.629,368.852],[302.488,368.743],[301.207,368.743],[301.066,368.884],[301.097,370.071]],[[297.785,369.915],[297.894,369.931],[298.004,369.821],[297.769,369.868],[297.785,369.915]],[[298.004,369.79],[298.191,369.665],[298.004,369.79]],[[298.222,369.602],[298.347,369.54],[298.222,369.602]],[[298.441,369.415],[298.535,369.384],[298.441,369.415]],[[297.285,369.352],[297.347,369.352],[297.113,369.087],[297.285,369.352]],[[298.785,369.134],[298.8,368.993],[298.785,369.134]],[[297.004,369.009],[296.988,368.931],[297.004,369.009]],[[298.722,368.946],[298.707,368.868],[298.722,368.946]],[[296.91,368.884],[297.019,368.681],[296.91,368.759],[296.91,368.884]],[[298.566,368.759],[298.55,368.681],[298.566,368.759]],[[297.066,368.634],[297.222,368.54],[297.066,368.634]],[[298.441,368.602],[298.472,368.571],[298.394,368.493],[298.441,368.602]],[[298.785,368.602],[299.254,368.602],[299.207,367.524],[298.785,367.54],[298.785,368.602]],[[297.285,368.446],[297.379,368.415],[297.285,368.446]],[[298.316,368.446],[298.347,368.415],[298.207,368.274],[298.316,368.446]],[[298.16,368.259],[298.191,368.227],[297.988,367.993],[297.816,368.009],[297.957,368.024],[298.16,368.259]],[[296.879,367.946],[297.035,367.946],[296.832,367.837],[296.879,367.946]],[[296.785,367.821],[296.816,367.79],[296.707,367.681],[296.785,367.821]],[[296.566,367.571],[296.55,367.493],[296.566,367.571]],[[297.91,367.196],[297.925,367.024],[297.91,367.196]],[[296.035,366.915],[296.05,366.774],[296.035,366.915]],[[300.691,366.821],[300.988,366.837],[301.207,366.712],[301.316,366.602],[301.129,366.415],[301.644,365.962],[301.863,366.181],[302.066,365.977],[301.879,365.727],[302.207,365.399],[302.394,365.618],[302.597,365.415],[302.691,365.196],[302.66,365.04],[302.41,365.009],[302.472,363.79],[302.519,363.556],[302.754,363.571],[302.785,363.29],[302.66,363.04],[302.613,363.056],[302.519,362.931],[302.332,363.118],[301.722,362.477],[301.347,362.04],[301.566,361.852],[301.269,361.587],[300.957,361.587],[300.925,361.837],[300.238,361.837],[300.175,361.774],[299.488,361.774],[299.488,361.493],[299.144,361.493],[298.879,361.727],[299.066,361.915],[298.925,362.056],[298.082,362.806],[297.957,362.868],[297.8,362.681],[297.504,363.009],[297.504,363.29],[297.769,363.306],[297.785,363.54],[297.691,364.727],[297.441,364.759],[297.441,365.134],[297.644,365.368],[297.863,365.212],[298.472,365.852],[298.816,366.259],[298.629,366.446],[298.722,366.54],[298.691,366.571],[298.894,366.712],[299.207,366.743],[299.238,366.462],[299.675,366.462],[300.175,366.493],[300.238,366.556],[300.675,366.556],[300.691,366.821]],[[297.66,366.759],[297.691,366.727],[297.613,366.649],[297.66,366.759]],[[297.472,366.54],[297.504,366.509],[297.394,366.399],[297.472,366.54]],[[299.05,366.399],[299.019,366.306],[299.097,366.352],[299.05,366.399]],[[297.316,366.352],[297.347,366.321],[297.082,366.024],[296.941,366.04],[297.082,366.087],[297.316,366.352]],[[295.941,364.821],[296.691,364.821],[296.691,363.977],[296.879,363.946],[296.91,363.571],[296.519,363.524],[295.957,362.868],[295.832,362.962],[295.519,362.618],[294.972,363.102],[295.941,364.227],[295.941,364.821]],[[302.394,363.399],[302.363,363.306],[302.394,363.399]],[[294.504,362.571],[295.191,362.009],[294.894,361.681],[294.222,362.259],[294.504,362.571]],[[295.191,361.977],[295.441,361.759],[295.144,361.431],[294.91,361.665],[295.191,361.977]],[[299.238,361.899],[299.316,361.852],[299.238,361.899]]],"L232":[[[285.766,342.156],[285.828,342.094],[285.859,341.875],[285.984,341.875],[285.828,341.75],[286.031,341.734],[286.078,341.656],[286.031,341.578],[285.922,341.625],[286.109,341.406],[286.109,341.188],[286.328,340.438],[286.375,340.391],[286.406,340.484],[286.484,340.312],[286.422,340.219],[286.453,340.094],[286.609,340.031],[286.516,339.906],[286.797,339.094],[284.844,338.453],[284.359,339.844],[284.172,339.906],[284.328,340.031],[284.234,340.312],[284.016,340.344],[284.172,340.438],[284.109,340.656],[283.891,340.719],[284.016,340.844],[283.953,341.031],[284.016,341.125],[283.953,341.156],[283.828,341.469],[283.906,341.547],[284.344,341.547],[284.344,341.672],[285.219,341.984],[285.375,341.891],[285.766,342.156]]],"L236":[[[285.375,349.781],[286.047,349.797],[286.609,349.578],[287.125,349.125],[287.375,348.625],[287.406,348.25],[287.406,347.906],[287.125,347.25],[286.609,346.766],[285.516,346.359],[285.109,346.078],[284.891,346.078],[284.828,345.953],[284.484,345.891],[284.391,345.766],[283.953,345.703],[283.391,345.453],[283.203,345.422],[283.203,345.484],[283.125,345.438],[283.172,345.391],[282.672,345.203],[282.609,345.203],[282.578,345.297],[282.422,345.234],[281.844,346.375],[281.344,348.188],[281.375,348.344],[281.609,348.422],[281.672,348.297],[281.875,348.5],[281.859,348.547],[282.078,348.547],[282.234,348.672],[282.391,348.266],[282.609,348.328],[282.969,348.5],[282.891,348.797],[283.609,349.078],[283.703,349.203],[283.953,349.328],[284.297,349.328],[285.375,349.781]],[[283.578,348.609],[283.438,348.5],[283.656,347.938],[283.766,347.922],[283.781,348.125],[283.578,348.609]],[[282.109,348.516],[281.969,348.438],[282.078,348.328],[282.188,348.375],[282.109,348.516]],[[281.922,348.422],[281.844,348.344],[281.891,348.297],[281.969,348.312],[281.953,348.359],[281.875,348.344],[281.922,348.422]],[[281.547,348.078],[281.578,347.984],[281.547,348.078]],[[281.484,348.016],[281.609,347.547],[281.656,347.625],[281.484,348.016]],[[282.672,348.016],[282.562,347.938],[282.609,347.641],[282.828,347.672],[282.906,347.75],[282.781,348.0],[282.672,348.016]],[[283.141,347.672],[283.0,347.625],[283.094,347.281],[283.234,347.234],[283.391,347.297],[283.25,347.656],[283.141,347.672]],[[281.703,347.641],[281.781,347.438],[281.859,347.391],[281.844,347.5],[281.703,347.641]],[[281.672,347.359],[281.656,347.281],[281.703,347.266],[281.672,347.359]],[[281.797,347.172],[281.828,346.953],[281.797,347.172]],[[282.141,346.047],[282.234,345.859],[282.141,346.047]],[[283.172,345.641],[283.0,345.562],[283.062,345.531],[283.047,345.453],[283.219,345.562],[283.172,345.641]],[[282.422,345.391],[282.484,345.297],[282.422,345.391]]],"L240":[[[276.522,349.266],[276.741,349.266],[276.866,348.953],[277.022,348.828],[277.116,348.484],[277.366,348.266],[277.397,347.828],[277.553,347.391],[277.834,347.172],[277.991,346.766],[277.834,346.609],[277.991,346.391],[278.116,345.797],[278.241,345.516],[278.131,345.375],[277.506,345.281],[276.881,344.938],[276.772,344.984],[276.647,345.328],[276.506,345.344],[276.459,345.422],[276.303,345.859],[276.303,346.266],[275.959,347.234],[275.772,347.484],[275.678,347.984],[275.522,348.359],[275.522,348.516],[275.772,348.609],[275.709,348.891],[275.85,349.031],[276.069,349.219],[276.522,349.266]],[[276.475,349.094],[276.006,348.906],[276.022,348.672],[276.538,348.75],[276.616,348.859],[276.553,349.047],[276.475,349.094]]],"L242":[[[276.618,354.96],[277.415,354.975],[277.915,354.85],[278.025,354.772],[278.009,354.506],[277.759,354.631],[277.228,354.725],[276.228,354.663],[276.197,354.6],[275.978,354.6],[275.915,354.538],[275.728,354.538],[275.665,354.475],[275.478,354.475],[275.415,354.413],[275.228,354.413],[275.165,354.35],[274.697,354.288],[274.665,354.225],[274.447,354.225],[274.384,354.163],[274.197,354.163],[274.134,354.1],[273.228,353.913],[273.103,353.819],[272.603,353.663],[271.478,352.944],[271.072,352.819],[270.759,352.631],[270.384,352.506],[270.29,352.413],[269.947,352.319],[269.04,351.881],[268.712,351.428],[268.681,351.022],[268.993,350.084],[268.993,349.491],[269.462,347.96],[269.415,347.881],[269.306,347.897],[268.4,351.053],[268.462,351.71],[268.65,352.053],[268.884,352.288],[269.415,352.6],[269.822,352.725],[270.134,352.913],[270.54,353.038],[270.853,353.225],[271.259,353.35],[271.572,353.538],[271.915,353.631],[272.29,353.85],[272.822,354.006],[272.947,354.1],[273.072,354.1],[273.415,354.256],[273.603,354.256],[273.665,354.319],[273.853,354.319],[273.915,354.381],[274.134,354.381],[274.322,354.475],[274.634,354.475],[274.697,354.538],[274.884,354.538],[274.947,354.6],[275.134,354.6],[275.447,354.725],[275.665,354.725],[275.728,354.788],[275.915,354.788],[276.353,354.944],[276.618,354.96]],[[272.103,353.6],[271.947,353.475],[271.603,353.381],[269.228,352.319],[269.009,352.194],[268.65,351.772],[269.072,352.1],[269.447,352.288],[271.478,353.163],[272.165,353.569],[272.103,353.6]],[[272.618,352.428],[272.665,352.444],[272.759,352.288],[272.868,352.334],[273.118,351.834],[272.993,351.741],[273.087,351.553],[273.134,351.506],[273.243,351.553],[273.337,351.303],[273.462,351.272],[273.65,350.897],[273.493,350.772],[273.837,349.96],[272.072,349.131],[270.931,351.616],[272.618,352.428]]],"L442":[[[267.995,374.917],[268.823,374.933],[269.76,374.527],[270.042,374.495],[270.729,374.183],[270.839,374.042],[271.214,372.761],[270.964,372.574],[271.01,372.37],[270.479,372.214],[269.932,371.605],[268.995,369.605],[268.557,368.324],[268.417,368.152],[268.198,368.152],[268.073,368.245],[267.417,368.464],[267.26,368.589],[266.932,369.136],[266.901,369.636],[266.87,371.824],[267.339,372.199],[267.432,372.355],[267.464,372.667],[267.339,372.949],[267.136,373.152],[266.948,373.214],[266.839,373.355],[266.807,373.886],[266.995,374.324],[267.229,374.558],[267.51,374.745],[267.995,374.917]]],"L264":[[[230.344,379.112],[230.562,378.988],[230.469,378.831],[230.5,378.769],[230.438,378.738],[230.469,378.425],[230.422,378.378],[230.281,378.394],[230.281,378.644],[230.094,378.862],[230.156,379.05],[230.344,379.112]]],"L609":[[[192.677,391.146],[192.88,391.131],[193.177,390.865],[193.177,390.615],[193.052,390.427],[193.474,390.224],[193.677,390.021],[193.802,389.74],[193.802,389.459],[193.677,389.052],[193.411,388.787],[193.099,388.599],[192.568,388.599],[192.255,388.756],[192.052,388.959],[191.833,389.459],[191.833,389.771],[191.927,390.115],[192.146,390.521],[192.552,390.896],[192.552,390.99],[192.677,391.146]],[[192.505,390.724],[192.146,390.334],[192.021,390.084],[191.958,389.771],[191.99,389.302],[192.115,389.052],[192.536,388.724],[192.911,388.693],[193.161,388.756],[193.552,389.052],[193.677,389.302],[193.677,389.709],[193.552,390.021],[193.161,390.287],[192.724,390.256],[192.536,390.131],[192.458,390.24],[192.677,390.365],[192.505,390.724]],[[190.615,389.365],[190.818,389.256],[190.802,389.209],[190.99,389.052],[190.865,388.896],[190.927,388.865],[190.865,388.771],[190.583,388.49],[190.615,388.177],[190.255,388.099],[190.177,388.302],[190.146,388.74],[190.521,389.271],[190.646,389.334],[190.615,389.365]],[[190.255,388.287],[190.255,388.162],[190.255,388.287]]],"L430":[[[105.428,381.485],[105.538,381.5],[105.616,381.422],[105.616,381.329],[105.522,381.235],[105.522,380.829],[105.6,380.75],[105.756,380.782],[105.834,380.704],[105.803,380.579],[105.678,380.516],[105.631,380.376],[105.506,380.376],[105.428,380.454],[105.428,380.579],[105.334,380.672],[105.366,380.797],[105.272,380.86],[105.272,380.985],[105.334,381.047],[105.303,381.204],[105.366,381.266],[105.334,381.422],[105.428,381.485]]],"L262":[[[216.681,402.603],[216.947,402.619],[217.15,402.384],[217.119,402.134],[216.916,401.962],[216.697,401.962],[216.494,402.166],[216.494,402.416],[216.681,402.603]]],"L330":[[[227.625,494.665],[227.797,494.68],[227.859,494.587],[228.078,494.587],[228.141,494.462],[228.313,494.446],[228.281,494.259],[228.406,494.196],[228.406,494.102],[228.375,493.946],[228.25,493.915],[228.203,493.68],[227.531,493.759],[227.469,494.071],[227.563,494.102],[227.531,494.29],[227.594,494.352],[227.625,494.665]],[[227.344,494.634],[227.406,494.571],[227.375,494.352],[227.109,494.337],[227.125,494.602],[227.344,494.634]],[[226.906,493.977],[227.141,493.993],[227.156,493.884],[226.953,493.868],[226.906,493.977]]],"L4000":[[[57.2,518.872],[57.497,518.856],[57.7,518.622],[57.403,518.013],[56.887,518.247],[57.2,518.872]]],"L345":[[[235.391,330.381],[235.656,330.397],[235.828,330.256],[235.828,330.006],[235.656,329.834],[235.406,329.834],[235.266,329.975],[235.266,330.256],[235.391,330.381]]],"L1067":[[[60.684,321.797],[60.903,321.641],[60.731,321.406],[60.528,321.609],[60.684,321.797]]],"L914":[[[218.634,391.75],[218.806,391.766],[218.916,391.656],[218.916,391.531],[218.806,391.391],[218.65,391.391],[218.541,391.5],[218.541,391.656],[218.634,391.75]]],"L915":[[[223.659,392.509],[223.8,392.525],[223.941,392.353],[223.909,392.228],[223.769,392.119],[223.612,392.181],[223.534,392.291],[223.566,392.447],[223.659,392.509]]],"L916":[[[227.909,395.103],[228.05,395.119],[228.191,394.947],[228.191,394.853],[228.019,394.712],[227.862,394.775],[227.784,394.884],[227.816,395.041],[227.909,395.103]],[[228.347,394.853],[228.441,394.791],[228.362,394.744],[228.316,394.791],[228.347,394.853]]],"L917":[[[226.569,397.334],[226.678,397.35],[226.819,397.209],[226.819,397.084],[226.647,396.944],[226.444,397.084],[226.444,397.209],[226.569,397.334]]],"L918":[[[218.725,398.047],[218.897,398.062],[219.006,397.953],[219.006,397.828],[218.897,397.688],[218.741,397.688],[218.631,397.797],[218.631,397.953],[218.725,398.047]]],"L919":[[[215.603,394.691],[215.744,394.706],[215.884,394.534],[215.853,394.409],[215.744,394.331],[215.556,394.362],[215.478,394.472],[215.509,394.628],[215.603,394.691]]],"L3814":[[[166.478,112.503],[166.666,112.316],[166.525,112.144],[166.322,112.347],[166.478,112.503]]],"L569":[[[301.841,322.666],[302.278,322.666],[302.466,321.634],[302.419,321.556],[302.122,321.447],[301.794,320.619],[301.481,320.65],[301.325,320.556],[300.841,321.072],[300.591,321.478],[300.747,321.666],[300.716,321.822],[300.856,321.962],[301.7,322.088],[301.684,322.634],[301.841,322.666]]],"L1778":[[[175.425,236.088],[175.534,236.103],[175.894,235.931],[175.784,235.634],[175.409,235.759],[175.331,235.838],[175.425,236.088]]],"L3330":[[[176.962,170.831],[177.072,170.847],[177.15,170.706],[176.978,170.659],[176.931,170.706],[176.962,170.831]]],"L224":[[[297.791,322.594],[297.978,322.594],[298.228,321.062],[298.416,321.0],[298.416,320.688],[298.369,320.641],[297.9,320.609],[297.681,320.484],[296.462,320.297],[296.353,320.531],[296.166,321.594],[296.197,321.781],[296.072,322.094],[296.072,322.312],[296.338,322.297],[296.712,322.422],[297.791,322.594]]]};
const spans=[["highway",[[237.5,62.72],[237.84,62.94],[238.21,63.18],[238.73,63.49],[239.11,63.67],[239.23,63.7],[239.33,63.88],[239.45,64.05],[239.62,64.12],[239.89,64.12],[240.13,64.05],[240.48,64.07]]],["highway",[[239.25,63.68],[239.51,63.58],[239.8,63.63],[239.99,63.78],[240.08,63.96],[240.08,63.96]]],["highway",[[244.57,64.86],[244.66,65.03],[244.93,65.18],[245.39,65.23],[245.73,65.13],[245.83,65.11]]],["highway",[[246.37,65.16],[246.7,65.09],[247.1,65.06],[247.33,65.08]]],["highway",[[246.59,65.14],[246.65,65.38],[246.75,65.48],[246.98,65.58],[247.18,65.62]]],["street",[[259.44,69.98],[259.84,70.22],[260.14,70.51],[260.48,70.83],[260.48,70.83]]],["highway",[[187.52,82.82],[187.05,82.93],[186.63,83.01],[186.25,83.05],[185.71,83.14],[185.36,83.23],[185.04,83.25],[184.73,83.34],[184.37,83.5],[183.82,83.55],[183.53,83.6],[183.34,83.7],[183.19,83.77],[182.94,83.62],[182.45,83.59],[182.01,83.59],[181.57,83.59],[181.57,83.59]]],["highway",[[177.96,83.56],[177.53,83.55],[176.98,83.51],[176.77,83.46],[176.31,83.42],[175.9,83.4],[175.47,83.38],[175.07,83.3],[175.0,83.16],[175.0,83.16]]],["street",[[207.98,81.3],[207.62,81.52],[207.28,81.73],[206.93,81.93],[206.57,82.1],[206.1,82.24],[206.1,82.24]]],["street",[[210.07,82.98],[210.61,83.27],[211.15,83.51],[211.55,83.7],[211.88,84.05],[212.05,84.51],[212.16,84.93],[212.25,85.44],[212.23,85.76],[212.16,85.92],[212.13,86.1],[212.29,86.35],[212.55,86.63],[212.59,86.82],[212.59,86.82]]],["street",[[267.57,68.67],[267.18,68.58],[266.81,68.49],[266.44,68.39],[266.06,68.28],[265.66,68.18],[265.51,68.15]]],["street",[[265.22,68.08],[264.75,68.0],[264.3,67.93],[264.16,67.89],[263.84,67.88],[263.44,67.92],[263.01,68.07],[262.59,68.27],[262.23,68.45],[261.77,68.71],[261.39,68.96],[261.08,69.23],[260.74,69.57],[260.42,69.95],[260.15,70.3],[259.94,70.69],[259.88,71.09]]],["highway",[[168.43,82.74],[168.0,82.8],[167.51,83.0],[167.17,83.19],[166.73,83.45],[166.39,83.67],[165.96,83.96],[165.64,84.19]]],["street",[[220.91,83.84],[220.84,84.14],[220.85,84.27],[220.85,84.34],[220.8,84.49],[220.74,84.94],[220.63,85.33]]],["street",[[187.59,86.29],[187.09,86.45],[186.65,86.59],[186.19,86.68],[185.75,86.72],[185.42,86.73]]],["street",[[186.97,82.17],[186.57,82.23],[186.19,82.27],[185.79,82.31],[185.37,82.38],[185.25,82.4]]],["street",[[184.55,82.63],[184.1,82.85],[183.8,82.94],[183.3,82.98],[182.84,82.99],[182.45,83.0],[182.17,83.0]]],["street",[[177.48,83.0],[177.06,83.0],[176.67,83.0],[176.23,82.98],[176.23,82.98]]],["highway",[[174.99,83.05],[174.62,83.12],[174.15,83.13],[173.69,83.12],[173.69,83.12]]],["highway",[[171.13,83.07],[170.96,83.1],[170.63,83.15],[170.13,83.22],[169.82,83.36],[169.41,83.47],[168.96,83.58],[168.57,83.67],[168.14,83.8],[167.68,83.98],[167.31,84.2],[167.1,84.34],[166.69,84.5],[166.16,84.85],[165.71,85.23],[165.71,85.23]]],["street",[[170.0,83.31],[170.04,83.46],[170.21,83.59],[170.77,83.66],[171.15,83.71],[171.34,83.76],[171.49,83.77]]],["street",[[169.13,83.55],[168.93,84.04],[168.8,84.21],[168.61,84.32],[168.28,84.45],[167.81,84.58],[167.38,84.87],[167.03,85.16],[167.03,85.16]]],["street",[[183.17,83.83],[182.85,84.05],[182.61,84.09],[182.16,84.26],[182.16,84.26]]],["street",[[176.85,84.82],[176.36,84.74],[176.04,84.64],[175.53,84.53],[175.15,84.45],[175.15,84.45]]],["street",[[212.14,85.94],[211.75,85.86],[211.41,85.62],[211.01,85.37],[210.88,85.3]]],["street",[[210.01,84.92],[209.55,84.71],[208.91,84.47],[208.34,84.49],[207.78,84.72],[207.34,85.04],[207.04,85.39],[206.85,85.84],[206.77,86.41],[206.76,86.78]]],["street",[[217.86,91.71],[218.17,92.02],[218.47,92.32],[218.78,92.61],[219.08,92.9],[219.39,93.19],[219.69,93.47],[219.99,93.75],[220.29,94.03],[220.59,94.32],[220.88,94.59],[221.17,94.85],[221.46,95.11],[221.46,95.11]]],["main",[[156.58,97.65],[156.36,98.06],[156.08,98.42],[156.08,98.42]]],["highway",[[156.28,98.25],[156.36,98.52],[156.31,98.86],[156.2,99.14],[155.97,99.35],[155.69,99.52],[155.63,99.58]]],["highway",[[155.94,98.47],[155.68,98.65],[155.58,98.79],[155.52,98.97],[155.53,99.34],[155.54,99.51]]],["highway",[[150.79,110.38],[150.67,110.83],[150.58,111.31],[150.3,111.74],[149.91,112.11],[149.71,112.37],[149.69,112.49]]],["street",[[150.1,109.66],[149.75,109.99],[149.57,110.33],[149.33,110.73],[149.19,110.98],[149.05,111.26],[148.84,111.61],[148.84,111.61]]],["highway",[[150.27,109.79],[150.26,110.12],[150.23,110.61],[150.1,110.79],[150.02,110.93],[149.98,111.23],[149.99,111.63],[150.16,111.83],[150.31,112.06],[150.36,112.26]]],["street",[[226.98,125.77],[227.07,126.09],[227.11,126.56],[227.01,127.13],[226.82,127.58],[226.63,127.87],[226.6,128.0]]],["highway",[[305.29,125.23],[305.16,125.57],[304.84,125.93],[304.67,126.2],[304.6,126.52],[304.54,126.91],[304.49,127.04]]],["street",[[298.24,125.52],[298.51,125.96],[298.65,126.62],[298.69,127.22],[298.62,127.69],[298.57,127.81]]],["street",[[298.11,128.31],[297.73,128.52],[297.33,128.48],[296.86,128.32],[296.54,128.28],[296.62,128.57],[296.64,128.73]]],["street",[[245.25,118.24],[245.23,118.64],[245.16,118.78],[244.81,118.86],[244.38,118.94],[244.23,118.97]]],["highway",[[293.09,125.57],[293.32,125.89],[293.55,126.21],[293.78,126.53],[294.02,126.86],[294.19,127.07]]],["highway",[[154.67,129.77],[154.96,130.01],[155.26,130.26],[155.61,130.52],[155.94,130.77],[156.28,131.02],[156.59,131.26],[156.98,131.58],[157.12,131.75]]],["highway",[[294.27,125.74],[294.5,126.08],[294.7,126.4],[294.79,126.6]]],["highway",[[155.57,129.5],[155.88,129.74],[156.22,129.99],[156.56,130.23],[156.88,130.45],[157.24,130.71],[157.65,131.01],[157.89,131.23],[158.12,131.27],[158.41,131.38],[158.8,131.59],[159.32,131.78],[159.63,131.93],[159.84,132.0],[160.14,132.05],[160.51,132.16]]],["highway",[[159.41,132.68],[158.93,132.5],[158.44,132.3],[158.07,132.09],[157.91,131.94]]],["street",[[296.63,125.51],[296.52,125.96],[297.03,126.06],[297.48,126.03],[298.08,126.12],[298.5,126.28],[298.82,126.45],[298.99,126.6],[299.2,126.89],[299.42,127.31],[299.63,127.75],[299.8,128.15],[299.8,128.15]]],["street",[[303.17,141.9],[303.26,142.3],[303.37,142.71],[303.49,143.14],[303.68,143.73],[303.75,144.12],[303.87,144.46],[303.94,144.74],[303.92,144.95],[303.9,145.02]]],["street",[[227.14,126.63],[227.55,126.84],[228.02,127.02],[228.26,127.11],[228.32,127.18]]],["highway",[[294.75,126.73],[295.0,126.71],[295.09,126.82],[295.26,127.37],[295.45,127.77],[295.63,128.06]]],["street",[[226.81,127.63],[227.2,127.63],[227.64,127.58],[227.92,127.51],[228.19,127.49],[228.35,127.4],[228.47,127.33],[228.74,127.31],[229.19,127.31],[229.59,127.34],[229.89,127.38],[230.34,127.41],[230.8,127.43],[231.1,127.48],[231.49,127.49],[231.86,127.5],[232.3,127.5],[232.74,127.5],[233.17,127.5],[233.17,127.5]]],["highway",[[226.66,128.24],[227.13,128.25],[227.29,128.29],[227.84,128.31],[228.24,128.31],[228.65,128.31],[229.07,128.31],[229.47,128.31],[229.96,128.3],[230.28,128.26],[230.8,128.25],[231.2,128.25],[231.72,128.24],[231.94,128.2],[232.5,128.16],[232.93,128.17],[232.93,128.17]]],["highway",[[231.6,128.86],[231.18,128.87],[230.78,128.88],[230.36,128.89],[229.94,128.9],[229.54,128.9],[229.16,128.91],[228.77,128.91],[228.37,128.91],[227.95,128.92],[227.53,128.92],[227.27,128.92]]],["highway",[[301.41,141.64],[301.59,142.07],[301.72,142.43],[301.87,142.79],[302.02,143.15],[302.19,143.51],[302.41,143.92],[302.6,144.42],[302.95,144.88],[303.42,145.14],[303.72,145.15]]],["street",[[155.05,131.42],[155.49,131.63],[155.91,131.81],[156.3,131.97],[156.73,132.06],[156.97,132.0],[156.97,132.0]]],["street",[[231.12,140.69],[230.7,140.97],[230.47,141.07],[230.28,141.22],[230.18,141.3]]],["street",[[224.58,144.07],[223.99,144.19],[223.5,144.22],[223.06,144.34],[222.72,144.4]]],["highway",[[302.23,141.64],[302.41,142.09],[302.57,142.52],[302.73,142.93],[302.9,143.35],[303.06,143.8],[303.07,143.92],[303.17,144.05],[303.27,144.3],[303.31,144.58],[303.27,144.87],[303.11,145.18],[303.08,145.27]]],["street",[[196.16,136.18],[195.96,136.54],[195.77,136.9],[195.59,137.26],[195.42,137.61],[195.3,137.85]]],["highway",[[224.7,144.12],[224.75,144.46],[224.82,144.88],[224.94,145.46],[224.98,145.94],[225.02,146.34],[225.06,146.66],[225.06,147.09],[225.06,147.51],[225.06,147.51]]],["street",[[194.36,134.02],[194.05,134.24],[193.74,134.5],[193.38,134.84],[193.16,135.27],[193.12,135.8],[193.2,136.2],[193.28,136.57],[193.43,137.04],[193.59,137.44],[193.8,137.87]]],["highway",[[111.77,138.3],[111.3,138.31],[110.86,138.36],[110.44,138.44],[109.92,138.48],[109.92,138.48]]],["highway",[[109.06,138.61],[108.55,138.65],[108.06,138.68],[107.91,138.69]]],["highway",[[106.82,138.87],[106.42,138.88],[105.98,138.9],[105.68,138.96],[105.25,139.0],[105.08,139.02]]],["highway",[[104.64,139.07],[104.46,139.11],[103.99,139.13],[103.66,139.15],[103.45,139.2],[102.86,139.24],[102.65,139.29],[102.37,139.31],[101.97,139.32],[101.85,139.36],[101.52,139.38],[101.29,139.4],[101.15,139.43],[100.79,139.44],[100.65,139.48],[100.34,139.5],[99.91,139.51],[99.8,139.55],[99.67,139.56]]],["street",[[223.34,144.27],[223.48,144.56],[223.51,144.88],[223.58,145.13],[223.62,145.41],[223.71,145.85],[223.93,146.31],[224.1,146.69],[224.24,147.06],[224.32,147.31]]],["highway",[[126.17,153.41],[125.85,153.74],[125.59,154.03],[125.33,154.31],[125.25,154.41]]],["street",[[229.45,154.47],[229.41,154.91],[229.35,155.23]]],["street",[[221.97,144.56],[222.23,144.9],[222.67,145.11],[223.14,145.44],[223.48,145.65],[223.48,145.65]]],["highway",[[119.34,152.9],[119.32,153.31],[119.31,153.77],[119.27,154.1],[119.27,154.1]]],["highway",[[148.33,145.36],[147.91,145.44],[147.48,145.52],[147.04,145.59],[146.58,145.65],[146.2,145.7],[145.8,145.73],[145.4,145.77],[145.0,145.81],[144.77,145.86],[144.27,145.88],[143.91,145.9],[143.74,145.95],[143.28,145.98],[142.88,146.0],[142.45,146.01],[142.06,146.01],[141.67,146.02],[141.25,146.03],[140.84,146.04],[140.41,146.04],[139.97,146.05],[139.48,146.07],[139.23,146.09]]],["street",[[270.68,158.35],[270.64,158.77],[270.59,159.1],[270.56,159.41],[270.56,159.59]]],["street",[[270.21,161.11],[270.19,161.36],[270.09,161.73],[269.93,162.23],[269.93,162.23]]],["street",[[309.48,147.06],[309.86,147.06],[310.25,147.06],[310.63,147.06],[311.01,147.06],[311.27,147.06]]],["highway",[[95.65,149.01],[95.8,149.52],[96.01,150.03],[96.1,150.44],[96.17,150.7],[96.24,150.85],[96.26,151.06],[96.39,151.49],[96.43,151.62]]],["main",[[96.47,151.75],[96.6,152.23],[96.63,152.51],[96.7,152.77],[96.82,153.07],[96.88,153.36]]],["highway",[[96.91,153.5],[97.02,153.87],[97.15,154.3],[97.27,154.75],[97.38,155.27],[97.5,155.77],[97.6,156.03],[97.63,156.22],[97.73,156.63],[97.89,157.12],[98.02,157.56],[98.15,158.0],[98.19,158.15]]],["highway",[[98.78,160.31],[98.81,160.57],[98.91,160.95],[99.05,161.39],[99.07,161.65],[99.18,161.92],[99.3,162.34],[99.41,162.91],[99.58,163.44],[99.63,163.72],[99.67,163.88],[99.77,164.12],[99.87,164.6],[100.03,165.08],[100.17,165.62],[100.28,166.13],[100.4,166.4],[100.44,166.63],[100.47,166.8]]],["highway",[[101.16,169.29],[101.27,169.77],[101.37,170.16],[101.51,170.64],[101.61,170.91],[101.63,171.14],[101.7,171.3],[101.77,171.56],[101.88,172.07],[102.0,172.47],[102.09,172.75]]],["street",[[189.24,153.72],[188.76,153.86],[188.39,153.87],[188.39,153.87]]],["street",[[146.47,171.17],[146.1,171.39],[145.76,171.6],[145.58,171.66],[145.58,171.66]]],["street",[[269.34,187.66],[269.45,188.02],[269.59,188.41],[269.78,188.9],[269.91,189.22],[269.94,189.55],[270.02,189.78],[270.06,189.95],[270.1,190.1],[270.13,190.16]]],["street",[[294.19,187.05],[294.65,187.02],[294.94,186.92]]],["street",[[318.08,173.01],[317.84,173.06],[317.56,173.16],[317.07,173.36],[316.69,173.47],[316.15,173.64],[315.89,173.78],[315.71,173.84]]],["street",[[318.08,200.14],[318.01,200.46],[318.0,200.84],[317.96,200.98],[317.96,201.16],[317.95,201.45],[317.84,201.67],[317.77,201.96],[317.7,202.22],[317.58,202.66],[317.49,203.09],[317.41,203.47],[317.41,203.47]]],["street",[[316.24,208.38],[316.08,209.05],[315.98,209.57],[315.9,209.84],[315.88,210.15],[315.83,210.38],[315.8,210.43]]],["highway",[[315.6,186.5],[315.52,186.79],[315.57,186.86],[315.75,186.84],[315.86,186.99],[315.94,187.5],[316.02,188.01],[316.11,188.13],[316.16,188.24],[316.19,188.48],[316.26,188.99],[316.34,189.38],[316.37,189.51]]],["street",[[320.8,178.36],[320.48,178.5],[320.03,178.77],[319.55,179.0],[319.09,179.2],[319.09,179.2]]],["street",[[307.73,187.23],[307.52,187.64],[307.3,188.03],[307.1,188.26],[306.98,188.68],[306.87,189.11],[306.73,189.57],[306.6,189.97],[306.47,190.37],[306.38,190.66]]],["street",[[337.1,202.84],[337.31,203.18],[337.52,203.52],[337.73,203.85],[337.95,204.18],[338.17,204.53],[338.4,204.9],[338.6,205.22],[338.8,205.55],[339.01,205.9],[339.22,206.25],[339.44,206.62],[339.66,207.0],[339.66,207.0]]],["street",[[106.05,181.96],[105.79,182.06],[105.4,182.13],[105.15,182.23]]],["street",[[168.56,190.68],[168.56,191.07],[168.56,191.46],[168.56,191.73]]],["highway",[[103.81,182.58],[104.25,182.6],[104.73,182.51],[104.84,182.44]]],["street",[[312.08,186.88],[312.17,187.23],[312.21,187.71],[312.28,188.08],[312.4,188.41],[312.53,189.07],[312.6,189.73],[312.7,190.25],[312.79,190.52]]],["street",[[310.75,190.67],[311.18,190.56],[311.74,190.44],[311.99,190.41],[312.27,190.34],[312.48,190.33]]],["street",[[305.39,186.06],[305.29,186.42],[305.18,186.78],[305.15,186.91]]],["street",[[290.13,185.42],[290.43,185.78],[290.61,186.01]]],["street",[[231.23,200.54],[231.64,200.54],[232.04,200.54],[232.42,200.54],[232.55,200.54]]],["street",[[316.62,187.23],[316.77,187.67],[316.89,188.09],[317.02,188.57],[317.08,188.83]]],["street",[[315.45,186.9],[315.26,187.22],[315.26,187.42],[315.35,187.77],[315.47,188.05],[315.55,188.24],[315.52,188.51],[315.58,188.76],[315.71,189.3],[315.79,189.72],[315.86,190.01]]],["street",[[307.06,188.25],[306.68,188.14],[306.16,187.95],[305.73,187.73],[305.58,187.68]]],["street",[[313.88,188.25],[313.51,188.23],[313.23,188.34],[312.95,188.34],[312.64,188.37],[312.64,188.37]]],["street",[[304.95,188.3],[305.07,188.51],[305.1,188.83],[304.97,189.27],[304.93,189.38]]],["street",[[269.93,189.16],[270.37,189.37],[270.7,189.62],[270.7,189.62]]],["street",[[303.8,189.73],[303.93,189.72],[304.08,189.76],[304.35,189.77],[304.81,189.92],[304.81,189.92]]],["street",[[111.67,199.87],[112.15,199.79],[112.56,199.73],[112.99,199.69],[112.99,199.69]]],["highway",[[113.09,198.5],[113.1,199.0],[113.12,199.4],[113.12,199.54]]],["street",[[111.9,198.8],[112.0,199.07],[112.06,199.38],[112.09,199.7],[112.16,199.91],[112.19,200.17],[112.26,200.57],[112.36,201.09],[112.39,201.58],[112.49,201.92],[112.56,202.16],[112.6,202.4],[112.71,202.79],[112.75,203.11],[112.75,203.11]]],["street",[[319.01,200.85],[318.84,201.05],[318.46,201.27],[318.13,201.38]]],["street",[[172.85,210.12],[173.25,210.26],[173.64,210.39],[174.0,210.51],[174.36,210.63],[174.48,210.67]]],["street",[[175.59,211.04],[175.96,211.16],[176.33,211.27],[176.7,211.39],[177.07,211.5],[177.19,211.54]]],["main",[[77.88,207.23],[77.63,207.53],[77.37,207.82],[77.11,208.13],[76.85,208.43],[76.6,208.73],[76.34,209.04],[76.08,209.34],[75.92,209.53]]],["highway",[[113.16,200.06],[113.46,200.16],[113.59,200.33],[113.63,200.82],[113.53,201.27],[113.53,201.27]]],["highway",[[316.72,200.14],[317.02,200.1],[317.15,200.27],[317.19,200.76],[317.14,201.3],[317.05,201.72],[316.95,202.09],[316.86,202.46],[316.75,202.88],[316.63,203.3],[316.52,203.7],[316.43,204.01]]],["highway",[[314.9,208.57],[314.75,208.97],[314.6,209.35],[314.6,209.35]]],["highway",[[113.16,200.06],[113.02,200.41],[113.07,201.03],[113.22,201.3]]],["highway",[[316.72,200.14],[316.43,200.46],[316.3,200.73],[316.16,201.29],[316.06,201.74],[315.97,202.18],[315.87,202.6],[315.76,203.01],[315.65,203.41],[315.54,203.8],[315.42,204.19],[315.42,204.19]]],["street",[[318.53,201.27],[318.68,201.73],[318.69,202.05]]],["street",[[113.41,201.45],[113.1,201.69],[112.75,201.75],[112.49,201.82],[112.32,201.93],[112.05,201.95],[111.77,202.05],[111.57,202.1]]],["highway",[[113.28,202.0],[113.58,201.98],[113.72,202.11],[113.79,202.32],[113.81,202.67],[113.78,203.07],[113.65,203.27],[113.58,203.43],[113.58,203.93],[113.58,203.93]]],["highway",[[113.28,202.0],[113.15,202.39],[113.19,202.92],[113.3,203.18],[113.48,203.27],[113.48,203.27]]],["street",[[170.72,210.32],[170.53,210.69],[170.33,211.07],[170.11,211.49],[169.92,211.88],[169.74,212.28],[169.55,212.71],[169.4,213.14],[169.37,213.51],[169.37,213.51]]],["street",[[221.02,210.33],[220.91,210.84],[220.79,211.25],[220.75,211.39]]],["highway",[[222.16,209.69],[222.04,210.06],[221.91,210.43],[221.79,210.8],[221.66,211.22],[221.52,211.69],[221.41,212.13],[221.35,212.58],[221.25,212.84],[221.2,213.15],[221.16,213.34],[221.12,213.7],[221.12,213.7]]],["street",[[332.15,213.92],[331.9,214.3],[331.81,214.52],[331.6,214.91],[331.33,215.35],[331.12,215.71],[330.94,216.04],[330.85,216.26],[330.85,216.26]]],["street",[[220.52,213.0],[221.07,212.96],[221.33,212.86],[221.53,212.93],[221.98,213.09],[222.21,213.16]]],["highway",[[317.45,213.45],[317.91,213.32],[318.23,213.27]]],["highway",[[318.51,213.21],[318.93,213.09],[319.35,212.96],[319.77,212.83],[320.2,212.7],[320.63,212.57],[321.09,212.44],[321.6,212.3],[322.18,212.18],[322.41,212.09],[322.59,212.06],[322.76,212.02],[322.96,211.92],[323.3,211.84],[323.53,211.81],[323.67,211.77],[323.79,211.7],[324.02,211.67],[324.5,211.53],[324.88,211.43],[325.27,211.35],[325.66,211.3],[326.18,211.2],[326.6,211.13],[326.89,211.11]]],["main",[[346.5,215.79],[346.71,215.99],[346.98,216.35],[347.34,216.77],[347.77,217.23],[348.21,217.76],[348.47,218.15],[348.75,218.51],[349.05,218.86],[349.34,219.17],[349.44,219.29]]],["main",[[304.58,230.8],[304.61,231.03],[304.63,231.3],[304.6,231.46],[304.58,231.71],[304.6,232.06]]],["main",[[304.78,235.36],[304.87,235.46],[304.94,235.62],[304.96,235.83],[305.04,236.0],[305.06,236.39],[305.11,236.84],[305.18,237.38],[305.19,237.78],[305.2,238.32],[305.25,238.51],[305.26,238.81],[305.27,239.05]]],["highway",[[342.44,219.14],[342.67,219.45],[342.92,219.77],[343.18,220.09],[343.43,220.4],[343.67,220.69],[343.91,220.99],[344.18,221.31],[344.44,221.62],[344.7,221.93],[344.94,222.22],[345.2,222.53],[345.48,222.84],[345.76,223.15],[346.02,223.44],[346.2,223.63]]],["highway",[[346.59,224.04],[346.87,224.34],[347.13,224.62],[347.4,224.9],[347.69,225.19],[347.97,225.48],[348.25,225.76],[348.25,225.76]]],["highway",[[159.23,245.6],[159.29,246.03],[159.33,246.22],[159.27,246.42],[159.25,246.71],[159.27,246.9],[159.31,247.09],[159.32,247.6],[159.35,247.79],[159.39,248.34],[159.41,248.83],[159.43,249.34],[159.43,249.34]]],["highway",[[223.69,219.1],[223.29,219.1],[222.91,219.11],[222.79,219.12]]],["highway",[[298.85,231.99],[298.57,232.25],[298.22,232.59],[298.22,232.59]]],["street",[[181.64,230.19],[181.08,230.27],[180.73,230.29],[180.7,230.17],[180.73,229.94]]],["main",[[297.16,231.47],[297.0,231.7],[296.79,231.94],[296.4,232.32],[296.2,232.6]]],["main",[[295.62,233.21],[295.3,233.39],[295.16,233.62],[295.08,233.81]]],["street",[[284.45,239.23],[284.36,239.42],[284.26,239.84],[284.13,240.13],[284.06,240.32],[284.06,240.32]]],["street",[[341.46,228.76],[341.8,228.89],[342.24,229.19],[342.6,229.41],[343.04,229.66],[343.4,229.84],[343.89,230.13],[344.16,230.33],[344.34,230.41],[344.68,230.59],[344.68,230.59]]],["street",[[355.13,236.08],[355.53,236.37],[355.59,236.8],[355.46,237.25],[355.33,237.73],[355.26,238.14],[355.26,238.68],[355.33,239.13],[355.37,239.36]]],["street",[[307.32,230.32],[307.44,230.62],[307.5,230.76],[307.62,230.93],[307.69,231.15],[307.69,231.15]]],["street",[[349.79,230.41],[349.73,230.68],[349.63,230.85],[349.51,231.16]]],["street",[[181.63,230.21],[181.58,230.44],[181.63,230.7],[181.76,230.96],[182.16,231.2],[182.16,231.2]]],["street",[[300.85,230.48],[301.14,230.89],[301.22,231.35],[301.27,231.79],[301.29,232.04]]],["highway",[[160.21,245.86],[160.28,246.26],[160.32,246.68],[160.34,247.1],[160.37,247.53],[160.38,247.97],[160.41,248.38],[160.43,248.83],[160.48,249.23],[160.49,249.44]]],["street",[[307.51,238.99],[307.59,238.45],[307.53,237.9],[307.52,237.69],[307.65,237.64],[307.65,237.64]]],["street",[[309.58,238.22],[309.54,238.62],[309.47,239.0],[309.45,239.13]]],["street",[[358.6,236.12],[358.81,236.47],[359.08,236.79],[359.57,236.92],[359.83,236.8],[359.93,236.67],[360.18,236.54],[360.37,236.5]]],["main",[[359.78,235.4],[360.02,235.75],[360.21,236.01],[360.24,236.18],[360.24,236.29]]],["street",[[223.7,236.05],[223.3,236.05],[222.91,236.04],[222.78,236.03]]],["street",[[303.71,235.56],[303.35,235.57],[303.21,235.6],[302.95,235.63],[302.95,235.63]]],["street",[[307.84,236.44],[307.85,236.85],[307.85,237.09],[307.81,237.21],[307.8,237.54],[307.81,237.74],[307.92,237.94],[307.92,237.94]]],["street",[[288.31,237.0],[288.74,237.0],[289.18,237.0],[289.58,237.0],[289.96,237.01],[290.14,237.05],[290.31,237.06]]],["street",[[355.67,236.69],[356.01,236.73],[356.42,236.96],[356.75,237.26],[357.08,237.58],[357.41,237.92],[357.7,238.24],[357.8,238.48],[357.82,238.7],[357.85,238.79],[357.78,238.94],[357.78,238.94]]],["street",[[306.41,236.84],[306.51,236.99],[306.55,237.22],[306.56,237.56],[306.62,237.98],[306.65,238.13]]],["street",[[360.28,238.58],[359.91,238.85],[359.54,239.12],[359.31,239.29]]],["street",[[305.27,238.5],[305.91,238.44],[306.35,238.35],[306.81,238.26],[307.22,238.21],[307.8,238.17],[308.37,237.98],[308.94,237.88],[309.22,237.87]]],["highway",[[294.4,238.49],[294.28,238.85],[294.19,239.22]]],["street",[[305.23,238.75],[304.82,238.75],[304.48,238.77],[304.11,238.83],[303.63,238.87],[303.17,238.91],[303.01,238.93]]],["street",[[350.94,239.63],[350.8,239.68],[350.52,239.68],[350.29,239.76],[349.99,239.85]]],["street",[[355.82,239.75],[356.22,239.74],[356.34,239.7],[356.48,239.48],[356.63,239.31],[356.84,239.26],[357.25,239.23],[357.74,239.09],[357.74,239.09]]],["street",[[351.16,240.25],[350.79,240.34],[350.41,240.42],[350.04,240.51],[350.04,240.51]]],["street",[[349.03,242.09],[349.34,241.98],[349.77,241.88],[350.14,241.8],[350.61,241.7],[351.1,241.59],[351.39,241.48],[351.44,241.32],[351.4,241.0],[351.28,240.51],[351.19,240.3],[351.14,240.11],[351.09,239.85],[350.96,239.63],[350.82,239.23],[350.61,238.81],[350.29,238.43],[350.02,238.15]]],["street",[[351.33,240.88],[350.95,240.97],[350.58,241.06],[350.2,241.14],[349.83,241.23],[349.83,241.23]]],["main",[[353.49,242.12],[353.05,242.16],[352.62,242.21],[352.14,242.27],[352.14,242.27]]],["main",[[350.47,242.66],[350.06,242.72],[349.65,242.78],[349.19,242.86],[348.65,242.99],[348.06,243.09],[348.06,243.09]]],["street",[[332.23,243.44],[332.03,243.49],[331.61,243.5],[331.29,243.55],[331.08,243.62],[330.66,243.61],[330.41,243.47],[330.31,243.33],[330.37,243.19],[330.61,242.96],[331.05,243.02],[331.33,243.28],[331.33,243.28]]],["highway",[[287.26,242.82],[286.8,242.94],[286.47,243.21],[286.47,243.21]]],["highway",[[311.5,244.31],[311.88,244.31],[312.26,244.31],[312.53,244.31]]],["highway",[[324.93,244.3],[325.36,244.3],[325.78,244.3],[326.16,244.3],[326.55,244.29],[326.93,244.29],[327.32,244.29],[327.71,244.28],[328.11,244.28],[328.5,244.27],[328.89,244.27],[329.27,244.27],[329.65,244.27],[330.05,244.27],[330.48,244.27],[330.92,244.27],[331.23,244.29],[331.63,244.3],[332.02,244.31],[332.42,244.31],[332.81,244.31],[333.2,244.31],[333.59,244.31],[333.98,244.31],[334.38,244.31],[334.51,244.31]]],["highway",[[334.77,244.31],[335.16,244.31],[335.55,244.31],[335.94,244.32],[336.33,244.32],[336.73,244.32],[337.12,244.32],[337.52,244.34],[337.72,244.37],[338.11,244.38]]],["highway",[[352.03,249.94],[352.43,249.94],[352.84,249.94],[353.24,249.94],[353.38,249.94]]],["street",[[159.36,246.19],[159.79,246.19],[160.31,246.12],[160.44,246.07]]],["main",[[360.41,250.74],[360.39,250.86],[360.38,251.4],[360.41,251.85],[360.48,252.01]]],["street",[[280.46,249.92],[280.82,250.34],[281.2,250.73],[281.32,250.85],[281.43,251.02],[281.55,251.14],[281.74,251.35],[281.74,251.35]]],["street",[[224.04,259.5],[223.63,259.5],[223.23,259.5],[222.81,259.5],[222.67,259.5]]],["main",[[357.77,250.16],[358.22,250.24],[358.63,250.31],[359.13,250.43],[359.48,250.5],[359.89,250.52],[360.16,250.53]]],["street",[[356.12,250.58],[356.12,250.96],[356.12,251.34],[356.11,251.72],[356.11,251.72]]],["street",[[356.19,253.81],[356.21,254.16],[356.31,254.44],[356.37,254.71]]],["main",[[368.06,255.22],[368.23,255.48],[368.19,255.68],[368.19,256.13],[368.24,256.3],[368.24,256.3]]],["street",[[359.23,250.52],[359.13,250.75],[359.11,251.04],[358.98,251.5],[358.61,251.79],[358.18,251.81],[357.96,251.76],[357.55,251.73],[357.09,251.72],[356.68,251.71],[356.27,251.69],[356.27,251.69]]],["main",[[360.53,251.95],[360.2,252.27],[360.02,252.61],[359.81,252.91],[359.4,253.32],[359.16,253.62],[358.82,254.01],[358.68,254.09],[358.63,254.19],[358.48,254.46],[358.2,254.86],[357.92,255.18],[357.65,255.34],[357.65,255.34]]],["street",[[358.15,251.83],[357.96,252.19],[357.74,252.45],[357.59,252.86],[357.59,253.32],[357.73,253.44],[357.9,253.63],[358.11,253.77],[358.35,253.86],[358.46,253.93]]],["street",[[356.71,252.19],[357.15,252.22],[357.47,252.3],[357.64,252.39],[357.64,252.39]]],["street",[[355.86,254.3],[356.26,254.47],[356.75,254.84],[356.75,254.84]]],["street",[[270.56,255.37],[270.91,255.55],[271.21,255.63],[271.6,255.82],[271.6,255.82]]],["street",[[353.76,258.86],[353.59,258.91],[353.38,258.94],[353.03,259.01],[352.6,259.17],[352.02,259.36],[351.48,259.51],[351.0,259.71],[350.44,259.91],[350.13,259.98],[350.01,260.04],[349.84,260.06],[349.56,260.16],[349.08,260.36],[348.67,260.49],[348.31,260.59],[348.31,260.59]]],["street",[[224.63,263.95],[224.63,264.35],[224.6,264.59],[224.56,264.93],[224.56,265.37],[224.56,265.81],[224.56,266.12]]],["street",[[206.53,277.0],[206.09,277.3],[205.69,277.62],[205.45,277.81]]],["street",[[280.81,267.82],[280.75,268.2],[280.68,268.34],[280.73,268.45],[280.74,268.74],[280.76,268.95],[280.82,269.19],[280.85,269.66],[280.9,270.09],[280.92,270.24],[280.91,270.36]]],["street",[[285.9,269.03],[285.64,268.43],[285.59,267.75],[285.63,267.54]]],["street",[[326.48,261.13],[326.11,260.96],[325.92,260.93],[325.82,260.89],[325.68,260.86],[325.43,260.93],[325.12,261.12],[325.03,261.2]]],["street",[[326.66,269.18],[326.79,269.66],[326.89,270.06],[327.0,270.49],[327.15,270.92],[327.22,271.22],[327.3,271.55],[327.46,271.67],[327.5,271.95],[327.47,272.19],[327.56,272.33],[328.03,272.51],[328.48,272.52],[328.83,272.38],[329.06,272.17],[329.16,271.98],[329.19,271.49],[329.16,271.09],[329.12,270.97]]],["street",[[343.66,262.13],[343.23,262.29],[342.79,262.43],[342.31,262.54],[342.05,262.61],[341.82,262.7],[341.36,262.8],[341.09,262.89],[340.86,262.94],[340.58,262.98],[340.3,263.14],[340.09,263.19],[339.67,263.49],[339.36,263.76],[339.02,264.06],[338.66,264.33],[338.5,264.48],[338.5,264.48]]],["street",[[284.88,267.41],[284.75,267.78],[284.63,268.04],[284.49,268.18],[284.45,268.2]]],["street",[[337.67,262.85],[337.92,262.56],[338.21,262.4],[338.6,262.29],[339.12,262.26],[339.64,262.35],[339.94,262.52],[340.12,262.56],[340.27,262.61],[340.39,262.83],[340.35,263.41],[340.19,263.88],[339.97,264.34],[339.92,264.66]]],["street",[[339.67,263.48],[339.79,263.14],[339.7,263.07],[339.16,263.02],[338.79,262.98],[338.57,262.94],[338.13,262.94],[337.72,262.91],[337.61,262.9],[337.37,263.02],[337.2,263.06],[336.94,263.15],[336.59,263.3],[336.27,263.36],[335.7,263.41],[335.52,263.43]]],["street",[[336.63,263.3],[336.64,263.7],[336.74,264.1],[336.84,264.62],[336.89,265.13],[336.99,265.39],[337.16,265.55],[337.3,265.63],[337.4,265.6],[337.48,265.48],[337.5,265.06],[337.5,264.93]]],["street",[[340.06,264.12],[339.78,264.44],[339.48,264.58],[339.08,264.67],[338.69,264.74],[338.53,264.74],[338.45,264.67],[338.15,264.65],[337.7,264.7],[337.49,264.78],[337.09,264.83],[336.79,264.91],[336.62,265.0],[336.3,265.06],[335.94,265.18],[335.84,265.21]]],["street",[[331.16,265.55],[330.66,265.65],[330.32,265.79],[329.94,265.91]]],["street",[[321.7,268.07],[321.2,268.16],[320.84,268.31],[320.49,268.41],[320.01,268.48],[319.63,268.64],[319.33,268.69],[319.02,268.78],[318.75,268.92],[318.64,268.94],[318.57,269.0],[318.17,269.07],[317.48,269.18],[316.94,269.38],[316.66,269.44],[316.28,269.53],[315.72,269.7],[315.17,269.8],[314.75,269.93],[314.47,270.0],[314.28,270.02],[314.07,270.11],[313.67,270.16],[313.34,270.26],[313.06,270.41],[312.6,270.56],[312.34,270.63]]],["street",[[310.27,271.13],[309.94,271.22],[309.59,271.37],[309.25,271.45],[308.69,271.65],[308.31,271.8],[307.85,271.91],[307.62,271.98],[307.45,272.05],[307.24,272.07],[307.11,272.14],[306.88,272.23],[306.5,272.35],[306.14,272.52],[305.87,272.56],[305.49,272.68],[305.13,272.83]]],["street",[[304.28,273.04],[303.89,273.22],[303.56,273.34],[303.08,273.45],[302.59,273.65],[302.59,273.65]]],["street",[[247.74,271.85],[247.81,272.3],[247.84,272.71],[247.91,272.97],[247.94,273.31],[247.94,273.31]]],["street",[[318.77,267.14],[318.63,267.41],[318.64,267.65],[318.76,268.16],[318.87,268.57],[318.9,268.7]]],["highway",[[112.37,274.07],[112.51,274.49],[112.64,274.91],[112.78,275.34],[112.94,275.77],[113.14,276.22],[113.27,276.59],[113.42,276.98],[113.63,277.35],[113.79,277.44],[113.92,277.54],[114.04,277.71],[114.12,277.89],[114.15,278.06],[114.37,278.41],[114.67,278.79],[114.67,278.79]]],["street",[[320.75,268.39],[320.98,268.7],[321.02,268.86],[321.21,269.08],[321.28,269.43],[321.22,269.83],[321.24,269.95]]],["street",[[317.31,269.22],[317.2,269.0],[317.17,268.71],[317.03,268.26],[316.77,267.88],[316.4,267.73],[315.87,267.81],[315.5,267.91],[315.07,268.05],[314.65,268.16],[314.34,268.21],[313.86,268.35],[313.38,268.5],[312.87,268.62],[312.56,268.67],[312.15,268.88],[311.89,268.97],[311.73,269.04],[311.52,269.11],[311.2,269.1]]],["street",[[318.54,269.04],[318.63,269.18],[318.66,269.43],[318.79,269.68],[318.88,269.91],[318.9,270.06],[318.98,270.14],[319.02,270.31],[319.07,270.44],[319.42,270.42],[319.84,270.32],[320.23,270.22],[320.62,270.12],[320.62,270.12]]],["street",[[315.69,269.72],[315.8,269.95],[315.8,270.25],[315.7,270.47],[315.57,270.58],[315.57,270.58]]],["highway",[[113.51,274.32],[113.65,274.67],[113.82,275.04],[114.01,275.43],[114.21,275.84],[114.44,276.26],[114.67,276.67],[114.9,277.07],[115.15,277.47],[115.39,277.84],[115.59,278.18],[115.77,278.59],[116.01,279.03],[116.01,279.03]]],["main",[[268.17,279.59],[268.16,279.99],[268.16,280.39],[268.14,280.77],[268.12,281.16],[268.09,281.57],[268.05,281.85]]],["main",[[264.56,290.23],[264.16,290.42],[263.74,290.6],[263.74,290.6]]],["street",[[271.21,279.33],[271.21,279.79],[271.23,280.25],[271.25,280.71],[271.28,281.18],[271.39,281.72],[271.86,281.86],[272.34,281.88],[272.78,281.88],[273.31,281.9],[273.57,281.92],[273.57,281.92]]],["highway",[[283.63,270.41],[283.22,270.63],[282.85,270.84],[282.61,271.01],[282.47,271.44],[282.35,271.89],[282.23,272.19]]],["street",[[328.76,270.79],[328.33,270.92],[328.01,270.94],[327.84,271.03],[327.77,271.03],[327.67,270.95],[327.39,270.94],[327.27,270.97]]],["street",[[328.82,270.85],[328.75,271.08],[328.76,271.3],[328.8,271.39],[328.77,271.61],[328.63,271.89],[328.39,272.1],[328.13,272.12],[327.98,272.05],[327.75,271.97],[327.75,271.97]]],["street",[[282.68,270.93],[282.43,270.8],[282.15,270.43],[282.12,269.84],[282.15,269.45],[282.18,269.19]]],["street",[[236.44,274.37],[236.39,274.93],[236.32,275.21],[236.31,275.34]]],["street",[[113.61,277.38],[113.58,277.79],[113.64,277.95],[113.71,278.09],[113.89,278.3],[114.38,278.56],[114.38,278.56]]],["street",[[235.57,280.84],[235.5,281.16],[235.45,281.6],[235.41,281.81]]],["street",[[265.65,279.69],[265.78,280.13],[265.93,280.33],[266.17,280.38],[266.41,280.33],[266.58,280.26],[266.75,280.23],[267.06,280.02],[267.37,279.92],[267.66,279.99],[268.0,280.0]]],["street",[[272.45,279.62],[272.8,279.75],[272.91,279.98],[272.89,280.2],[272.74,280.31],[272.39,280.36],[271.89,280.35],[271.42,280.32],[271.42,280.32]]],["street",[[264.02,279.96],[263.9,280.37],[263.81,280.95],[263.82,281.38],[263.87,281.59],[263.97,281.74],[264.08,281.84],[264.31,281.87],[264.75,281.88],[264.91,281.91],[264.96,281.91],[265.07,281.88],[265.41,281.86],[265.84,281.86],[266.29,281.86],[266.79,281.86],[267.32,281.89],[267.82,281.91],[268.26,281.84],[268.41,281.85],[268.66,281.89],[269.07,281.94],[269.07,281.94]]],["street",[[275.34,280.07],[275.23,280.11],[274.94,280.13],[274.63,280.08],[274.38,280.0],[274.09,279.95],[273.93,279.83],[273.59,279.59],[273.13,279.32],[272.91,279.21],[272.71,279.19],[272.57,279.12],[272.38,279.0],[271.94,278.95],[271.77,278.9],[271.63,278.89]]],["street",[[264.83,279.65],[264.35,279.76],[264.08,279.91],[263.97,279.91],[263.85,279.89]]],["street",[[238.17,280.97],[238.14,281.08],[238.13,281.38],[238.08,281.76],[238.04,281.88]]],["street",[[271.23,281.0],[270.87,281.16],[270.65,281.34],[270.53,281.49],[270.5,281.68],[270.52,281.83]]],["street",[[268.17,281.19],[267.77,281.19],[267.65,281.23],[267.46,281.23],[267.19,281.21],[267.09,281.32],[267.06,281.71],[267.06,281.71]]],["main",[[194.43,290.79],[194.4,291.04],[194.38,291.32],[194.36,291.72],[194.32,291.85],[194.32,291.85]]],["main",[[194.2,293.01],[194.15,293.47],[194.13,293.91],[194.05,294.44],[193.97,294.86],[193.94,295.33],[193.93,295.72],[193.93,295.72]]],["street",[[261.68,283.57],[261.59,283.34],[261.56,282.96],[261.61,282.56],[261.61,282.56]]],["street",[[222.89,289.65],[222.61,289.96],[222.44,290.28],[222.52,290.47],[222.66,290.67],[222.75,290.89],[222.91,291.05],[222.91,291.05]]],["street",[[221.91,285.27],[221.62,285.3],[221.4,285.31],[221.3,285.36],[221.08,285.38],[220.91,285.4],[220.91,285.4]]],["street",[[221.78,285.9],[221.38,286.0],[221.27,286.09],[221.15,286.11],[221.01,286.01],[220.91,285.75],[220.84,285.4],[220.72,285.1],[220.72,285.1]]],["street",[[220.21,286.68],[220.34,287.03],[220.48,287.39],[220.63,287.77],[220.8,288.18],[220.99,288.62],[221.19,289.05],[221.39,289.48],[221.58,289.88],[221.78,290.24],[222.0,290.62],[222.23,291.04],[222.38,291.48],[222.38,291.48]]],["highway",[[220.25,289.29],[220.34,289.43],[220.42,289.58],[220.58,289.76],[220.67,290.18],[220.69,290.31]]],["main",[[296.35,317.63],[296.32,317.87],[296.29,318.36],[296.12,318.95],[296.0,319.55],[296.0,319.55]]],["highway",[[308.22,289.28],[308.64,289.29],[309.12,289.31],[309.48,289.35],[309.9,289.38],[310.4,289.38],[310.54,289.38]]],["highway",[[120.84,291.78],[120.55,292.11],[120.27,292.42],[120.0,292.71],[119.74,293.0],[119.48,293.28],[119.22,293.56],[119.22,293.56]]],["highway",[[118.43,294.42],[118.16,294.7],[117.89,294.99],[117.89,294.99]]],["highway",[[109.92,303.38],[109.62,303.66],[109.34,303.97],[109.03,304.31],[108.75,304.65],[108.5,305.0],[108.27,305.38],[108.2,305.43]]],["street",[[335.71,288.89],[335.36,289.12],[335.01,289.35],[334.61,289.6],[334.24,289.81],[334.11,289.85],[334.0,289.98],[333.74,290.18],[333.22,290.5],[332.86,290.73],[332.5,290.96],[332.15,291.22],[331.85,291.44]]],["street",[[338.04,288.91],[337.7,289.13],[337.35,289.36],[337.03,289.58],[336.71,289.8],[336.39,290.03],[336.02,290.28],[335.65,290.53],[335.21,290.82],[334.86,291.03],[334.54,291.23],[334.22,291.44],[333.89,291.66],[333.56,291.88],[333.56,291.88]]],["street",[[193.96,293.72],[194.18,293.91],[194.54,294.02],[194.93,294.06],[195.06,294.08]]],["street",[[330.62,297.62],[330.64,298.08],[330.7,298.51],[330.75,299.07],[330.75,299.59],[330.79,299.85],[330.81,300.16],[330.84,300.7],[330.91,301.23],[330.94,301.67],[330.94,302.1],[330.95,302.54],[330.98,302.95],[331.04,303.23],[331.03,303.33]]],["highway",[[160.06,296.05],[159.6,296.04],[159.37,296.0],[158.9,296.0],[158.48,295.98],[158.41,295.95]]],["main",[[272.5,302.42],[272.5,302.81],[272.5,303.19],[272.5,303.57],[272.5,303.83]]],["highway",[[194.18,295.99],[194.56,296.0],[194.95,296.01],[195.34,296.03],[195.73,296.04],[196.12,296.06],[196.51,296.08],[196.7,296.11],[196.96,296.13],[197.46,296.2],[197.91,296.28],[198.38,296.36],[198.77,296.39],[199.16,296.49],[199.16,296.49]]],["street",[[197.07,297.13],[196.68,297.13],[196.3,297.13],[196.05,297.13]]],["highway",[[353.74,300.77],[353.63,300.85],[353.47,300.88],[353.3,300.92],[353.0,301.04],[352.52,301.16],[352.01,301.32],[351.67,301.47],[351.09,301.65],[350.82,301.77],[350.59,301.84],[350.28,301.91],[350.01,302.04],[349.53,302.18],[348.99,302.37],[348.48,302.57],[348.05,302.7],[347.57,302.84],[347.14,302.98],[347.0,303.07],[346.74,303.15],[346.53,303.25],[346.34,303.31],[346.11,303.36],[345.71,303.53],[345.71,303.53]]],["highway",[[326.18,302.28],[326.64,302.38],[327.09,302.55],[327.24,302.77],[327.26,302.83]]],["highway",[[325.67,302.84],[326.04,302.88],[326.13,302.92],[326.31,302.92],[326.45,302.95],[326.55,302.99],[326.76,303.0],[326.85,303.04],[326.95,303.06],[327.09,303.04],[327.27,302.96],[327.54,302.94],[328.05,303.03],[328.46,303.13],[328.85,303.22],[329.27,303.32],[329.77,303.42],[330.26,303.48],[330.59,303.52],[330.69,303.55],[330.78,303.54]]],["street",[[175.95,302.78],[176.12,302.93],[176.54,303.08],[176.67,303.11]]],["street",[[108.25,302.66],[107.93,303.03],[107.52,303.41],[107.41,303.47]]],["street",[[110.52,304.02],[110.58,304.4],[110.72,304.68],[110.94,304.89],[111.26,305.03],[111.63,305.06],[111.63,305.06]]],["highway",[[108.08,305.46],[107.96,305.86],[107.77,306.18],[107.77,306.18]]],["street",[[342.06,306.0],[341.68,306.14],[341.3,306.28],[340.88,306.43],[340.74,306.48]]],["street",[[290.42,316.0],[290.58,316.19],[290.61,316.33],[290.68,316.38],[291.02,316.31],[291.4,316.28]]],["street",[[291.68,316.26],[292.14,316.2],[292.38,316.14],[292.5,316.17],[292.7,316.15],[292.88,316.15],[293.3,316.18],[293.74,316.18],[294.2,316.19],[294.33,316.19]]],["street",[[295.45,316.18],[295.89,316.18],[296.32,316.15],[296.46,316.03],[296.5,315.97]]],["street",[[292.2,315.78],[292.23,315.89],[292.17,316.19],[292.13,316.59],[292.08,316.91],[291.91,316.98],[291.72,316.92],[291.55,316.88],[291.39,316.82],[291.18,316.61],[291.13,316.46]]],["main",[[336.33,317.27],[336.25,317.57],[336.41,317.85],[336.69,318.11],[336.69,318.11]]],["street",[[313.09,318.59],[312.95,318.98],[312.8,319.2],[312.7,319.35],[312.68,319.55],[312.65,319.64]]],["street",[[296.39,316.13],[296.33,316.38],[296.35,316.48],[296.29,316.58],[296.25,316.88],[296.26,317.28],[296.32,317.36],[296.36,317.36]]],["street",[[266.78,327.03],[266.82,327.16],[266.83,327.46],[266.93,327.89],[266.98,328.15],[266.94,328.44],[266.94,328.85],[266.94,328.98]]],["street",[[273.52,326.84],[274.07,326.98],[274.34,326.98],[274.54,326.91]]],["street",[[271.2,328.54],[271.35,328.86],[271.54,329.12],[271.7,329.22]]],["main",[[294.59,318.53],[294.96,318.6],[295.36,318.68],[295.9,318.72],[296.03,318.71]]],["street",[[291.03,319.13],[291.49,319.34],[291.61,319.71],[291.61,319.71]]],["highway",[[303.51,320.13],[303.91,320.14],[303.98,320.19],[303.97,320.35],[304.04,320.4],[304.38,320.33],[304.89,320.35],[305.41,320.42],[305.62,320.48],[305.89,320.51],[306.21,320.62],[306.59,320.71],[306.95,320.77],[307.16,320.85],[307.34,320.88],[307.63,320.95],[308.09,321.09],[308.56,321.18],[308.99,321.28],[309.45,321.41],[309.94,321.56],[310.43,321.69],[310.66,321.71],[310.74,321.73]]],["main",[[286.67,326.68],[286.59,327.04],[286.56,327.23],[286.54,327.53],[286.46,327.79],[286.44,328.16],[286.39,328.47],[286.3,328.8],[286.23,329.25],[286.12,329.88],[286.0,330.46],[285.97,330.82]]],["street",[[318.56,326.88],[318.98,327.1],[319.35,327.23],[319.68,327.42],[320.05,327.54],[320.05,327.54]]],["street",[[321.31,327.76],[321.66,327.86],[322.0,327.89],[322.45,327.99],[322.87,328.11],[323.33,328.23],[323.66,328.38],[324.1,328.61],[324.51,328.57],[324.51,328.57]]],["highway",[[274.3,330.45],[274.17,330.86],[273.98,331.31],[273.82,331.7],[273.66,332.05],[273.55,332.29]]],["street",[[269.6,327.0],[269.25,327.17],[268.86,327.33],[268.38,327.48],[268.29,327.5]]],["street",[[268.1,327.67],[267.7,327.88],[267.06,327.95],[266.61,327.91],[266.28,328.03],[266.19,328.24],[266.17,328.44],[266.13,328.53],[266.2,328.63],[266.25,329.14],[266.25,329.57],[266.25,329.57]]],["street",[[268.86,327.15],[269.07,327.39],[269.13,327.55],[269.2,327.72],[269.3,327.89],[269.33,328.06],[269.51,328.38],[269.66,328.72],[269.73,328.98],[269.84,329.11],[269.88,329.2],[269.95,329.3],[270.1,329.52],[270.23,330.01],[270.41,330.36],[270.52,330.62],[270.52,330.62]]],["highway",[[265.35,328.81],[265.33,329.28],[265.39,329.73],[265.44,330.24],[265.44,330.24]]],["street",[[317.58,326.79],[317.73,327.25],[317.81,327.52]]],["street",[[318.28,328.83],[318.78,329.0],[319.32,329.14],[319.64,329.28],[319.88,329.31],[320.23,329.41],[320.66,329.55],[320.97,329.57],[321.09,329.53],[321.2,329.29],[321.3,328.9],[321.32,328.61],[321.43,328.29],[321.43,327.89],[321.38,327.73]]],["street",[[321.83,327.22],[322.35,327.34],[322.87,327.48],[323.16,327.51],[323.46,327.58],[323.76,327.61]]],["main",[[273.16,329.55],[272.94,329.93],[272.73,330.28],[272.52,330.62],[272.3,330.94],[272.08,331.27],[272.0,331.39]]],["street",[[272.38,327.42],[272.34,327.89],[272.24,328.44],[272.14,328.77],[272.1,328.98],[271.89,329.27],[271.75,329.72],[271.67,330.28],[271.52,330.75],[271.47,330.88]]],["street",[[273.61,327.86],[273.54,327.6],[273.37,327.49],[273.05,327.4],[272.69,327.38],[272.38,327.42],[272.23,327.48]]],["street",[[324.24,328.0],[324.23,328.29],[324.02,328.74],[323.85,329.2],[323.75,329.66],[323.69,330.07],[323.77,330.4],[323.91,330.54],[324.11,330.68],[324.5,330.73],[324.59,330.67],[324.69,330.28],[324.84,329.84],[324.95,329.39],[324.89,329.1],[324.68,328.9],[324.6,328.69],[324.6,328.69]]],["street",[[329.56,327.89],[329.19,327.78],[328.8,327.67],[328.4,327.57],[327.97,327.48],[327.78,327.46]]],["street",[[327.3,327.5],[327.06,327.53],[326.93,327.61],[326.89,327.55],[326.71,327.5],[326.42,327.54],[326.23,327.68],[326.15,327.96],[326.01,328.48],[325.82,329.11],[325.77,329.45]]],["street",[[269.71,328.98],[269.31,329.15],[268.91,329.31],[268.59,329.49],[268.33,329.6],[268.22,329.63]]],["street",[[326.5,329.9],[326.58,329.52],[326.69,329.03],[326.76,328.87],[326.87,328.82],[327.31,328.93],[327.68,329.05],[328.29,329.2],[328.86,329.32],[329.11,329.42],[329.4,329.48],[329.68,329.62],[329.87,329.78],[329.95,329.76],[330.21,329.75],[330.4,329.77],[330.52,329.81],[330.75,329.83]]],["street",[[324.96,329.59],[325.51,329.57],[325.7,329.6],[325.8,329.69],[325.98,329.82],[326.39,329.89],[326.62,330.0],[326.85,330.09],[327.24,330.17],[327.7,330.3],[328.07,330.41],[328.45,330.52],[328.85,330.63],[329.24,330.74],[329.61,330.85],[329.61,330.85]]],["street",[[109.96,331.55],[109.62,331.78],[109.43,331.88],[109.23,331.95],[108.83,332.23],[108.48,332.44],[108.13,332.65],[107.77,332.86],[107.65,332.93]]],["street",[[271.73,329.81],[271.32,329.92],[270.88,330.07],[270.66,330.18],[270.47,330.2],[270.32,330.34],[270.13,330.46],[269.83,330.55],[269.36,330.77],[269.36,330.77]]],["street",[[288.4,330.06],[287.99,330.18],[287.86,330.4],[287.89,330.63],[288.1,330.77],[288.4,330.75],[288.61,330.54],[288.79,330.49],[288.97,330.46],[289.16,330.38],[289.33,330.27],[289.38,330.17],[289.57,330.1],[289.86,330.04]]],["highway",[[335.24,335.32],[335.41,335.84],[335.56,336.25],[335.63,336.61],[335.74,336.84],[335.86,337.17],[335.95,337.56],[336.05,337.77],[336.18,338.26],[336.3,338.63],[336.4,338.98],[336.47,339.4],[336.54,339.82],[336.64,340.12]]],["main",[[297.97,340.06],[297.56,340.06],[297.14,340.05],[296.84,340.02],[296.39,340.0],[295.89,340.0],[295.65,339.96],[295.37,339.94],[295.06,339.93]]],["main",[[294.5,339.88],[294.01,339.87],[293.37,339.8],[292.85,339.75],[292.85,339.75]]],["highway",[[261.94,350.96],[262.0,351.31],[262.11,351.65],[262.16,351.91],[262.18,352.26],[262.25,352.65],[262.25,352.65]]],["main",[[266.96,345.91],[266.87,346.31],[266.76,346.75],[266.56,347.19],[266.38,347.49],[266.28,347.9],[266.16,348.27],[265.99,348.69],[265.95,348.92]]],["street",[[172.21,335.0],[171.95,335.35],[171.81,335.66],[171.87,335.89],[172.08,336.25],[172.08,336.25]]],["street",[[306.3,338.84],[306.38,338.88],[306.42,338.96],[306.36,339.29],[306.2,339.56],[306.03,339.68],[306.05,339.81],[306.06,340.05],[306.04,340.21],[305.98,340.25],[305.87,340.27],[305.58,340.2],[305.37,340.06],[305.37,340.06]]],["street",[[306.0,339.67],[305.61,339.81],[305.22,339.93],[305.22,339.93]]],["highway",[[148.51,352.42],[149.01,352.47],[149.47,352.62],[149.82,352.53],[150.22,352.5],[150.61,352.48],[151.01,352.46],[151.27,352.45]]],["street",[[149.3,350.3],[149.6,350.51],[149.98,350.61],[150.44,350.63],[150.6,350.66],[150.72,350.66],[150.78,350.65]]],["main",[[268.86,345.38],[268.73,345.76],[268.59,346.24],[268.56,346.52],[268.49,346.73],[268.34,346.95],[268.15,347.23],[268.07,347.61],[267.95,347.88],[267.88,348.07],[267.82,348.3],[267.64,348.75],[267.64,348.75]]],["main",[[265.48,345.51],[265.6,345.56],[265.64,345.65],[265.71,345.68],[265.99,345.67],[266.44,345.74],[266.8,345.78]]],["street",[[265.64,345.71],[265.46,346.08],[265.27,346.54],[265.2,346.86],[265.19,346.98]]],["main",[[266.86,346.5],[267.33,346.61],[267.89,346.89],[268.02,347.02]]],["main",[[268.45,346.83],[268.79,347.1],[269.2,347.31],[269.5,347.35],[269.6,347.38]]],["street",[[266.33,347.52],[266.14,347.43],[265.72,347.38],[265.43,347.26],[265.1,347.21]]],["highway",[[267.59,348.88],[267.46,349.24],[267.32,349.6],[267.28,349.72]]],["highway",[[149.41,353.4],[149.78,353.52],[150.16,353.63],[150.27,353.63]]],["highway",[[322.83,354.06],[322.38,354.1],[321.98,354.06],[321.38,353.91],[321.23,353.84]]],["street",[[318.52,353.24],[317.91,353.34],[317.43,353.37],[317.02,353.45],[316.73,353.5],[316.46,353.52],[316.21,353.6],[315.8,353.63],[315.67,353.63]]],["highway",[[288.63,358.25],[288.99,358.33],[289.39,358.47],[289.78,358.59],[290.19,358.73],[290.61,358.85],[291.01,358.95],[291.6,359.05],[291.89,359.13]]],["highway",[[261.02,379.46],[260.99,379.67],[260.88,379.96],[260.81,380.24],[260.78,380.46],[260.66,380.66],[260.59,380.88],[260.52,381.03],[260.45,381.17],[260.34,381.59],[260.18,382.03],[260.02,382.41],[259.87,382.77],[259.87,382.77]]],["highway",[[259.15,384.06],[258.83,384.49],[258.58,384.78],[258.3,385.07],[258.01,385.37],[257.66,385.7],[257.33,386.01],[256.91,386.29],[256.44,386.54],[256.06,386.71],[255.71,386.86],[255.31,387.03],[254.88,387.21],[254.45,387.37],[254.08,387.5],[253.67,387.61],[253.43,387.73],[253.2,387.8],[252.89,387.85],[252.61,387.96],[252.37,388.0],[252.13,388.15],[252.13,388.15]]],["highway",[[288.16,358.97],[288.77,359.16],[289.21,359.32],[289.7,359.44],[290.17,359.58],[290.6,359.71],[291.02,359.81],[291.44,359.88],[291.59,359.89]]],["highway",[[313.91,369.27],[314.54,369.43],[315.02,369.57],[315.41,369.65],[315.83,369.7],[316.3,369.79],[316.88,369.96],[317.21,370.01]]],["street",[[186.79,393.23],[186.81,393.55],[186.82,394.02],[186.85,394.1]]],["main",[[248.02,386.34],[248.12,386.73],[248.28,387.05],[248.38,387.53],[248.41,387.97],[248.49,388.49],[248.49,388.49]]],["highway",[[115.56,374.42],[115.31,374.86],[115.25,375.13],[115.16,375.39],[115.01,375.68],[114.93,375.99],[114.93,375.99]]],["highway",[[261.85,379.64],[261.71,380.05],[261.57,380.44],[261.39,380.81],[261.28,381.16]]],["highway",[[253.18,388.56],[252.88,388.63],[252.5,388.74],[252.15,388.74],[251.98,388.67],[251.96,388.5],[251.96,388.5]]],["highway",[[301.75,375.55],[301.61,375.7],[301.64,376.08],[301.73,376.36],[301.82,376.49],[301.87,376.7],[301.95,376.87],[302.03,377.3],[302.08,377.76],[302.08,377.76]]],["street",[[244.95,377.85],[244.7,377.88],[244.47,377.92],[244.28,377.99],[244.16,378.0]]],["street",[[232.54,393.74],[232.3,394.22],[232.14,394.54]]],["street",[[259.83,379.58],[259.91,379.88],[259.9,380.38],[259.88,380.83],[259.93,380.95],[260.2,380.99],[260.41,381.04],[260.41,381.04]]],["main",[[259.11,379.39],[259.12,379.69],[259.17,379.88],[259.15,380.27],[259.05,380.73],[258.95,381.14],[258.95,381.14]]],["main",[[253.32,385.94],[252.94,386.08],[252.57,386.19],[252.34,386.26],[252.01,386.36],[251.67,386.39],[251.27,386.57],[251.09,386.65]]],["street",[[259.91,379.73],[260.29,379.71],[260.77,379.72],[260.85,379.75]]],["street",[[254.53,395.31],[254.16,395.72],[253.9,396.03],[253.64,396.31],[253.34,396.64],[253.03,396.97],[252.73,397.29],[252.44,397.59],[252.15,397.88],[251.87,398.16],[251.59,398.44],[251.24,398.75],[250.88,398.95],[250.41,399.3],[250.41,399.3]]],["highway",[[297.2,395.63],[296.93,395.95],[296.65,396.3],[296.33,396.71],[296.04,397.11],[295.74,397.37],[295.74,397.37]]],["highway",[[292.53,400.54],[292.34,401.03],[292.16,401.5],[291.96,401.82],[291.75,402.32],[291.54,402.83],[291.36,403.19],[291.27,403.45],[291.2,403.61],[291.12,403.74],[291.04,404.0],[290.83,404.47],[290.65,404.85],[290.45,405.31],[290.3,405.72],[290.15,406.13],[289.97,406.54],[289.83,406.82],[289.8,406.98],[289.7,407.16],[289.6,407.37],[289.47,407.73],[289.25,408.19],[289.09,408.55],[288.91,409.03],[288.77,409.41],[288.56,409.88],[288.38,410.28],[288.19,410.69],[288.02,411.13],[287.93,411.37],[287.74,411.77],[287.6,412.15],[287.43,412.54],[287.33,412.72]]],["highway",[[282.85,423.5],[282.76,423.92],[282.55,424.45],[282.46,424.84],[282.32,425.34],[282.2,425.73],[282.09,426.09],[281.96,426.5],[281.82,427.0],[281.72,427.43],[281.58,427.92],[281.51,428.04]]],["highway",[[280.84,429.85],[280.59,430.36],[280.52,430.61],[280.44,430.68]]],["street",[[170.07,382.47],[169.57,382.34],[168.99,382.27],[168.81,382.25]]],["street",[[154.91,391.09],[154.88,391.58],[154.76,392.02],[154.65,392.6],[154.6,393.09],[154.6,393.09]]],["street",[[152.61,397.32],[152.34,397.66],[152.08,398.0],[151.79,398.38],[151.79,398.38]]],["street",[[211.34,385.91],[211.66,386.14],[211.99,386.4],[212.3,386.58],[212.38,386.61]]],["street",[[250.63,388.27],[250.37,388.19],[249.99,388.26],[249.46,388.38],[248.91,388.44],[248.38,388.59],[248.01,388.69],[247.75,388.72],[247.75,388.72]]],["highway",[[239.65,395.86],[239.49,396.25],[239.31,396.7],[239.16,397.15],[239.12,397.4],[239.05,397.52],[239.02,397.55]]],["street",[[250.09,396.59],[250.17,397.08],[250.27,397.48],[250.31,397.74],[250.34,397.98],[250.41,398.22],[250.44,398.52],[250.46,398.71],[250.49,398.84],[250.47,399.12]]],["street",[[253.88,394.71],[253.83,394.95],[253.65,395.11],[253.23,395.32],[252.6,395.45],[252.02,395.66],[251.67,395.85],[251.54,395.73],[251.54,395.73]]],["highway",[[206.03,393.53],[206.32,393.79],[206.62,394.05],[206.91,394.32],[207.21,394.57],[207.5,394.83],[207.69,395.0]]],["highway",[[240.06,393.52],[239.76,393.77],[239.46,394.03],[239.11,394.3],[238.71,394.58],[238.46,394.73]]],["highway",[[238.27,395.13],[238.15,395.44],[237.96,395.6],[237.61,395.69],[237.61,395.69]]],["street",[[253.47,394.4],[252.91,394.55],[252.53,394.56]]],["street",[[255.16,395.97],[255.03,396.19],[254.76,396.52],[254.5,396.82],[254.25,397.11],[253.97,397.42],[253.7,397.72],[253.45,398.01],[253.17,398.31],[252.86,398.64],[252.61,398.89],[252.45,398.98],[252.29,398.97],[252.29,398.97]]],["highway",[[237.1,396.35],[236.7,396.48],[236.53,396.64],[236.44,396.75]]],["street",[[251.65,395.92],[251.39,396.24],[251.21,396.62],[251.27,396.81],[251.35,396.96],[251.38,397.44],[251.42,397.91],[251.62,398.3],[251.93,398.65],[252.21,399.0],[252.21,399.17],[252.21,399.17]]],["street",[[168.13,404.35],[168.1,404.59],[168.08,404.63],[168.11,404.77],[168.13,405.23],[168.13,405.41]]],["street",[[143.25,400.09],[142.82,400.34],[142.39,400.6],[141.97,400.87],[141.63,401.02],[141.34,401.19]]],["street",[[202.91,402.84],[202.59,402.91],[202.3,402.94],[202.13,402.94]]],["street",[[187.2,405.13],[186.83,405.23],[186.46,405.26]]],["street",[[180.22,407.88],[179.96,407.95],[179.68,408.05],[179.5,408.08],[179.19,408.22],[178.93,408.31],[178.54,408.42],[178.13,408.57],[178.0,408.61]]],["street",[[245.26,403.29],[244.88,403.62],[244.51,403.94],[244.18,404.23],[244.04,404.33]]],["highway",[[271.25,405.16],[271.04,405.37],[270.82,405.68],[270.77,405.83],[270.79,406.27],[270.79,406.27]]],["highway",[[272.24,408.27],[272.5,408.58],[272.75,408.89],[272.75,408.89]]],["highway",[[273.09,409.72],[273.19,409.94],[273.24,410.38],[273.29,410.54],[273.31,411.01],[273.31,411.53],[273.27,411.79],[273.24,412.2],[273.23,412.59],[273.21,412.97],[273.2,413.37],[273.18,413.78],[273.14,414.15],[273.13,414.61],[273.13,415.02],[273.13,415.42],[273.13,415.8],[273.14,416.17],[273.14,416.55],[273.14,416.93],[273.15,417.32],[273.15,417.71],[273.15,418.11],[273.16,418.5],[273.16,418.88],[273.17,419.26],[273.17,419.63],[273.18,420.01],[273.18,420.27]]],["highway",[[265.77,431.59],[265.36,431.6],[264.84,431.61],[264.84,431.61]]],["street",[[242.75,416.0],[243.14,416.0],[243.53,416.0],[243.91,416.0],[244.3,416.0],[244.43,416.0]]],["street",[[264.62,416.09],[264.23,416.1],[263.84,416.1],[263.71,416.1]]],["street",[[240.71,423.78],[240.49,424.12],[240.31,424.45],[240.27,424.57]]],["street",[[280.33,430.71],[280.17,430.63],[279.85,430.65],[279.34,430.9],[279.02,431.16],[278.95,431.33],[278.9,431.54],[278.7,431.97],[278.49,432.41],[278.29,432.96],[278.22,433.32],[278.12,433.53],[278.07,433.72],[277.9,434.07],[277.66,434.47],[277.44,434.92],[277.26,435.35],[277.06,435.8],[276.89,436.25],[276.85,436.56],[276.88,436.63]]],["highway",[[232.34,440.27],[232.36,440.76],[232.39,441.16],[232.39,441.16]]],["highway",[[280.33,430.71],[280.26,430.92],[280.23,431.15],[280.09,431.42],[279.98,431.68],[279.91,431.9],[279.79,432.09],[279.75,432.24],[279.66,432.45],[279.45,432.83],[279.19,433.41],[279.03,433.63],[278.93,433.87],[278.82,434.25],[278.58,434.68],[278.39,435.08],[278.22,435.47],[278.04,435.88],[277.84,436.27],[277.7,436.5],[277.66,436.64],[277.41,437.02],[277.23,437.41],[277.16,437.7],[277.02,437.89],[276.8,438.34],[276.57,438.7],[276.38,438.86],[276.38,438.86]]],["street",[[240.2,440.12],[240.76,439.93],[241.19,439.75],[241.55,439.59],[241.95,439.41],[242.09,439.35]]],["street",[[261.8,445.93],[262.12,446.2],[262.43,446.46],[262.63,446.63]]],["street",[[263.75,447.55],[264.09,447.83],[264.42,448.11],[264.75,448.4],[265.19,448.8],[265.32,448.89]]],["highway",[[234.76,447.41],[234.97,447.8],[235.06,447.98],[235.1,448.1],[235.21,448.28],[235.25,448.43],[235.4,448.76],[235.59,449.13],[235.66,449.25]]],["highway",[[236.16,450.41],[236.34,450.78],[236.53,451.16],[236.69,451.52],[236.85,451.95],[237.09,452.44],[237.34,452.91],[237.55,453.41],[237.75,453.85],[237.92,454.22],[238.11,454.62],[238.29,455.01],[238.46,455.37],[238.64,455.73],[238.81,456.07],[238.97,456.42],[239.15,456.83],[239.32,457.21],[239.54,457.76],[239.54,457.76]]],["highway",[[240.48,459.78],[240.66,460.14],[240.84,460.5],[241.01,460.86],[241.07,460.98]]],["highway",[[264.46,454.51],[264.18,454.66],[263.89,454.91],[263.67,455.12],[263.57,455.27],[263.55,455.42],[263.41,455.63],[263.13,455.96],[262.81,456.28],[262.68,456.34],[262.63,456.44],[262.53,456.61]]],["highway",[[259.91,459.74],[259.55,460.16],[259.26,460.4],[259.19,460.52],[259.06,460.72],[258.74,461.1],[258.46,461.41],[258.15,461.76],[257.85,462.09],[257.54,462.44],[257.2,462.87],[257.06,463.09],[256.81,463.29],[256.68,463.55],[256.56,463.72],[256.44,463.78],[256.36,463.93],[256.1,464.17],[255.91,464.38],[255.8,464.57],[255.52,464.87],[255.44,465.05],[255.39,465.2],[255.24,465.38],[254.94,465.71],[254.63,466.08],[254.37,466.4],[254.13,466.71],[253.88,467.03],[253.63,467.35],[253.54,467.46]]],["highway",[[200.6,519.52],[200.28,519.73],[199.95,519.94],[199.63,520.14],[199.31,520.34],[198.99,520.54],[198.56,520.78],[198.16,521.02],[197.84,521.23],[197.48,521.46],[197.15,521.67],[196.74,521.92],[196.39,522.13],[196.02,522.31],[195.82,522.41],[195.4,522.7],[195.06,522.9],[194.68,523.12],[194.29,523.34],[193.91,523.56],[193.57,523.75],[193.22,523.95],[192.88,524.14],[192.53,524.34],[192.19,524.53],[191.86,524.73],[191.53,524.93],[191.08,525.22],[190.7,525.46],[190.18,525.74],[189.98,525.81],[189.82,525.91],[189.53,526.11],[189.08,526.34],[188.61,526.65],[188.16,526.91],[187.81,527.08],[187.59,527.25],[187.2,527.46],[186.81,527.66],[186.43,527.88],[186.13,528.09],[185.78,528.28],[185.43,528.47],[185.05,528.72],[184.73,528.91],[184.39,529.11],[184.16,529.24]]],["main",[[123.24,521.5],[123.63,521.51],[123.91,521.54],[124.17,521.56],[124.54,521.57],[124.64,521.61],[124.8,521.61]]],["highway",[[125.03,521.58],[125.31,521.52],[125.77,521.57],[126.07,521.72],[126.19,521.87],[126.19,521.87]]],["highway",[[125.03,521.58],[125.17,521.88],[125.37,521.98],[125.77,522.04],[126.07,522.02],[126.23,521.95],[126.49,521.95],[126.97,522.07],[127.11,522.12]]],["highway",[[128.0,522.36],[128.21,522.26],[128.38,522.26],[128.8,522.37],[129.13,522.62],[129.18,522.74]]],["highway",[[128.0,522.36],[128.18,522.64],[128.41,522.79],[128.71,522.89],[129.03,522.9],[129.03,522.9]]],["main",[[129.22,522.86],[129.66,522.91],[130.06,523.04],[130.44,523.17],[130.81,523.3],[130.81,523.3]]],["highway",[[132.22,523.86],[132.08,523.51],[131.91,523.44],[131.8,523.36],[131.39,523.33],[131.09,523.34]]],["highway",[[131.22,523.38],[131.32,523.61],[131.58,523.82],[131.9,523.91],[132.18,523.89],[132.37,523.83],[132.47,523.86],[132.91,523.84],[133.28,523.91],[133.43,524.08],[133.46,524.15]]],["highway",[[132.72,523.88],[132.9,524.24],[133.07,524.3],[133.45,524.27],[133.86,524.34],[134.29,524.46],[134.69,524.58],[135.06,524.7],[135.44,524.83],[135.56,524.87]]],["main",[[135.69,524.91],[136.13,525.09],[136.68,525.23],[137.05,525.37],[137.48,525.52],[137.96,525.67],[138.36,525.79],[138.76,525.91],[139.16,526.05],[139.65,526.24],[139.95,526.31],[140.23,526.43],[140.66,526.57],[141.05,526.67],[141.18,526.71]]],["highway",[[141.31,526.74],[141.7,526.71],[142.07,526.72],[142.27,526.91],[142.63,527.38],[143.08,527.62],[143.41,527.65],[143.59,527.59],[143.67,527.58]]],["highway",[[141.31,526.74],[141.56,527.04],[142.02,527.25],[142.32,527.24],[142.51,527.12],[142.71,527.02],[143.05,527.07],[143.36,527.22],[143.53,527.43],[143.53,527.43]]],["main",[[143.81,527.59],[144.4,527.75],[144.91,527.94],[145.35,528.11],[145.78,528.25],[146.03,528.3],[146.48,528.48],[146.99,528.64],[147.47,528.78],[147.47,528.78]]]];
// GTADB.ORG and contributors (CC BY 4.0). Selected, quantized meshes from
// https://github.com/rolux/gtadb.org/tree/main/leonida/data (buildings.json and wireframes.json).
// Game metres east/north -> local map units. Height values remain community estimates.
const cityStyle={sea:'#168ca5',shallow:'#38aaba',land:'#c0d0c6',urban:'#bcc5c7',park:'#49a573',sand:'#e7dbb8',paved:'#a1b2ba',building:'#92acc6',edge:'#3792a6',curb:'#95a2a6',minor:'#e8eaeb',street:'#faf9f5',main:'#fffdf9',highway:'#ffefbb',rail:'#5f748a'};
// Tono con que las teselas fijadas de GTADB dibujan cada modelo, medido dentro de su
// contorno. Describe el color del mapa. No demuestra que se pueda entrar.
const tone65={
 dark:new Set('L438 L118 L184 L182 L205 L211 L188 L206 L189 L9 L10 L179 L181 L196 L487 L8 L2 L4 L1 L472 L5291 L1977 L285 L806 L833 L3422 L4792 L3819 L3821 L3820 L3579 L119 L122 L705 L121 L227 L524 L1539 L461 L228 L229 L458 L221 L223 L209 L222 L462 L226 L383 L526 L210 L241 L232 L236 L240 L242 L442 L430 L330 L345 L1067 L917 L918 L3814 L569 L224'.split(' ')),
 light:new Set('L382 L70 L187 L191 L3031 L400 L3789 L822 L61 L523 L208 L131 L225 L1735 L509 L127 L609 L262 L4000 L1778'.split(' '))
};
let models60,covered60;
function build60(){
 if(models60)return;
 models60=meshInfo.map(([id,x,y,z,n,nt,x0,x1,y0,y1,z1])=>{
  const path=new Path2D();
  for(const line of outlines[id]){
   path.moveTo(...line[0]);for(const pt of line)path.lineTo(...pt);path.closePath()
  }
  return {id,a:310+(x+x0/50)/32,b:306-(y+y1/50)/32,c:310+(x+x1/50)/32,d:306-(y+y0/50)/32,peak:Math.max(0,Math.fround((z+z1/50)/32)),v:null,ix:null,path,tone:tone65.dark.has(id)?'dark':tone65.light.has(id)?'light':'',proj:null}
 });
 const ctx=document.createElement('canvas').getContext('2d');
 covered60=new Set(features.building.filter(f=>models60.some(m=>{
  if(f.a>m.c||f.b>m.d||f.c<m.a||f.d<m.b)return false;
  if(ctx.isPointInPath(m.path,(f.a+f.c)/2,(f.b+f.d)/2,'evenodd'))return true;
  const pts=f.walls[0];return pts.filter(([x,y])=>ctx.isPointInPath(m.path,x,y)).length>pts.length*.45
 })))
}
// Las mallas llegan aparte, al quedar libre el teléfono o al pedir el 3D, y se descodifican al abrirlo.
let bajada7=null;
function mallas7(){
 return bajada7||=window.meshData?Promise.resolve():new Promise((ok,no)=>{
  const s=document.createElement('script');s.src='mallas.js?v=8.3.0';s.onload=()=>window.meshData?ok():no(Error('mallas'));s.onerror=()=>{s.remove();no(Error('mallas'))};document.head.append(s)
 }).catch(e=>{bajada7=null;throw e})
}
function armar7(){
 build60();if(models60[0].v)return;
 const val=new Uint8Array(128),last=[0,0,0],data=window.meshData;[...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'].forEach((c,i)=>val[c.charCodeAt()]=i);
 const step=()=>{let v=0,s=0,c;do{c=val[data.charCodeAt(at++)];v|=(c&31)<<s;s+=5}while(c>31);return v&1?-(v+1>>1):v>>1},next=i=>last[i]+=step();
 let at=0;
 meshInfo.forEach(([,x,y,z,n,nt],k)=>{
  const v=new Float32Array(3*n),ix=new Uint16Array(nt);last.fill(0);
  for(let i=0;i<v.length;i+=3){v[i]=310+(x+next(0)/50)/32;v[i+1]=306-(y+next(1)/50)/32;v[i+2]=(z+next(2)/50)/32}
  last.fill(0);for(let j=0;j<nt;j++){const q=j%3;ix[j]=last[q]=(q?last[q-1]:last[0])+step()}
  Object.assign(models60[k],{v,ix,proj:new Float32Array(v.length)})
 });
 window.meshData=' '
}
addEventListener('load',()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>mallas7().catch(()=>{})),2500));
// Reject offscreen bridges before walking the original points.
const bridgeBounds63=spans.map(([kind,pts])=>{
 let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;
 for(const [x,y] of pts){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
 return {kind,pts,a,b,c,d}
});
function crossings60(g,s,p,visible){
 if(s<14)return;
 g.save();g.lineJoin='round';g.lineCap='round';
 for(const bridge of bridgeBounds63){
  if(!visible(bridge))continue;
  const {kind,pts}=bridge;
  if(!pts.some(([x,y])=>visible({a:x,b:y,c:x,d:y})))continue;
  const width=kind==='highway'?Math.min(10,s*.21+2):kind==='main'?Math.min(8,s*.14+1.2):Math.min(5,s*.07+1);
  g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);
  g.save();g.translate(.042,.074);g.lineWidth=(width+2)/s;g.strokeStyle='#14283766';g.stroke();g.restore();
  g.lineWidth=(width+1.6)/s;g.strokeStyle=p.curb;g.stroke();g.lineWidth=width/s;g.strokeStyle=p[kind];g.stroke();
  if(kind==='highway'&&s>=28){g.save();g.setLineDash([.16,.13]);g.lineWidth=.85/s;g.strokeStyle=p.curb;g.stroke();g.restore()}
 }
 g.restore()
}
const ground60=layer.paintGround;
layer.paintGround=function(g,s,z,p,visible,flat=this.showBuildings!==false){
 if(flat&&z>=2){
  build60();ground60.call(this,g,s,z,p,visible,false);
  const blue=blue65.palette(p);
  g.save();g.lineWidth=.7/s;g.fillStyle=blue?blue.light:p===cityStyle?p.building:['#c8ac92','#6a89a7','#d48fae','#777781'][theme];g.strokeStyle=blue?blue.edge:p===cityStyle?'#647f9a':p.curb;
  for(const f of features.building)if(visible(f)&&!covered60.has(f)){g.fill(f.path,'evenodd');if(z>=4)g.stroke(f.path)}
  if(p===cityStyle&&!blue)g.fillStyle='#7899ba';
  for(const f of models60)if(visible(f)){if(blue)g.fillStyle=blue[f.tone||'light'];g.fill(f.path);if(blue&&z>=4)g.stroke(f.path)}
  g.restore()
 }else ground60.call(this,g,s,z,p,visible,flat);
 if(z>=0)crossings60(g,s,p,visible)
};

// Intensidad del azul. Guarda solo un nombre de nivel en este dispositivo.
const blue65=(()=>{
 const storage=key+'-blue',names=['Original','Realzado','Fuerte'];let name='Realzado',saved=true;
 try{const q=localStorage.getItem(storage);if(names.includes(q))name=q}catch{}
 // [azul profundo, azul claro, borde] para Game Style, noche, Leonida Sunset y OLED.
 const colors={
  Realzado:[['#5a72a8','#aabbd9','#33467a'],['#2f6fc4','#76869f','#0a1a2e'],['#2f62b8','#a493b4','#14193a'],['#2a68bd','#6a7588','#081626']],
  Fuerte:[['#2f5a96','#a6bddf','#15345f'],['#1f7bf0','#8494ae','#061325'],['#1c5ad8','#b39fc0','#0d1233'],['#1674f0','#717d92','#030d1b']]
 };
 const parts=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const mix=(a,b,t)=>'#'+parts(a).map((v,i)=>Math.round(v+(parts(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
 const cache=new Map();
 function index(p){return p===cityStyle?0:Math.max(0,styles.indexOf(p))}
 function palette(p,level=name){
  const row=colors[level]?.[index(p)];if(!row)return null;
  const id=level+index(p);
  if(!cache.has(id)){
   const [dark,light,edge]=row;
   // Una tabla por clase. La luz del plano solo aclara u oscurece un poco su propio color,
   // así la sombra de un techo claro nunca llega al azul de los entrables.
   const table=(base,at,soft,low)=>{
    const c=parts(base),e=parts(edge),out=new Uint8ClampedArray(768);
    for(let l=0;l<256;l++){
     const d=l-at,k=1+Math.sign(d)*Math.max(0,Math.abs(d)-2.5)*soft,t=Math.min(1,Math.max(0,(low-l)/26))*.62;
     for(let i=0;i<3;i++)out[3*l+i]=c[i]*Math.min(1.16,Math.max(.62,k))*(1-t)+e[i]*t
    }
    return out
   };
   const lut=[null,table(dark,165,.0095,142),table(light,185,.0052,132)],rim=mix(light,edge,.42);
   cache.set(id,{id,dark,light,edge,rim,lut,
    // Sombras y luces de las mallas, y bloques ilustrativos.
    towers:{dark:[mix(edge,dark,.5),mix(dark,light,.52)],light:[mix(light,edge,.42),mix(light,'#ffffff',.22)]},
    block:{roof:light,light:mix(light,edge,.24),dark:mix(light,edge,.42),edge:rim}})
  }
  return cache.get(id)
 }
 function set(q){
  if(!names.includes(q)||q===name)return;name=q;
  try{localStorage.setItem(storage,name);saved=true}catch{saved=false}
  layer.redraw();window.dispatchEvent(new Event('blue65'))
 }
 // Muestra fija: suelo, calle, agua, un techo oscuro y otro claro.
 function preview(){
  const p=styles[theme],b=palette(p)||{dark:p===cityStyle?'#97a7be':p.building,light:p===cityStyle?'#aebbcc':p.building,edge:p===cityStyle?'#7f92ae':p.curb};
  const raw=p===cityStyle,ground=raw?'#9da5ad':p.urban,road=raw?'#d1d1da':p.street,sea=raw?'#4ca4bd':p.sea;
  return '<svg viewBox="0 0 300 84" role="img" aria-label="Vista previa del nivel '+name+'"><path fill="'+ground+'" d="M0 0h300v84H0z"/><path fill="'+road+'" d="M0 60h300v10H0zM138 0h10v84h-10z"/><path fill="'+sea+'" d="M246 0h54v84h-40z"/><g stroke="'+b.edge+'" stroke-width="1.4" stroke-linejoin="round"><path fill="'+b.dark+'" d="M18 12h54v12h20v26H18z"/><path fill="none" d="M28 21h34v18H28z"/><path fill="'+b.light+'" d="M164 10h58v38h-58z"/><path fill="none" d="M174 19h20v19h-20z"/></g></svg>'
 }
 function picker(){
  const wrap=el('section','','quality62 blue65'),group=el('div','','qualityOptions62'),view=el('div','','bluePreview65'),info=el('p','');
  wrap.append(el('h3','Intensidad del azul'),group,view);
  group.setAttribute('role','group');group.setAttribute('aria-label','Intensidad del azul');info.setAttribute('aria-live','polite');
  const refresh=()=>{
   for(const b of group.children)b.setAttribute('aria-pressed',b.textContent===name);
   view.innerHTML=preview();reset.disabled=name==='Realzado';
   info.textContent=(name==='Original'?'Colores del mapa sin cambios.':name==='Realzado'?'Azul profundo con borde definido. Nivel recomendado.':'Máximo contraste para pantallas al sol.')+(saved?'':' No se pudo guardar esta preferencia.')
  };
  for(const q of names)btn(q,()=>{set(q);refresh()},group,'');
  const row=el('div','','blueRow65');wrap.append(row);row.append(info);
  const reset=btn('Restablecer',()=>{set('Realzado');refresh()},row,'');reset.setAttribute('aria-label','Restablecer la intensidad del azul');
  wrap.append(el('p','Azul intenso: edificios que el mapa del juego dibuja como entrables. Azul claro: el resto. Se deduce de la imagen, así que puede haber errores.'),
   el('p',entries65.size?'Entrada confirmada · '+entries65.size+' con borde turquesa.':'Entrada confirmada · Ninguna. Aún no hay una fuente que la vincule con un edificio concreto.','entry65'));
  wrap.refresh=refresh;refresh();return wrap
 }
 return {get level(){return name},palette,set,picker}
})();
// Entradas verificadas por ID estable. Nada se deduce del color, de un POI ni de un helipuerto.
const footprintId65=f=>'F'+((f.a+f.c)/2).toFixed(2)+','+((f.b+f.d)/2).toFixed(2);
const entries65=(()=>{
 const out=new Map(),rows=typeof entradasVerificadas==='undefined'||!Array.isArray(entradasVerificadas)?[]:entradasVerificadas;
 if(!rows.length)return out;
 const ids=new Set([...meshInfo.map(m=>m[0]),...features.building.map(footprintId65)]);
 for(const r of rows){
  let ok=ids.has(r?.id)&&/^\d{4}-\d\d-\d\d$/.test(r.fecha)&&typeof r.evidencia==='string'&&r.evidencia.trim().length>=20;
  try{ok=ok&&new URL(r.fuente).protocol==='https:'}catch{ok=false}
  if(ok)out.set(r.id,r);else console.warn('Entrada sin procedencia válida, ignorada:',r?.id)
 }
 return out
})();
function idEdificio65(x,y){
 build60();const g=document.createElement('canvas').getContext('2d');
 const m=models60.find(f=>g.isPointInPath(f.path,x,y,'evenodd'));if(m)return m.id;
 const f=features.building.find(f=>g.isPointInPath(f.path,x,y,'evenodd'));return f?footprintId65(f):null
}
function verified65(){
 if(!entries65.size)return [];
 build60();return [...models60.filter(m=>entries65.has(m.id)),...features.building.filter(f=>entries65.has(footprintId65(f)))]
}
const accent65='#19e0c6';
// GTADB.ORG and contributors, CC BY 4.0. Pinned day tiles, reprojected,
// recolored and processed locally for approximate roof relief.
// Quality is local to this browser, independent of cloud saves and map visibility.
const quality62=(()=>{
 const profiles={
  Low:{bias:-1,max:4,tiles:20,dpi:1,pixels:850000,mesh:360000,moving:170000,scale:.85,desc:'Prioriza la fluidez y reduce la descarga de mapas.'},
  Mid:{bias:0,max:5,tiles:48,dpi:2,pixels:2400000,mesh:1100000,moving:360000,scale:1,desc:'Equilibrio entre detalle y rendimiento.'},
  High:{bias:1,max:6,tiles:96,dpi:3,pixels:6000000,mesh:3100000,moving:900000,scale:1.5,desc:'Mayor nitidez en edificios y techos. Usa más datos y batería.'}
 };
 const nombres={Low:'Calidad baja',Mid:'Calidad media',High:'Calidad alta'},giro={Low:-55,Mid:0,High:55};
 // Velocímetro: la aguja sube con la calidad.
 const reloj=q=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4.500 18a9 9 0 1 1 15 0"/><path d="M12 14V7.500" transform="rotate('+giro[q]+' 12 14)"/><circle cx="12" cy="14" r="1.300" fill="currentColor"/></svg>';
 const storage=key+'-quality';let name='Mid',saved=true;
 try{const q=localStorage.getItem(storage);if(Object.hasOwn(profiles,q))name=q}catch{}
 function set(q){
  if(!Object.hasOwn(profiles,q)||q===name)return;
  name=q;
  try{localStorage.setItem(storage,name);saved=true}catch{saved=false}
  if(!$('orbitView')?.open)layer.redraw();
  window.dispatchEvent(new Event('quality62'))
 }
 function picker(){
  const wrap=el('section','','quality62'),group=el('div','','qualityOptions62'),info=el('p','');
  wrap.append(el('h3','Calidad gráfica · 2D y 3D'),group,info);
  group.setAttribute('role','group');group.setAttribute('aria-label','Calidad gráfica');info.setAttribute('aria-live','polite');
  const refresh=()=>{
   for(const b of group.children)b.setAttribute('aria-pressed',b.dataset.q===name);
   info.textContent=profiles[name].desc+(!saved?' No se pudo guardar esta preferencia.':name==='High'&&(!layer.detail||!layer.showBuildings)?' Activa ambas capas de edificios en Apariencia para ver todo el detalle.':'')
  };
  for(const q of Object.keys(profiles)){const b=btn('',()=>{set(q);refresh()},group,'calidad7');b.dataset.q=q;b.innerHTML=reloj(q);b.append(el('span',nombres[q]))}
  wrap.refresh=refresh;refresh();return wrap
 }
 return {get mode(){return name},get spec(){return profiles[name]},get options(){return Object.keys(profiles)},nombre:q=>nombres[q],reloj,set,picker}
})();

// Motor 3D: automático por defecto. ?motor=gpu o ?motor=canvas lo fuerza en una visita.
const engine65=(()=>{
 const storage=key+'-engine';let mode='auto';
 try{if(localStorage.getItem(storage)==='canvas')mode='canvas'}catch{}
 const asked=new URLSearchParams(location.search).get('motor');if(['gpu','canvas'].includes(asked))mode=asked;
 return {get mode(){return mode},set(v){mode=v;try{localStorage.setItem(storage,v)}catch{}window.dispatchEvent(new Event('engine65'))}}
})();

const atlas61=(()=>{
 const root='https://raw.githubusercontent.com/rolux/gtadb.org/bc04e5508f52104bdf5a3a741f55aefef20243de/maps/tiles/6/day/';
 const loaded=new Map(),pending=new Map(),failed=new Map(),queue=[];
 const cache=window.caches?caches.open('my-leonida-'+location.pathname.replace(/index.html$/,'')+'-tiles-bc04e55').catch(()=>null):Promise.resolve(null);
 let active=0,writes=0;
 async function fetchImage(path){
  const url=root+path,storage=await cache;
  let res=storage&&await storage.match(url).catch(()=>null);
  if(!res){
   const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),12000);
   try{res=await fetch(url,{signal:abort.signal,credentials:'omit',referrerPolicy:'no-referrer'})}finally{clearTimeout(timer)}
   if(!res.ok||!res.headers.get('content-type')?.startsWith('image/'))throw Error('No tile');
   if(storage)storage.put(url,res.clone()).then(async()=>{
    if(++writes%32===1){const keys=await storage.keys();for(const k of keys.slice(0,Math.max(0,keys.length-420)))await storage.delete(k)}
   }).catch(()=>{})
  }
  const blob=await res.blob();
  if(window.createImageBitmap)return createImageBitmap(blob);
  const image=new Image();image.src=URL.createObjectURL(blob);
  try{await image.decode();return image}finally{URL.revokeObjectURL(image.src)}
 }
 // Keep recently displayed tiles hot within the same memory budget.
 function touch63(path){
  const entry=loaded.get(path);
  if(entry){loaded.delete(path);loaded.set(path,entry)}
  return entry
 }
 function pump(){
  while(active<10&&queue.length){
   const job=queue.shift();active++;
   fetchImage(job.path).then(img=>{
    const entry={img,zoom:+job.path[0],path:job.path};
    if(loaded.size>=210)loaded.delete(loaded.keys().next().value);
    loaded.set(job.path,entry);job.resolve(entry)
   }).catch(()=>{failed.set(job.path,Date.now()+4000);job.resolve(null)}).finally(()=>{pending.delete(job.path);active--;pump()})
  }
 }
 // Una tesela está lista cuando sus vecinas también llegaron (o fallaron).
 const beside65=(path,x,y)=>{const [z,Y,X]=path.split('/')[1].replace('.jpg','').split(',').map(Number),size=256/2**z,b=Y+y,a=X+x;return (b+1)*size<=206||b*size>=206+H||(a+1)*size<=202||a*size>=202+W?'':z+'/'+z+','+b+','+a+'.jpg'};
 function raw65(path,first=false){
  if(loaded.has(path))return Promise.resolve(touch63(path));
  if(failed.get(path)>Date.now())return Promise.resolve(null);
  if(!pending.has(path)){
   if(queue.length>240){const old=queue.shift();pending.delete(old.path);old.resolve(null)}
   const promise=new Promise(resolve=>{const job={path,resolve};if(first)queue.unshift(job);else queue.push(job)});pending.set(path,promise);pump()
  }
  return pending.get(path)
 }
 const full65=new Map();
 function get(path,first=false){
  if(loaded.get(path)?.ready)return Promise.resolve(touch63(path));
  if(!full65.has(path))full65.set(path,(async()=>{
   const e=await raw65(path,first);if(!e)return null;
   const near=[];for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const p=(x||y)&&beside65(path,x,y);if(p)near.push(raw65(p,first))}
   await Promise.race([Promise.all(near),new Promise(r=>setTimeout(r,6000))]);await read65(e);e.ready=true;return e
  })().finally(()=>full65.delete(path)));
  return full65.get(path)
 }
 function canvas(){const c=document.createElement('canvas');c.width=c.height=256;return c}
 // Lienzo de lectura único. Cada tesela se lee desde la imagen intacta, nunca recoloreada.
 let reader65;
 function pixels65(entry){
  reader65||=canvas().getContext('2d',{willReadFrequently:true});
  reader65.drawImage(entry.img,0,0);return reader65.getImageData(0,0,256,256)
 }
 // Lectura de edificios. Trabaja con 32 píxeles de margen de las teselas vecinas para que
 // una huella cortada por la rejilla salga igual a los dos lados.
 const N=320,M=32,NN=N*N;let wide65;
 function sample65(entry){
  if(!wide65){const c=document.createElement('canvas');c.width=c.height=N;wide65=c.getContext('2d',{willReadFrequently:true})}
  const g=wide65,im=entry.img;
  for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){
   const near=x||y?loaded.get(beside65(entry.path,x,y))?.img:im;
   if(near)g.drawImage(near,M+256*x,M+256*y);
   else g.drawImage(im,x>0?255:0,y>0?255:0,x?1:256,y?1:256,x<0?0:x>0?M+256:M,y<0?0:y>0?M+256:M,x?M:256,y?M:256)
  }
  return g.getImageData(0,0,N,N).data
 }
 const keep65=(entry,out)=>{entry.cls=out.cls;entry.cover=out.cover;entry.loops=out.loops;return entry.cls};
 function classes65(entry){return entry.cls||keep65(entry,buildings65(sample65(entry),entry.zoom||6))}
 // La misma lectura en otro hilo, para que acercar o arrastrar no se trabe. Si el navegador
 // no lo permite, classes65 la hace aquí con idéntico resultado.
 let worker67;const asks65=new Map();
 function off65(){worker67?.terminate();worker67=null;for(const f of asks65.values())f(null);asks65.clear()}
 function read65(entry){
  if(entry.cls||worker67===null)return Promise.resolve();
  if(worker67===undefined)try{
   const code='const N=320,M=32,NN=N*N,mark65=new Uint8Array(NN),ok65='+ok65+',area65='+area65+';'+[buildings65,grow65,shrink65,building65,field65,box65,loops65,casa7,straight65].join('\n')+';onmessage=e=>{const o=buildings65(new Uint8ClampedArray(e.data.v),e.data.zoom);postMessage({id:e.data.id,o},[o.cls.buffer,o.cover.buffer])}';
   const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));worker67=new Worker(url);
   worker67.onmessage=e=>{asks65.get(e.data.id)?.(e.data.o);asks65.delete(e.data.id)};worker67.onerror=off65
  }catch{worker67=null;return Promise.resolve()}
  return new Promise(done=>{
   const id=entry.path,v=sample65(entry),end=o=>{clearTimeout(late);asks65.delete(id);if(o&&!entry.cls)keep65(entry,o);done()},late=setTimeout(()=>end(null),8000);
   asks65.set(id,end);worker67.postMessage({id,v:v.buffer,zoom:entry.zoom||6},[v.buffer])
  })
 }
 // cls: 1 entrable, 2 no entrable. El agua tiene mucho más azul que rojo y queda fuera,
 // igual que el suelo gris, las calles, los parques y los iconos casi blancos.
 const ok65=(i,k)=>k>=0&&k<NN&&Math.abs(k%N-i%N)<=2;
 function buildings65(v,zoom){
  const m=new Uint8Array(NN),raw=new Uint8Array(NN),L=new Float32Array(NN),around=[-N-1,-N,1-N,-1,1,N-1,N,N+1],cross=[-N,N,-1,1];
  for(let i=0,j=0;i<NN;i++,j+=4){
   const r=v[j],g=v[j+1],b=v[j+2],d=b-r,e=g-r,f=b-g;L[i]=.299*r+.587*g+.114*b;
   if(d>=25&&d<=74&&e>=5&&e<=30&&f>=13&&r>=78&&r<=184)raw[i]=1;
   else if(d>=19&&d<=74&&e>=3&&e<=30&&f>=10&&r>=78&&r<=196||d>=9&&d<26&&e>=2&&r>=168&&r<=188)raw[i]=9
  }
  const near=(q,i,v)=>{let n=0;for(const o of around){const k=i+o;if(ok65(i,k)&&(v?q[k]===v:q[k]))n++}return n};
  for(let i=0;i<NN;i++)if(raw[i]===1&&near(raw,i,1)>=5)m[i]=1;
  for(let pass=0;pass<2;pass++){const add=[];for(let i=0;i<NN;i++)if(raw[i]&&!m[i]&&near(m,i)>=3)add.push(i);for(const i of add)m[i]=1}
  const viejo=m.slice();
  // La cara al sol es gris azulado muy claro. Se añade solo si está pegada a un techo ya reconocido, y crece hasta su borde.
  const sol=i=>{const j=4*i,r=v[j],g=v[j+1],b=v[j+2];return r>=170&&r<=202&&b-r>=15&&b-r<=32&&g-r>=5&&g-r<=17&&b-g>=6&&b-g<=20};
  let borde=[];for(let i=0;i<NN;i++)if(!m[i]&&sol(i)&&near(m,i)>=2)borde.push(i);
  for(const i of borde)m[i]=1;
  while(borde.length){const sig=[];for(const i of borde)for(const o of cross){const k=i+o;if(ok65(i,k)&&!m[k]&&sol(k)&&near(m,k)>=2){m[k]=1;sig.push(k)}}borde=sig}
  // Componentes: fuera motas, orillas y bandas estrechas pegadas a la calzada.
  const seen=new Uint8Array(NN),stack=[],groups=[];
  for(let first=0;first<NN;first++){
   if(!m[first]||seen[first])continue;
   const list=[];stack.push(first);seen[first]=1;let edge=0,water=0,road=0,border=false;
   while(stack.length){
    const i=stack.pop(),x=i%N;list.push(i);if(x===0||x===N-1||i<N||i>=NN-N)border=true;
    for(const o of cross){
     const k=i+o;if(!ok65(i,k))continue;if(m[k]){if(!seen[k]){seen[k]=1;stack.push(k)}continue}
     edge++;const q=k+2*o,J=4*(ok65(k,q)?q:k),r=v[J],g=v[J+1],b=v[J+2];if(b-r>66&&g-r>30)water++;else if(r>184)road++
    }
   }
   const n=list.length,thin=edge*edge/n;
   if(n<(zoom>=6?26:zoom===5?12:6)&&!(border&&n>9)||n<130&&water>.22*edge||thin>30&&road+water>.4*edge){for(const i of list)m[i]=0;continue}
   groups.push(list)
  }
  // Borde fino: compara cada píxel dudoso con el techo y el suelo que tiene cerca. El JPG
  // guarda el color a media resolución, así que manda la luz cuando hay contraste.
  const cover=new Uint8Array(NN),far=grow65(m,3,N),deep=shrink65(m,2,N),core=shrink65(m,1,N);
  for(let i=0;i<NN;i++){
   if(!far[i])continue;if(deep[i]){cover[i]=255;continue}
   const x=i%N,y=i/N|0,j=4*i;if(!m[i]&&v[j+2]-v[j]>74&&v[j+1]-v[j]>32)continue;
   let ar=0,ag=0,ab=0,an=0,gr=0,gg=0,gb=0,gn=0,mr=0,mg=0,mb=0,mn=0;
   for(let Y=Math.max(0,y-5);Y<=Math.min(N-1,y+5);Y++)for(let X=Math.max(0,x-5);X<=Math.min(N-1,x+5);X++){
    const k=Y*N+X,q=4*k,d=(X-x)*(X-x)+(Y-y)*(Y-y),w=1/(1+d*d);
    if(core[k]){ar+=w*v[q];ag+=w*v[q+1];ab+=w*v[q+2];an+=w}else if(m[k]){mr+=w*v[q];mg+=w*v[q+1];mb+=w*v[q+2];mn+=w}else if(!far[k]){gr+=w*v[q];gg+=w*v[q+1];gb+=w*v[q+2];gn+=w}
   }
   if(!an){ar=mr;ag=mg;ab=mb;an=mn}
   if(!an||!gn){cover[i]=m[i]?255:0;continue}
   const u=ar/an-gr/gn,w=ag/an-gg/gn,z=ab/an-gb/gn,l=.299*u+.587*w+.114*z,lg=(.299*gr+.587*gg+.114*gb)/gn,n=u*u+w*w+z*z;
   let a=Math.abs(l)>9?(L[i]-lg)/l:n<60?(m[i]?1:0):((v[j]-gr/gn)*u+(v[j+1]-gg/gn)*w+(v[j+2]-gb/gn)*z)/n;
   a=Math.min(1,Math.max(0,a));if(!m[i]&&a>=.5&&!near(m,i))a=.49;cover[i]=Math.round(255*a)
  }
  for(const list of groups)building65(list,m,v,L,zoom,viejo);
  for(let pass=0;pass<3;pass++){const edits=[];for(let i=0;i<NN;i++)if(!m[i]&&cover[i]>127){const a=near(m,i,1),b=near(m,i,2);if(a||b)edits.push(i,a>b?1:2)}for(let q=0;q<edits.length;q+=2)m[edits[q]]=edits[q+1]}
  for(let i=0;i<NN;i++)if(!m[i]&&cover[i]>127)cover[i]=120;else if(m[i]&&cover[i]<90)m[i]=0;
  const loops=loops65(field65(m,cover),m),crop=a=>{const o=new Uint8Array(65536);for(let y=0;y<256;y++)o.set(a.subarray((y+M)*N+M,(y+M)*N+M+256),y*256);return o};
  return {cls:crop(m),cover:crop(cover),loops}
 }
 function grow65(set,n,W=256){let a=set;const T=set.length;for(let k=0;k<n;k++){const b=a.slice();for(let i=0;i<T;i++)if(!a[i]){const x=i%W;if(x&&a[i-1]||x<W-1&&a[i+1]||a[i-W]||a[i+W])b[i]=1}a=b}return a}
 // Igual que grow65 cuando son muchos pasos, pero visita cada píxel una sola vez.
 const cola65=new Int32Array(65536);
 function ancho65(set,n){
  const o=set.slice(),Q=cola65,W=256,T=65536,F=T-W;let end=0;
  for(let y=0,i=0;y<W;y++)for(let x=0;x<W;x++,i++)if(!set[i]&&(x&&set[i-1]||x<255&&set[i+1]||set[i-W]||set[i+W])){o[i]=1;Q[end++]=i}
  for(let k=1,q=0;k<n&&q<end;k++)for(const stop=end;q<stop;q++){
   const i=Q[q],x=i&255;
   if(x&&!o[i-1]){o[i-1]=1;Q[end++]=i-1}if(x<255&&!o[i+1]){o[i+1]=1;Q[end++]=i+1}
   if(i>=W&&!o[i-W]){o[i-W]=1;Q[end++]=i-W}if(i<F&&!o[i+W]){o[i+W]=1;Q[end++]=i+W}
  }
  return o
 }
 function shrink65(set,n,W){let a=set;const T=set.length;for(let k=0;k<n;k++){const b=a.slice();for(let i=0;i<T;i++)if(a[i]){const x=i%W;if(x&&!a[i-1]||x<W-1&&!a[i+1]||i>=W&&!a[i-W]||i<T-W&&!a[i+W])b[i]=0}a=b}return a}
 // Decide por edificio, no por píxel. En la imagen, el lado en sombra de un techo claro
 // tiene casi el mismo color que un edificio entrable. Un entrable no tiene caras claras, o
 // es una zona lisa y amplia con el azul exacto del mapa unida a un edificio claro.
 const mark65=new Uint8Array(NN);
 function building65(list,m,v,L,zoom,viejo){
  // El color (entrable o no) se decide sin contar la cara al sol, trozo a trozo, para que el azul oscuro no cambie.
  let oscuro=0,suma=0;const visto=new Set(),partes=[];
  for(const first of list){
   if(!viejo[first]||visto.has(first))continue;const parte=[first];visto.add(first);
   for(let q=0;q<parte.length;q++)for(const o of [-N,N,-1,1]){const k=parte[q]+o;if(ok65(parte[q],k)&&viejo[k]&&!visto.has(k)){visto.add(k);parte.push(k)}}
   if(parte.length<(zoom>=6?26:zoom===5?12:6))continue;
   let bright=0,total=0;for(const i of parte){let inside=true;for(const o of [-N,N,-1,1])if(ok65(i,i+o)&&!viejo[i+o])inside=false;if(!inside&&parte.length>60)continue;total++;if(L[i]>=176.5)bright++}
   suma+=parte.length;if(bright<.17*total){oscuro+=parte.length;partes.push(parte)}
  }
  const all=oscuro>.4*suma?1:2;for(const i of list)m[i]=all;if(all===1)return;
  const least=zoom>=6?230:zoom===5?70:26;for(const i of list)mark65[i]=L[i]<173.5?1:0;
  for(const first of list){
   if(mark65[first]!==1)continue;
   const part=[],stack=[first];mark65[first]=2;
   while(stack.length){const i=stack.pop();part.push(i);for(const o of [-N,N,-1,1]){const k=i+o;if(ok65(i,k)&&mark65[k]===1){mark65[k]=2;stack.push(k)}}}
   if(part.length>=least){
    const core=part.filter(i=>{for(const o of [-N,N,-1,1,-2,2])if(ok65(i,i+o)&&mark65[i+o]!==2)return false;return true});
    if(core.length>=part.length*.3){
     const mid=c=>{const a=core.map(i=>v[4*i+c]).sort((a,b)=>a-b);return a[a.length>>1]},R=mid(0),G=mid(1),B=mid(2),l=.299*R+.587*G+.114*B;
     let flat=0;for(const i of core)if(Math.abs(L[i]-l)<4.5)flat++;
     if(Math.abs(R-151)<5&&Math.abs(G-167)<5&&Math.abs(B-190)<6&&flat>.74*core.length)for(const i of part)m[i]=1
    }
   }
   for(const i of part)mark65[i]=3
  }
  for(const i of list)mark65[i]=0;for(const parte of partes)for(const i of parte)m[i]=1
 }
 // Tabla de color de cada estilo: del tono del mosaico al de la paleta, mezclado por cercanía. Los bordes quedan suaves
 // y los caminos finos no se cortan, porque ningún píxel se decide a todo o nada. Cada tono se calcula la primera vez que sale.
 const tabla7=new Map(),anclas7=[[[40,130,160],'sea'],[[52,150,180],'sea'],[[80,160,188],'shallow'],[[108,174,195],'shallow'],[[62,104,78],'land'],[[90,138,108],'land'],[[108,152,132],'land'],[[72,130,96],'verde'],[[156,163,171],'urban'],[[140,148,156],'urban'],[[150,165,192],'building'],[[176,190,210],'building'],[[190,188,198],'minor'],[[207,207,217],'street'],[[215,220,216],'street'],[[206,202,182],'highway'],[[220,216,197],'highway'],[[200,186,150],'sand']];
 function tonos7(p){
  if(tabla7.has(p))return tabla7.get(p);
  const T=new Float32Array(1048576),tono=k=>[1,3,5].map(i=>parseInt(p[k].slice(i,i+2),16)),verde=tono('land').map((v,i)=>v*.62+tono('park')[i]*.38),A=anclas7.map(([c,k])=>[...c,...(k==='verde'?verde:tono(k))]);
  const mezcla=k=>{
   const n=k>>2,r=(n>>12)*4+2,g=(n>>6&63)*4+2,b=(n&63)*4+2;let s=0,x=0,y=0,z=0,l=0;
   for(const a of A){const d=(r-a[0])**2+(g-a[1])**2+(b-a[2])**2+60,w=1/(d*d);s+=w;x+=w*a[3];y+=w*a[4];z+=w*a[5];l+=w*a[1]}
   T[k]=x/s;T[k+1]=y/s;T[k+2]=z/s;T[k+3]=l/s
  },o={T,mezcla};
  tabla7.set(p,o);return o
 }
 function color(entry,p){
  const natural=p===cityStyle,blue=blue65.palette(p);
  if(natural&&!blue)return entry.img;
  const tone=(natural?'raw':styles.indexOf(p))+'|'+(blue?blue.id:'');
  if(entry.tone===tone)return entry.colored;
  const file=pixels65(entry),v=file.data,source=blue?v.slice():v,cls=blue&&classes65(entry);
  if(!natural){
   const {T,mezcla}=tonos7(p);
   for(let i=0;i<v.length;i+=4){const k=(v[i]>>2<<12|v[i+1]>>2<<6|v[i+2]>>2)*4;if(!T[k+3])mezcla(k);const f=.32*(v[i+1]-T[k+3]);v[i]=T[k]+f;v[i+1]=T[k+1]+f;v[i+2]=T[k+2]+f}
  }
  if(blue)return compose65(entry,p,file,source,blue,tone);
  const c=entry.colored||canvas();c.getContext('2d').putImageData(file,0,0);entry.tone=tone;entry.colored=c;return c
 }

 // Separa suelo y techos en dos imágenes. Bajo el borde de cada edificio se prolonga el
 // suelo, y el techo se prolonga hacia fuera: el contorno vectorial los corta limpio.
 function spread65(v,known,area,passes){
  for(let pass=0;pass<passes&&area.length;pass++){
   const add=[],rest=[];
   for(const i of area){
    const x=i&255;let a=0,b=0,c=0,n=0;
    for(const o of [-257,-256,-255,-1,1,255,256,257]){const k=i+o;if(k<0||k>65535||Math.abs((k&255)-x)>1||!known[k])continue;a+=v[4*k];b+=v[4*k+1];c+=v[4*k+2];n++}
    if(n)add.push(i,a/n,b/n,c/n);else rest.push(i)
   }
   for(let q=0;q<add.length;q+=4){const i=add[q],j=4*i;v[j]=add[q+1];v[j+1]=add[q+2];v[j+2]=add[q+3];v[j+3]=255;known[i]=1}
   area=rest
  }
  return area
 }
 const recent65=[];
 function forget65(entry){for(const c of [entry.colored,entry.ground,entry.roofs])if(c)c.width=c.height=0;entry.colored=entry.ground=entry.roofs=entry.tone=null}
 function layers65(entry,file,source,blue){
  const cls=entry.cls,cover=entry.cover,v=file.data;
  // Techos
  const top=new ImageData(256,256),w=top.data,known=new Uint8Array(65536),near=ancho65(cls,12),todo=[];
  const paint=i=>{const j=4*i,t=blue.lut[cls[i]],l=3*Math.round(.299*source[j]+.587*source[j+1]+.114*source[j+2]);w[j]=t[l];w[j+1]=t[l+1];w[j+2]=t[l+2];w[j+3]=255;known[i]=1};
  const inner=i=>{const x=i&255;return cover[i]>=250&&(x===0||cls[i-1]&&cover[i-1]>200)&&(x===255||cls[i+1]&&cover[i+1]>200)&&(i<256||cls[i-256]&&cover[i-256]>200)&&(i>65279||cls[i+256]&&cover[i+256]>200)};
  for(let i=0;i<65536;i++)if(cls[i]&&inner(i))paint(i);else if(near[i])todo.push(i);
  let left=spread65(w,known,todo,13);for(const i of left)if(cls[i])paint(i);spread65(w,known,left.filter(i=>!known[i]),4);
  // Nada de huecos negros si una pared recta sale más que el techo de la imagen.
  const liso=blue.lut[2],q7=3*182;for(let i=0,j=0;i<65536;i++,j+=4)if(!w[j+3]){w[j]=liso[q7];w[j+1]=liso[q7+1];w[j+2]=liso[q7+2];w[j+3]=255}
  // Suelo
  const hole=grow65(cls,2),open=[];known.fill(1);
  for(let i=0;i<65536;i++)if(hole[i]){const j=4*i;if(!cls[i]&&source[j+2]-source[j]>74)continue;known[i]=0;open.push(i)}
  spread65(v,known,open,6);
  const put=(old,data)=>{const c=old||canvas();if(c.width!==256)c.width=c.height=256;c.getContext('2d').putImageData(data,0,0);return c};
  entry.ground=put(entry.ground,file);entry.roofs=put(entry.roofs,top)
 }
 function compose65(entry,p,file,source,blue,tone){
  const shape=shape65(entry);
  layers65(entry,file,source,blue);
  const c=entry.colored||canvas();if(c.width!==256)c.width=c.height=256;const q=c.getContext('2d');q.drawImage(entry.ground,0,0);
  if(shape){q.save();q.clip(shape.fill);q.drawImage(entry.roofs,0,0);q.restore();q.lineWidth=.7;q.lineJoin='round';q.globalAlpha=.55;q.strokeStyle=blue.rim;q.stroke(shape.edge[1]);q.strokeStyle=blue.edge;q.stroke(shape.edge[0]);q.globalAlpha=1}
  entry.tone=tone;entry.colored=c;
  const at=recent65.indexOf(entry);if(at>=0)recent65.splice(at,1);recent65.push(entry);if(recent65.length>56)forget65(recent65.shift());
  return c
 }

 // Contornos vectoriales de los edificios. Sirven para el dibujo 2D y para las paredes y
 // techos en 3D, con GPU y sin ella. Se calculan una sola vez por tesela.
 function field65(m,cover){
  const a=new Uint8Array(NN),b=new Uint8Array(NN),out=new Uint8Array(NN),at=(q,x,y)=>q[(y<0?0:y>N-1?N-1:y)*N+(x<0?0:x>N-1?N-1:x)];
  // Cierre morfológico: une las líneas interiores del plano sin agrandar la huella.
  for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++)a[i]=+(m[i]||at(m,x-1,y)||at(m,x+1,y)||at(m,x,y-1)||at(m,x,y+1)?1:0);
  for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++)b[i]=a[i]&&!m[i]&&at(a,x-1,y)&&at(a,x+1,y)&&at(a,x,y-1)&&at(a,x,y+1)?255:cover[i];
  for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++)out[i]=!a[i]&&!b[i]?0:(8*b[i]+1.4*(at(b,x-1,y)+at(b,x+1,y)+at(b,x,y-1)+at(b,x,y+1))+.6*(at(b,x-1,y-1)+at(b,x+1,y-1)+at(b,x-1,y+1)+at(b,x+1,y+1)))/16;
  return out
 }
 const area65=a=>{let t=0;for(let i=0,j=a.length-1;i<a.length;j=i++)t+=a[j][0]*a[i][1]-a[i][0]*a[j][1];return t/2};
 // Rectángulo orientado de menor superficie que encierra unos puntos.
 function box65(P){
  let best=null;
  for(let k=0;k<45;k++){
   const t=k*Math.PI/90,c=Math.cos(t),s=Math.sin(t);let a=1e9,b=-1e9,d=1e9,e=-1e9;
   for(const [x,y] of P){const u=x*c+y*s,w=y*c-x*s;if(u<a)a=u;if(u>b)b=u;if(w<d)d=w;if(w>e)e=w}
   if(!best||(b-a)*(e-d)<best.size)best={size:(b-a)*(e-d),t,a,b,d,e}
  }
  return best
 }
 // Lazos cerrados con lados rectos y esquinas vivas, en píxeles de la tesela.
 function loops65(field,cls){
  const n=N+2,next=new Map(),at=(x,y)=>x<0||y<0||x>N-1||y>N-1?0:field[y*N+x];
  const cases=[,[[3,0]],[[0,1]],[[3,1]],[[1,2]],[[3,0],[1,2]],[[0,2]],[[3,2]],[[2,3]],[[2,0]],[[0,1],[2,3]],[[2,1]],[[1,3]],[[1,0]],[[0,3]]];
  for(let y=-1;y<N;y++)for(let x=-1;x<N;x++){
   const k=+(at(x,y)>127)|2*+(at(x+1,y)>127)|4*+(at(x+1,y+1)>127)|8*+(at(x,y+1)>127);if(!k||k===15)continue;
   const base=2*((y+1)*n+x+1),id=[base,base+3,base+2*n,base+1];for(const [p,q] of cases[k])next.set(id[p],id[q])
  }
  const cut=(i,a,b)=>i<0?0:i>N-2?N:i+.5+(127.5-a)/(b-a),hold=i=>i<0?0:i>N-1?N:i+.5;
  const point=id=>{const e=id>>1,x=e%n-1,y=(e-x-1)/n-1;return id&1?[hold(x),cut(y,at(x,y),at(x,y+1))]:[cut(x,at(x,y),at(x+1,y)),hold(y)]};
  const out=[],lim=v=>Math.floor(Math.min(N-1,Math.max(0,v)));
  while(next.size){
   const first=next.keys().next().value,pts=[];let k=first;do{const q=next.get(k);if(q===undefined)break;next.delete(k);pts.push(point(k));k=q}while(k!==first);
   const raw=pts.length<4?0:area65(pts);if(Math.abs(raw)<7)continue;
   let one=0,two=0;for(let i=0;i<pts.length-1;i+=2){const a=pts[i],b=pts[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,c=cls[lim(a[1]-(b[0]-a[0])/l*2.6)*N+lim(a[0]+(b[1]-a[1])/l*2.6)];if(c===1)one++;else if(c===2)two++}
   const poly=straight65(pts,raw).map(([x,y])=>[x-M,y-M]);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const [x,y] of poly){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}
   if(c>0&&d>0&&a<256&&b<256)out.push({pts:poly,hole:raw>0,kind:one>two?1:2,x:(a+c)/2,y:(b+d)/2,size:Math.abs(raw)})
  }
  return out
 }
 // Casa de esquinas rectas: usa las fachadas ya medidas como líneas de corte y se queda con los
 // cuadros que la casa llena. Conserva las formas en L, en T y los anexos, sin puntas ni dientes.
 function casa7(pts,raw,sides,axis){
  const size=Math.abs(raw),c=Math.cos(axis),s=Math.sin(axis),Q=pts.map(([x,y])=>[x*c+y*s,y*c-x*s]),n=Q.length;
  let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const [u,w] of Q){a=Math.min(a,u);b=Math.max(b,u);d=Math.min(d,w);e=Math.max(e,w)}
  const cortes=(k,lo,hi)=>{
   const L=[];for(const q of sides)if(q.k===k&&q.len>=3.2){const w=k?q.x*c+q.y*s:q.y*c-q.x*s;if(w>lo-1&&w<hi+1)L.push([w,q.len])}
   L.sort((p,q)=>p[0]-q[0]);const o=[];for(const [w,l] of L){const z=o[o.length-1];if(z&&w-z[0]/z[1]<3)z[0]+=w*l,z[1]+=l;else o.push([w*l,l])}
   const r=o.map(z=>z[0]/z[1]);if(!r.length||r[0]-lo>3)r.unshift(lo);if(hi-r[r.length-1]>3)r.push(hi);return r
  };
  const U=cortes(1,a,b),V=cortes(0,d,e),nu=U.length-1,nv=V.length-1;if(nu<1||nv<1||nu*nv>90)return null;
  const dentro=(u,w)=>{let z=false;for(let i=0,j=n-1;i<n;j=i++){const p=Q[i],q=Q[j];if(p[1]>w!==q[1]>w&&u<(q[0]-p[0])*(w-p[1])/(q[1]-p[1])+p[0])z=!z}return z};
  const G=new Uint8Array(nu*nv);let mal=0,lleno=0;
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
   let k=0;for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(dentro(U[i]+(x+.5)/5*(U[i+1]-U[i]),V[j]+(y+.5)/5*(V[j+1]-V[j])))k++;
   const A=(U[i+1]-U[i])*(V[j+1]-V[j]);if(k>=13){G[j*nu+i]=1;lleno+=A;mal+=A*(1-k/25)}else mal+=A*k/25
  }
  if(mal>.14*size||Math.abs(lleno/size-1)>.12)return null;
  const on=(i,j)=>i>=0&&j>=0&&i<nu&&j<nv&&G[j*nu+i],W=nu+1,sig=new Map();let lados=0;
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)if(on(i,j))for(const [p,q,x,y] of [[j*W+i,j*W+i+1,i,j-1],[j*W+i+1,(j+1)*W+i+1,i+1,j],[(j+1)*W+i+1,(j+1)*W+i,i,j+1],[(j+1)*W+i,j*W+i,i-1,j]])if(!on(x,y)){if(sig.has(p))return null;sig.set(p,q);lados++}
  const first=sig.keys().next().value,o=[];let k=first,v=0;do{o.push([U[k%W],V[Math.floor(k/W)]]);k=sig.get(k);v++}while(k!==first&&v<=lados);
  if(v!==lados)return null;
  const r=o.filter((q,i)=>{const p=o[(i+o.length-1)%o.length],z=o[(i+1)%o.length];return !(p[0]===q[0]&&q[0]===z[0]||p[1]===q[1]&&q[1]===z[1])}).map(([u,w])=>[u*c-w*s,u*s+w*c]);
  return Math.sign(area65(r))===Math.sign(raw)?r:r.reverse()
 }
 function straight65(pts,raw){
  const size=Math.abs(raw),sign=Math.sign(raw),open=pts.some(([x,y])=>x===0||y===0||x===N||y===N),len=pts.length,box=box65(pts);
  // Casas y naves simples: un rectángulo con la misma superficie.
  if(!open&&size/box.size>(size<160?.7:size<700?.83:.9)){
   const k=Math.sqrt(size/box.size),u=(box.a+box.b)/2,w=(box.d+box.e)/2,h=(box.b-box.a)/2*k,g=(box.e-box.d)/2*k,c=Math.cos(box.t),s=Math.sin(box.t);
   const q=[[-h,-g],[h,-g],[h,g],[-h,g]].map(([a,b])=>[(u+a)*c-(w+b)*s,(u+a)*s+(w+b)*c]);return sign>0?q:q.reverse()
  }
  let cx=0,cy=0;for(const p of pts){cx+=p[0]/len;cy+=p[1]/len}
  let s=0,best=-1;pts.forEach((p,i)=>{const d=(p[0]-cx)**2+(p[1]-cy)**2;if(d>best){best=d;s=i}});
  const P=[...pts.slice(s),...pts.slice(0,s)],keep=new Uint8Array(len+1),stack=[];P.push(P[0]);
  let far=1;best=0;for(let i=1;i<len;i++){const d=(P[i][0]-P[0][0])**2+(P[i][1]-P[0][1])**2;if(d>best){best=d;far=i}}
  keep[0]=keep[far]=keep[len]=1;stack.push([0,far],[far,len]);const tol=size<120?.8:1.25;
  while(stack.length){
   const [i,j]=stack.pop(),[x,y]=P[i],dx=P[j][0]-x,dy=P[j][1]-y,l=Math.hypot(dx,dy)||1;let m=tol,k=-1;
   for(let q=i+1;q<j;q++){const e=Math.abs((P[q][0]-x)*dy-(P[q][1]-y)*dx)/l;if(e>m){m=e;k=q}}
   if(k>0){keep[k]=1;stack.push([i,k],[k,j])}
  }
  // Ajusta una recta a cada lado y usa el cruce de rectas vecinas como esquina.
  const base=[];let last=0;
  for(let i=1;i<=len;i++)if(keep[i]){
   const a=P[last],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),c=i-last>9?2:i-last>5?1:0;let x=0,y=0,n=0;for(let q=last+c;q<=i-c;q++){x+=P[q][0];y+=P[q][1];n++}x/=n;y/=n;
   let xx=0,xy=0,yy=0;for(let q=last+c;q<=i-c;q++){const u=P[q][0]-x,w=P[q][1]-y;xx+=u*u;xy+=u*w;yy+=w*w}
   const fit=n>3&&l>3.2;if(l>0)base.push({len:l,x:fit?x:(a[0]+b[0])/2,y:fit?y:(a[1]+b[1])/2,t:fit?.5*Math.atan2(2*xy,xx-yy):Math.atan2(b[1]-a[1],b[0]-a[0]),a,b});last=i
  }
  const plain=base.map(q=>q.a);
  // Dirección principal: la mayoría de las fachadas son paralelas o perpendiculares.
  const turn=(a,b)=>{let d=(a-b)%(Math.PI/2);if(d>Math.PI/4)d-=Math.PI/2;if(d<-Math.PI/4)d+=Math.PI/2;return d},sum=base.reduce((a,q)=>a+q.len,0);
  let axis=0,score=0;for(const q of base){if(q.len<4)continue;let n=0;for(const o of base)if(Math.abs(turn(o.t,q.t))<.2)n+=o.len;if(n>score){score=n;axis=q.t}}
  let shift=0;for(const o of base){const d=turn(o.t,axis);if(Math.abs(d)<.2)shift+=d*o.len}axis+=score?shift/score:0;
  const square=score>.62*sum,sides=base.map(q=>({...q}));
  if(square)for(const q of sides){const d=turn(q.t,axis);if(Math.abs(d)<.36||q.len<5){q.t-=d;q.k=Math.round((q.t-axis)/(Math.PI/2))&1}else q.k=-1}
  const gap=(a,b)=>Math.abs((b.x-a.x)*Math.sin(a.t)-(b.y-a.y)*Math.cos(a.t));
  // Une tramos paralelos casi alineados y elimina escalones del tamaño del ruido.
  for(let again=true,turns=0;again&&sides.length>4&&turns<300;turns++){
   again=false;
   for(let i=0;i<sides.length&&sides.length>4;i++){
    const j=(i+1)%sides.length,a=sides[i],b=sides[j],same=square?a.k>=0&&a.k===b.k:Math.abs(Math.sin(a.t-b.t))<.12;
    if(same&&gap(a,b)<2.1){const w=a.len+b.len;a.x=(a.x*a.len+b.x*b.len)/w;a.y=(a.y*a.len+b.y*b.len)/w;if(!square&&b.len>a.len)a.t=b.t;a.b=b.b;a.len=w;sides.splice(j,1);again=true;break}
    if(b.len<(square?2.5:1.6)){const c=sides[(j+1)%sides.length],mid=[(b.a[0]+b.b[0])/2,(b.a[1]+b.b[1])/2];a.b=c.a=mid;sides.splice(j,1);again=true;break}
   }
  }
  if(!open&&size<5200){
   const giro=q=>{const d=turn(q.t,axis);return {...q,k:Math.abs(d)<.45?Math.round((q.t-d-axis)/(Math.PI/2))&1:-1}},r=square&&casa7(pts,raw,sides,axis)||casa7(pts,raw,base.map(giro),axis);if(r)return r;
   if(size<900&&size/box.size>.72){const k=Math.sqrt(size/box.size),u=(box.a+box.b)/2,w=(box.d+box.e)/2,h=(box.b-box.a)/2*k,g=(box.e-box.d)/2*k,c=Math.cos(box.t),s=Math.sin(box.t),q=[[-h,-g],[h,-g],[h,g],[-h,g]].map(([a,b])=>[(u+a)*c-(w+b)*s,(u+a)*s+(w+b)*c]);return sign>0?q:q.reverse()}
  }
  const poly=[];
  sides.forEach((q,i)=>{
   const o=sides[(i+sides.length-1)%sides.length],od=[Math.cos(o.t),Math.sin(o.t)],qd=[Math.cos(q.t),Math.sin(q.t)],d=od[0]*qd[1]-od[1]*qd[0],v=q.a;
   const on=(l,D)=>{const t=(v[0]-l.x)*D[0]+(v[1]-l.y)*D[1];return [l.x+t*D[0],l.y+t*D[1]]};
   if(Math.abs(d)<.2){if(gap(o,q)<.6)poly.push(v);else poly.push(on(o,od),on(q,qd));return}
   const t=((q.x-o.x)*qd[1]-(q.y-o.y)*qd[0])/d,x=o.x+t*od[0],y=o.y+t*od[1];poly.push(Math.hypot(x-v[0],y-v[1])<(square?5:3)?[x,y]:v)
  });
  const now=poly.length<3?0:area65(poly);return Math.sign(now)===sign&&Math.abs(now/raw-1)<.16?poly:plain
 }
 function shape65(entry){
  if(entry.shape!==undefined)return entry.shape;
  classes65(entry);if(!entry.loops.length)return entry.shape=null;
  const fill=new Path2D(),edge=[new Path2D(),new Path2D()];
  for(const {pts,kind} of entry.loops)for(const path of [fill,edge[kind-1]]){pts.forEach((q,i)=>i?path.lineTo(...q):path.moveTo(...q));path.closePath()}
  return entry.shape={fill,edge}
 }
 // Recorta un lazo al cuadrado de la tesela para el volumen 3D.
 function clip65(pts){
  let a=pts;for(const [c,v,s] of [[0,0,1],[0,256,-1],[1,0,1],[1,256,-1]]){const o=[];for(let i=0;i<a.length;i++){const p=a[i],q=a[(i+1)%a.length],P=s*(p[c]-v)>=0,Q=s*(q[c]-v)>=0;if(P)o.push(p);if(P!==Q){const t=(v-p[c])/(q[c]-p[c]),k=[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])];k[c]=v;o.push(k)}}a=o}
  return a
 }
 const onRim=(a,b)=>a[0]===b[0]&&(a[0]===0||a[0]===256)||a[1]===b[1]&&(a[1]===0||a[1]===256);
 // Con GPU las copias recoloreadas ya viven en texturas y se liberan los lienzos.
 function drop(entry){if(entry.colored){forget65(entry);const i=recent65.indexOf(entry);if(i>=0)recent65.splice(i,1)}}
 function roofs(entry,p){color(entry,p);return entry.roofs||entry.img}
 // Volumen cerrado: techo triangulado y una pared por cada lado, sin tocar el borde de tesela.
 // Los modelos 3D ya cubren su huella, así que se retira de aquí para no duplicarla.
 function relief(entry,r){
  if(entry.mask!==undefined)return entry.mask;
  classes65(entry);const inside=models60.filter(m=>m.c>r.x&&m.a<r.x+r.size&&m.d>r.y&&m.b<r.y+r.size),k=r.size/256,ask=inside.length&&canvas().getContext('2d');
  const taken=pts=>{if(!ask)return false;ask.lineWidth=.35;let n=0,all=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];for(const t of [0,.5]){const x=r.x+k*(p[0]+t*(q[0]-p[0])),y=r.y+k*(p[1]+t*(q[1]-p[1]));all++;if(inside.some(m=>ask.isPointInPath(m.path,x,y,'evenodd')||ask.isPointInStroke(m.path,x,y)))n++}});return n>all*.5};
  const loops=entry.loops.filter(l=>l.hole||!taken(l.pts)).map(l=>({...l,pts:clip65(l.pts)})).filter(l=>l.pts.length>2&&Math.abs(area65(l.pts))>.5);
  if(!loops.some(l=>!l.hole))return entry.mask=null;
  const verts=[],index=[],rims=[],walls=[],path=new Path2D();
  const within=(ring,[x,y])=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[u,v]=ring[j];if(b>y!==v>y&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
  for(const {pts} of loops){pts.forEach((q,i)=>i?path.lineTo(...q):path.moveTo(...q));path.closePath()}
  if(typeof earcut65==='function')for(const o of loops.filter(l=>!l.hole)){
   const flat=o.pts.flat(),holes=[],base=verts.length/5;
   for(const h of loops)if(h.hole&&within(o.pts,h.pts[0])){holes.push(flat.length/2);flat.push(...h.pts.flat())}
   for(let i=0;i<flat.length;i+=2)verts.push(flat[i],flat[i+1],1,0,0);for(const t of earcut65(flat,holes))index.push(base+t)
  }
  const roofCount=index.length;
  for(const {pts,kind} of loops)for(let i=0;i<pts.length;i++){
   const a=pts[i],c=pts[(i+1)%pts.length],[x,y]=a,[u,v]=c,l=Math.hypot(u-x,v-y);if(l<.05||onRim(a,c))continue;
   const nx=-(v-y)/l,ny=(u-x)/l,b=verts.length/5;
   verts.push(x,y,0,nx,ny,u,v,0,nx,ny,u,v,1,nx,ny,x,y,1,nx,ny);index.push(b,b+1,b+2,b,b+2,b+3);rims.push(b+3,b+2);walls.push(x,y,u,v,nx,ny,kind===2?1:0)
  }
  return entry.mask={path,roofCount,verts:new Float32Array(verts),index:new Uint32Array(index),rim:new Uint32Array(rims),walls:new Float32Array(walls)}
 }
 // Techo recortado para el dibujo sin GPU.
 function roof(entry,p){
  const m=entry.mask,image=roofs(entry,p),k=quality62.mode==='High'?2:1,id=(entry.tone||'img')+k;
  if(m.id===id)return m.roof;
  m.roof||=canvas();m.roof.width=m.roof.height=256*k;const q=m.roof.getContext('2d'),ink=blue65.palette(p);q.scale(k,k);q.save();q.clip(m.path);q.drawImage(image,0,0,256,256);q.restore();
  q.lineWidth=.7;q.globalAlpha=.5;q.strokeStyle=ink?ink.rim:'#64799a';q.stroke(m.path);m.id=id;return m.roof
 }
 function grid(z,x0,y0,x1,y1){
  const size=256/2**z,rows=[];
  for(let y=Math.floor((206+Math.max(0,y0))/size);y<(206+Math.min(H,y1))/size;y++)
   for(let x=Math.floor((202+Math.max(0,x0))/size);x<(202+Math.min(W,x1))/size;x++){
    const path=z+'/'+z+','+y+','+x+'.jpg';
    const e=touch63(path);rows.push({path,x:x*size-202,y:y*size-206,size,entry:e?.ready?e:undefined})
   }
  return rows
 }

 // Se crea al primer uso. Sin WebGL2 queda el suavizado normal del navegador.
 let scaler65;
 function enlarge65(...part){
  if(scaler65===undefined)scaler65=typeof Edificios65==='undefined'||engine65.mode==='canvas'?null:Edificios65.scaler({force:engine65.mode==='gpu'});
  return !!scaler65&&scaler65(...part)
 }
 layer.createTile=function(coords){
  const {x,y,z}=coords,profile=quality62.spec;
  const high=quality62.mode==='High',dpr=window.devicePixelRatio||1;
  // High usa los píxeles reales de la pantalla, con un límite de memoria en ventanas grandes.
  const tile=canvas(),u=2**z,pixel=high?Math.min(Math.max(2,dpr),innerWidth*innerHeight>620000?2:3):Math.min(profile.dpi,dpr);
  tile.width=tile.height=Math.round(256*pixel);
  const ctx=tile.getContext('2d'),factor=tile.width/256;
  ctx.fillStyle=styles[theme].sea;ctx.fillRect(0,0,tile.width,tile.height);
  ctx.setTransform(u*factor,0,0,u*factor,-x*tile.width,-y*tile.height);
  ctx.lineJoin=ctx.lineCap='round';
  const inside=f=>f.c*u>=x*256-6&&f.a*u<=x*256+262&&f.d*u>=y*256-6&&f.b*u<=y*256+262,photo=z>=2&&this.showBuildings&&this.detail!==false;
  // Mientras llega la imagen solo se ve tierra, parques y arena. El plano vectorial completo
  // entra si no hay conexión o la imagen falla, para no mezclar dos dibujos distintos.
  if(photo&&navigator.onLine)this.paintGround(ctx,u,-9,styles[theme],inside,false);else this.paintGround(ctx,u,z,styles[theme],inside);
  tile.dataset.quality=quality62.mode;
  if(z<2||!this.showBuildings||this.detail===false)return tile;
  const step=256/2**z,left=x*step,top=y*step,p=styles[theme];
  const rows=grid(Math.max(2,Math.min(z+profile.bias,profile.bias<0?5:6)),left,top,left+step,top+step);
  const q=tile.getContext('2d'),scale=tile.width/step;
  for(const r of rows){
   const show=(e,o=r)=>{
    if(!e||tile.retired61)return;
    if(o===r)r.shown=()=>show(e);
    // Las teselas de origen no empiezan en el mismo punto que las de Leaflet: se recorta la zona común.
    const image=color(e,p),X=Math.max(o.x,r.x,left),Y=Math.max(o.y,r.y,top),X1=Math.min(o.x+o.size,r.x+r.size,left+step),Y1=Math.min(o.y+o.size,r.y+r.size,top+step),k=256/o.size;
    if(X1<=X||Y1<=Y)return;
    const x0=Math.round((X-left)*scale),y0=Math.round((Y-top)*scale),dw=Math.round((X1-left)*scale)-x0,dh=Math.round((Y1-top)*scale)-y0,from=[(X-o.x)*k,(Y-o.y)*k,(X1-X)*k,(Y1-Y)*k];
    q.save();q.resetTransform();q.imageSmoothingQuality='high';
    const big=scale>k*1.05,put=c=>{if(!(high&&big&&o===r&&enlarge65(q,c,...from,x0,y0,dw,dh)))q.drawImage(c,...from,x0,y0,dw,dh)};
    const ink=blue65.palette(p),shape=o===r&&big&&ink&&shape65(e);
    if(!shape)put(image);
    else{
     // Suelo, techos recortados por su contorno y línea fina a la resolución de la pantalla.
     put(e.ground);const f=scale/k;q.beginPath();q.rect(x0,y0,dw,dh);q.clip();
     const world=()=>{q.translate((o.x-left)*scale,(o.y-top)*scale);q.scale(f,f)};
     q.save();q.save();world();const area=new Path2D();area.addPath(shape.fill,q.getTransform());q.restore();q.clip(area);put(e.roofs);q.restore();
     world();q.lineJoin='round';q.lineWidth=1.05*pixel/f;q.strokeStyle=ink.rim;q.stroke(shape.edge[1]);q.lineWidth=1.25*pixel/f;q.strokeStyle=ink.edge;q.stroke(shape.edge[0])
    }
    q.restore();
    for(const f of verified65()){q.save();q.lineWidth=2.4/u;q.strokeStyle=accent65;q.stroke(f.path);q.restore()}
    tile.dataset.detail='gtadb';tile.dataset.nativeZoom=r.path[0]
   };
   const want=n=>get(r.path).then(e=>{
    if(tile.retired61)return;if(e)return show(e);
    if(!tile.plain){tile.plain=true;this.paintGround(ctx,u,z,styles[theme],inside);for(const o of rows)o.shown?.()}
    if(n<4)setTimeout(()=>{if(!tile.retired61)want(n+1)},[5000,9000,20000,40000][n])
   });
   if(r.entry)show(r.entry);
   else{
    // Vista previa con la imagen de un nivel menor, si llega antes.
    const [,Y,X]=r.path.split('/')[1].replace('.jpg','').split(',').map(Number),Z=+r.path[0],up=Math.min(2,Z-2);
    if(up>0){const s=256/2**(Z-up),o={path:(Z-up)+'/'+(Z-up)+','+(Y>>up)+','+(X>>up)+'.jpg',x:(X>>up)*s-202,y:(Y>>up)*s-206,size:s};get(o.path,true).then(e=>{if(e&&!r.shown)show(e,o)})}
    want(0)
   }
  }
  return tile
 };
 layer.on('tileunload',e=>{e.tile.retired61=true;setTimeout(()=>{e.tile.width=e.tile.height=0},400)});
 window.addEventListener('online',()=>{failed.clear();layer.redraw()});
 return {grid,get,color,roofs,loops:e=>{classes65(e);return e.loops},relief,roof,drop,peek:path=>{const e=loaded.get(path);return e?.ready?e:undefined},failed:path=>failed.get(path)>Date.now()}
})();

const version65='8.3.0';
// My Leonida · territory and appearance. Runs after the existing catalog.
(()=>{
const districts=[["Vice City",[[[371,523.3],[381.3,530.3],[391.1,535.1],[391.3,536.1],[393.9,535.8],[396.2,539.8],[389,541.3],[382.1,539.9],[379,538.3],[374,533.3],[372.9,531.1],[373.6,530.3],[376.4,531.6],[371.8,528.2],[371,523.3]],[[371.1,522.2],[372.4,516.4],[375.4,511.7],[380.6,511.8],[378.7,509.5],[379,508.3],[382.1,506.7],[389,505.3],[395.9,506.7],[401.7,510.6],[405.6,516.4],[407,523.3],[406.7,526.8],[404,533.3],[398.9,538.3],[393.3,534.1],[381,529.4],[371.1,522.2]],[[406.9,489.6],[407.9,484],[410.7,487],[408.4,483.3],[409.9,479.6],[414.7,474.8],[414.4,476.9],[416.3,477.2],[417.2,474.9],[416.2,474],[418,473],[426.2,471.7],[433.6,478.2],[428.2,471.9],[431.6,469.6],[438.1,466.9],[441.6,466.6],[447.8,467.8],[451.4,462.5],[454.1,460.2],[460.6,457.5],[464.4,457.2],[467.8,452.5],[475.6,446.8],[482.1,445.4],[482,444.5],[488.2,447.6],[487.1,450.7],[486.3,450.4],[480.5,456.2],[471.1,461.8],[466.4,468.4],[460,473.3],[451.5,477.4],[441.5,479.1],[440.8,480.2],[436.5,480.3],[434.1,478.7],[435.8,481.5],[430.1,488.4],[430.8,489.1],[434.4,484],[438.5,480.9],[439.3,481.7],[443.1,480.7],[444.9,479.1],[444.9,480.2],[449,479.2],[452.9,480.4],[454.4,476.7],[463.5,472.3],[469,471.7],[470.3,470.5],[469.6,469.9],[472.4,468.4],[474.3,469.3],[474.1,466.4],[475.6,462.9],[473.6,462],[477.8,462.3],[476.7,461.4],[477.6,460.7],[478.9,461.2],[478.6,459.7],[483.2,458.3],[488.2,452],[492.2,443.3],[494.5,440.3],[496.9,440.1],[498.1,438.7],[499.3,439.6],[503.5,437.9],[513.3,437.3],[514.3,439.6],[512.2,440.5],[514.4,440.8],[513.7,448],[514.3,448.5],[513.6,448.6],[512.8,451.8],[513.6,451.8],[511.8,453.6],[510.1,452.9],[508.2,454],[506.2,461.1],[504.3,462.8],[505.2,463.8],[504.7,466.6],[503.1,466.9],[502.8,467.9],[503.7,469],[502.8,471.9],[504.4,476],[504.3,479.6],[507.6,479],[504.2,480.4],[505.1,485.8],[506.4,486.1],[507.3,484.8],[508.1,485.5],[506.3,491.1],[507,489.8],[508.6,490.5],[507.7,493.6],[505.5,493.4],[505.1,494.3],[510.8,495.5],[510.4,496.2],[507.9,496],[509.1,496.5],[508.6,498.3],[509.3,498.6],[508.6,498.9],[508.4,501.4],[504.2,502.8],[504.2,512],[508.4,513.9],[507.3,512.4],[507.7,511.3],[509.8,511.2],[510.3,510.1],[506.4,507.9],[510.5,509.7],[511.6,507.8],[511.1,507.1],[513,504.9],[514.2,507.3],[509.1,516.6],[508.4,518.5],[509.2,518.5],[508.1,519],[505.7,523.6],[504.8,529.8],[496.4,533],[496.1,534],[496.9,534.7],[499.7,535.5],[500.1,538.4],[495.1,543.8],[494.2,545.6],[495.1,546.1],[493.7,546.4],[492.9,550.5],[494.2,555.1],[493.2,557.6],[487.2,563],[489.4,564],[487.1,563.8],[489.3,564.6],[487,564.3],[486.2,565.6],[485.7,567.6],[486.8,567.6],[484.9,569.6],[486.2,570.5],[485.7,574.1],[486.7,575.1],[486.4,576.9],[484.3,577.8],[483.3,576.9],[482.2,577.9],[484.7,580.6],[481.5,582.8],[480.3,580.8],[474.1,584.1],[482.3,596.1],[483.3,598.5],[482.4,599.7],[479.9,598.7],[475.5,593.7],[475.1,594.8],[479.8,600.1],[477.5,601.2],[472.2,594.9],[472.3,591.2],[474.8,593.8],[475.2,593.4],[472.4,589.8],[470.9,590.1],[470.9,593.8],[468.6,592.6],[467.8,589.3],[472.9,583.9],[467.1,589],[467.1,592.2],[462.9,590.8],[467.9,593.5],[467.9,597.9],[471.8,600.7],[466.9,605.6],[460.1,608.5],[453.5,605.4],[455.5,604.6],[457.3,605.9],[460.3,605.4],[455.4,600.3],[455,597.7],[452.6,598.5],[453.1,600.4],[454.6,600.6],[451.9,602.8],[451.4,601.2],[447.6,601.8],[447.4,602.9],[444.4,601.6],[445.8,601.6],[445.1,600.4],[443.6,601.3],[442.2,600.6],[442.6,598.4],[445.3,595.9],[453.3,594.2],[454.5,595.3],[458,593.4],[464.4,586],[463.8,585.3],[459.6,585.6],[461.6,588.1],[457.6,591.8],[454.5,591.6],[450.8,593.9],[450.3,592.3],[449.2,592.3],[443.7,571.6],[444.3,570.9],[442.6,570.6],[443.3,569.6],[442.3,565.8],[434.8,561],[441.6,556.7],[446.5,551.4],[442.5,544.3],[441.2,538.1],[439.3,534.7],[438.2,531.3],[438.2,524.5],[431.1,523.1],[425.3,519.2],[421.4,513.4],[420,506.8],[412.7,502.7],[418.9,502.2],[420.2,499.9],[423.1,497.9],[422.8,497.1],[422.3,496.7],[418.8,499.2],[416.6,498.8],[416.3,496.8],[409.8,492.8],[411.4,490.3],[410.8,487.3],[409.9,488],[409.7,491.5],[407.3,493.3],[406.9,489.6]],[[428.4,574.6],[429.8,567.7],[432.2,563.7],[439.8,568.8],[441,570.9],[442.6,570.8],[438.8,573.1],[428.5,575.2],[428.4,574.6]],[[428.5,576],[443.1,572.8],[447.1,585.6],[448.3,593.9],[443.9,596.1],[441.6,598.9],[438.4,590.7],[429.5,580.6],[428.5,576]],[[432.4,563.4],[434.6,561.4],[441.7,566.5],[442.3,569.3],[432.4,563.4]],[[481.9,443.3],[483.3,436.4],[484.9,433.3],[489.4,427.5],[495.2,423.6],[504.6,421.5],[517,424.6],[515.6,429.5],[510.9,433.4],[509.4,436.1],[505.4,436.9],[503,436.3],[501.4,438.4],[500,437.1],[496.4,437.7],[491.8,440.1],[488.1,445.8],[481.9,443.3]],[[492.9,569.6],[494.8,564.4],[500.3,561.7],[504.8,561.7],[510.8,556.8],[514.1,557.2],[515.3,558.6],[517.4,559.1],[517.6,561.7],[516.6,563.5],[515.2,563.6],[508.3,569.1],[505.9,574.8],[501.5,579.3],[499.9,578.3],[499,578.8],[499.2,577.6],[497.6,576.4],[495.7,576.4],[496.6,575.1],[493.7,572.1],[492.9,569.6]],[[498.9,552.1],[502.9,535.8],[504.8,535.9],[515.9,541.6],[516.4,544.5],[515.4,545.9],[514.3,546.6],[510,543.9],[506.6,546.4],[504.8,545.8],[506.1,548],[504.9,550],[506.1,551.3],[501,554.3],[499.2,553.8],[498.9,552.1]],[[511.7,496],[516.1,492.6],[523.8,494.6],[524.1,496.3],[526.8,499],[526.8,504.8],[528.4,508],[527.4,509.2],[517,506.8],[513.8,499.4],[514.4,498.9],[513.3,497.8],[513.8,496.5],[511.7,496]],[[512.3,529.8],[513.1,527.1],[514.6,526.8],[516.3,519.9],[518.1,520.4],[517.9,519.6],[519.5,519.6],[526.3,521.4],[524.2,522],[521.3,525.5],[521.4,526.6],[527.1,531.9],[527.8,533.2],[526.4,534.1],[524.6,532.3],[522.8,534.2],[521,532.4],[519.3,532.9],[520.1,534.8],[519.4,533.6],[517.6,534.1],[513.4,531.6],[512.3,529.8]],[[514.1,451.8],[515.1,448.2],[519.3,449.4],[524.5,449.3],[524.7,451.7],[514.1,451.8]],[[515.9,436.3],[516.4,433.6],[519.6,428.5],[522.3,434.2],[521.3,435.6],[523.5,437.8],[522.3,438.6],[519.6,436.9],[522.9,439.1],[523.5,438.2],[523.9,444.4],[517.8,441.4],[516.2,438.8],[515.9,436.3]],[[519.8,555],[521.4,547.1],[524.5,545.4],[526.6,545.8],[520.4,556.7],[519.8,555]],[[528.6,497.9],[529.3,496],[531.6,494.4],[533.6,496.4],[533.8,498.1],[537.5,497.4],[538.6,501],[535,503.4],[531.3,503.3],[528.6,500],[528.6,497.9]]]],["Vice Beach",[[[497.1,505.2],[499.4,499.7],[503.6,502.7],[500.2,505.9],[497.1,505.2]],[[519.6,428.5],[524.1,424.2],[529.6,421.1],[538,424.3],[544.7,431.5],[543.4,434.8],[536.6,442.8],[527,444.4],[524.1,444.1],[523.5,438.2],[525.1,438.6],[525.7,436.9],[524.8,435.7],[523,435.7],[522.7,434.3],[524.1,433.6],[522.3,434.2],[519.6,428.5]],[[528.9,416.1],[533.9,415.6],[539.4,417.2],[541.8,419],[545.4,424.1],[543,425.6],[539.5,421.3],[530.1,418.7],[528.9,416.1]],[[533.1,448.1],[540.9,441.6],[544.4,440.4],[551.9,443.5],[551.9,447],[549.7,449.4],[550.3,449.9],[553.8,447.4],[555.1,453.6],[553.6,456.8],[548.5,456.6],[550.4,459.1],[548.3,460.9],[544.8,459.1],[545,456.8],[540.6,454.8],[541.1,453.8],[544.9,455.2],[545.2,454],[539.1,451.6],[540.9,449.8],[540.3,448.9],[536.6,450.3],[534.8,449.9],[533.1,448.1]],[[533.1,471],[533.4,469.4],[536,467.8],[539.3,473.1],[534.8,473.6],[533.1,471]],[[536.6,513.3],[537.7,509.8],[543.3,510.7],[542.2,509.5],[542.4,508.4],[545.4,507.3],[547.8,509.8],[548.4,511.9],[549.4,512.1],[547.1,514.3],[545.6,514.3],[544,511.6],[542.4,511.6],[543.1,514.4],[536.6,513.3]],[[537.1,519.3],[537.9,517.8],[544,517.9],[547.5,520.8],[548.6,520.6],[553.2,524.3],[553,525.2],[555.2,526],[554.8,526.8],[555.4,526.3],[558.8,529.1],[560.9,533.9],[560.4,534.7],[555.6,535.5],[544.4,530.5],[539.4,525.5],[537.1,519.3]],[[539.8,497.1],[541.3,489.9],[543.9,491.9],[544.2,496.4],[540.4,499.8],[539.8,497.1]],[[541.1,416],[541.3,413.4],[543.4,409.9],[548,409.9],[550.1,412.1],[549.1,414.8],[547.3,415.5],[549.6,417.6],[549.9,420.1],[546.9,422.8],[545.4,422.1],[541.1,416]],[[545.4,483.9],[547.9,481.9],[548.2,480],[552.1,475.1],[552.4,468.8],[555.3,466.4],[560.9,464.3],[555.8,465.1],[555.3,456.1],[556.2,454],[559.9,453.8],[561.4,452.6],[561,450.9],[558.6,453.2],[556.4,452],[555.9,445.6],[557.3,445.3],[558.6,446.4],[560.5,444.4],[564.4,447],[565.1,450.6],[561.9,450.9],[561.8,451.6],[564.3,452.2],[566.8,454.3],[566.9,461],[565.4,462],[566.1,462.7],[568.3,460.4],[569.4,462.4],[570.7,461.8],[567.6,457.8],[568.1,450.6],[561.3,443.6],[563.4,441.5],[560.1,441.9],[555.5,437.4],[552,436.8],[551.7,434.9],[549.8,432.8],[551.4,430.4],[549.3,428.6],[549.3,427.5],[560.3,418.6],[561.5,418.6],[562.7,419.5],[559.4,420],[559.7,423.6],[561.9,427],[565.2,430.3],[571.9,440.1],[578.6,444.4],[580.8,444.5],[579.1,446.8],[581.6,463.5],[582.6,482.8],[579.6,506.5],[580.3,521.3],[581.4,526.9],[580.5,532],[577.1,531.8],[573.1,533.3],[568.5,528.4],[559.7,523.6],[559.1,522.1],[560.4,520.3],[559.1,520.7],[557.6,518.3],[556.7,518.4],[557.4,517.8],[556,515.2],[554.9,515.5],[555.7,517.1],[554.9,516.9],[554.2,514.6],[556.4,514.5],[556.4,509.1],[551.3,510.1],[555.9,507.8],[556.4,508.7],[556.6,507.5],[550.6,501.5],[549.7,496.9],[548.7,496.4],[549.4,493.5],[548.1,493.1],[549.3,493.1],[551.6,490.1],[549.1,486.3],[546.8,487.1],[548.9,486],[547.9,483.8],[545.4,483.9]],[[545.9,439.1],[546.8,436.8],[548.4,435.6],[551.1,437.4],[551.8,437],[552,438.2],[557.6,441.8],[553.4,441.8],[545.9,439.1]]]],["Gloriana Key",[[[511.8,576.2],[513.2,569.3],[517.6,561.7],[518.6,566.5],[517.6,569],[516.6,569.4],[515.6,568.4],[513.6,569.1],[513.9,571.1],[516.3,570.1],[513.7,584.1],[511.8,576.2]],[[519.3,576.1],[520.3,574.6],[524.3,573.1],[523.5,572.2],[520.6,572.8],[520.8,571.2],[524,570.7],[525.1,571.4],[535.6,566.6],[539.1,566.9],[537.2,566.5],[540.4,562.6],[540,560.8],[535.5,558.3],[528.9,559.6],[525,561.3],[524.8,559.8],[520.6,559.3],[521.6,559],[520.4,556.7],[526.6,545.8],[536.1,544.9],[538.8,546.2],[539.6,547.8],[542.1,549],[541.2,549.6],[541.7,552],[544.5,557.1],[548.6,554.3],[548.5,553.6],[547.1,554],[547.9,549.1],[550,550.2],[549.7,552.1],[550.8,554.3],[549.9,563.9],[548.5,566.5],[549,565.3],[547.1,566.2],[541.9,573],[538.3,575.4],[535.4,578.8],[531.8,580.9],[524.4,581.2],[521.4,580.4],[519.3,577.8],[519.3,576.1]]]],["Hamlet",[[[396.5,599.5],[402,584.9],[407.8,581.7],[405.7,585.3],[407.9,583.9],[412.8,586.7],[413.9,588.4],[413.2,592],[409.4,594],[408.4,599.4],[404.3,600.5],[401.6,604.9],[401.9,606.1],[398.7,603.6],[398.7,601.3],[396.5,599.5]],[[397.4,617.5],[399.3,609.7],[398.7,609.1],[403.3,608.1],[404.6,609.3],[403.8,613.5],[401.8,613.1],[399.9,614.6],[398.9,614.1],[399.7,615.5],[399.1,616.3],[398.6,615.6],[397.4,617.5]],[[397.6,619.8],[398.6,618.1],[399,619.9],[400.8,619.7],[400.2,618.9],[401.4,618],[399.3,617.8],[400.4,617.3],[400.1,615.5],[401.4,614.1],[402.3,614.7],[402.5,613.6],[403.4,614.9],[403.9,613.9],[403.9,615.4],[401.7,617.8],[402.7,618],[402.3,619.1],[404.6,618.5],[404.2,622],[403.2,622.3],[402.9,620.1],[402.8,621.7],[401.9,621.1],[400.6,622.4],[400.9,623.1],[401.8,621.6],[402.6,622.6],[401.3,623],[400.6,625.4],[403.9,624.4],[403.7,626.4],[401.6,627.9],[400.6,627.5],[401.6,627.2],[400.7,626.6],[401.3,626],[400,626.7],[399,624.8],[397.8,621.1],[398.6,620.4],[397.7,620.6],[397.6,619.8]],[[404.9,609],[405.3,607.8],[407.8,606.4],[410.9,598.9],[414.1,595.5],[414.2,592.9],[417,590.9],[419.6,591.4],[434.1,600.6],[434.6,599.7],[413.1,586.8],[409.7,583.4],[410.2,581],[421,579.4],[429.4,580.5],[430.7,581.7],[438.4,590.7],[441.6,598.9],[440.4,600.9],[439,601.4],[434.7,600.9],[441.4,603.4],[445.3,607.4],[446.3,610.6],[444.8,616.5],[445.2,622.4],[440.6,623.3],[436.2,627.6],[435.8,632.4],[438.4,637.9],[438.2,640.4],[436.9,641.3],[437.6,642.5],[433.6,643.3],[433.4,635.5],[432.1,632.2],[430.6,638.1],[432.1,639.9],[430.7,640.1],[432.1,643.4],[431.6,642.3],[431,643.3],[425.5,642],[418.1,637.6],[419.7,637.9],[418.8,635.7],[417.9,636.6],[418.2,635.6],[417.1,634.9],[415.4,635.5],[414.1,634.3],[413.9,635.4],[412.2,634.3],[412.6,629.1],[411.5,632.1],[411.1,629.5],[410.1,629.4],[410.3,631.1],[409.2,629.4],[409.1,627.9],[410.1,628.9],[409.4,626.3],[410.2,627.4],[407.2,617.9],[408.2,616.9],[407.8,615.4],[409.7,613.8],[408.6,613.9],[408.8,613],[408.1,613.6],[407.6,612.8],[407.3,613.6],[408.6,614.3],[407.1,615.4],[406.7,614.9],[407.7,614.6],[405.9,611.4],[406.6,610.4],[404.9,609]],[[441.2,600.6],[441.9,599.8],[443.6,601.3],[443.3,602.5],[445.8,604.2],[446.3,603.6],[444.1,602.4],[444.4,601.6],[447.4,602.9],[448.4,605.3],[451.8,604.8],[458.8,607.8],[456.8,609.6],[457.6,610.4],[458.3,609.1],[459.4,608.9],[458.9,607.9],[460.1,608.6],[460.6,612.5],[460,619.2],[458.9,618.6],[458,619.3],[455.7,621.9],[454.8,624.7],[447.3,624.9],[443.1,630.2],[442.3,628.9],[446.6,623.3],[447.6,610.1],[446.4,606.9],[441.6,602.5],[441.2,600.6]]]],["Capri",[[[276.9,500.3],[277.4,498.3],[279,497.3],[284.3,498.9],[279.8,495.9],[278.1,492.6],[278.8,489.8],[282,486.7],[283.8,486.6],[284.8,489.4],[282.8,491.3],[283.6,493.9],[286.8,492.1],[289.4,493.9],[290.1,492.1],[291.4,492],[291.3,490.8],[292.9,490.7],[294.2,491],[294.3,492.8],[295.4,491.3],[298,491.1],[304.1,492.7],[305.9,491.9],[307.4,492.5],[304.3,490.4],[311.3,492.9],[312,492.4],[318,499.9],[322.5,502.4],[325.3,506.1],[327.1,507.1],[332,507.9],[330.1,507.3],[337.4,507.1],[331.8,514.3],[330.8,518.9],[328.7,518.8],[327.1,521.3],[327.6,522.4],[324.6,527.4],[322.6,528.2],[319.7,526.9],[321.1,528.2],[323.6,528.4],[327.3,524.8],[333.3,527.4],[334.9,532.3],[334.9,539.3],[332.2,545.8],[329.9,548.5],[327.2,550.8],[321.1,553.3],[320.4,550.9],[318.1,549],[318.7,547.1],[315.8,545.8],[310.1,532],[309.8,528.8],[310.8,528],[309.6,528.3],[315.6,524.3],[314,524.4],[308.1,528.6],[304.3,524.4],[300.5,524.7],[299,521.4],[296.1,520.7],[295.4,521.9],[294.6,521.1],[295.6,520.4],[289.3,515.7],[285.5,518.8],[288.9,515.3],[282.1,506.7],[280.6,507],[282.6,505.6],[281.2,503.1],[276.9,500.3]],[[279.8,533.1],[285.1,526.7],[287.3,528.4],[285.6,530.9],[286.4,534.1],[288.9,534.2],[293.6,537.1],[295.4,536.6],[299.9,537.4],[300.6,540.8],[300,541],[299.3,538.8],[292,539],[279.8,533.1]],[[287.3,478.6],[287.6,473.6],[291.4,471.4],[298.3,470],[305.2,471.4],[311,475.3],[313.9,479.1],[316.2,480.1],[314.1,480.3],[313.6,482.9],[315.4,484.7],[319.1,484.8],[320.1,482.1],[324.4,482.3],[327.8,483.4],[333.6,487.3],[337.5,493.1],[338.6,496.5],[338.7,502.5],[336.3,502.2],[331,505.9],[327.8,505.6],[325.1,501.8],[324.9,498.4],[319.3,495.7],[314.8,489.8],[304.9,488.4],[292.3,483.8],[288.3,480.6],[287.3,478.6]],[[288.8,530.8],[290.1,529.2],[298.5,533.3],[298.7,534.6],[297.9,535.9],[294.9,535.8],[294.1,534.6],[294.7,533.5],[293.7,533.5],[294.4,532.9],[290.8,533.4],[288.8,530.8]],[[300.3,541.8],[304.6,542.4],[305.2,544.1],[303.7,544.8],[304.1,546],[303.3,546.4],[304.3,546.4],[305.1,544.9],[306.5,547.7],[305.6,544.4],[306.4,541.4],[305.8,542.2],[304.4,541.4],[308.3,538.8],[305.8,539.4],[305.7,537.9],[307.6,537.1],[311.9,543],[309.9,543.9],[310.2,542.1],[308.6,541.1],[307.3,545.1],[308.5,541.4],[309.6,542.1],[309.6,543.3],[308.6,543.5],[309.5,544.2],[312.4,543.8],[313.8,552.3],[313,553.2],[307.2,550.8],[302.2,545.8],[300.3,541.8]]]],["Key Lento",[[[401.7,723.9],[407.8,719.9],[407.6,716.7],[407.8,717.4],[409.4,717.3],[410,715.4],[413.5,713.8],[413.7,711.9],[415.3,712.1],[416.3,709.9],[418.9,709.6],[420,707.8],[421.8,707.7],[424.6,705],[424,703.6],[422.3,705.1],[422.9,703.8],[422.1,702.9],[424.7,703],[427.1,699.1],[426.9,696.3],[430.6,695.8],[430.3,691.8],[431.1,690.9],[432.8,691.7],[433.4,688.1],[435.6,687.7],[439.6,682.9],[440.8,680.6],[439.6,676.6],[440.6,676.6],[440.6,675.2],[442.6,675.1],[444.1,671.2],[447.9,670.8],[450.1,672.2],[454.9,672.9],[455.1,673.9],[456.3,673.1],[454.9,676.5],[454.7,679.5],[455.4,679.9],[454.4,681.9],[455.2,682.6],[453.8,686.3],[451.1,689.9],[450.1,689.8],[449.8,691.1],[448,691.2],[445.9,693.1],[445.1,695.7],[439.3,699.4],[438.2,703.5],[436.1,705.6],[435.4,707.9],[431.9,711.3],[430.1,711.8],[425.6,717.3],[424.5,717.1],[422.3,718.6],[420.6,720.9],[418,720.8],[409.5,726.1],[402.5,726.3],[401.7,723.9]],[[422.4,661.5],[426.7,657.9],[428.1,653.5],[433.6,649.4],[433.8,647.4],[435.1,646.9],[436.1,648.9],[437.4,649.2],[438.8,646.1],[441.9,645.9],[442.2,646.9],[437.2,651.6],[437.2,652.9],[436.8,653.3],[436.3,651.6],[434.9,652.9],[434.4,657.4],[434,656.4],[431.6,656.1],[430.1,657.9],[430.9,658.9],[432.9,658.1],[434.2,659.8],[433.8,661.8],[431.8,661.8],[431.4,660.1],[429,660.4],[428,663.6],[424.1,665.1],[423.7,667.7],[422.4,661.5]],[[422.9,657.1],[425.4,651],[427.7,648.3],[428.4,649.3],[426.6,652.5],[426.2,657.5],[422.9,657.1]],[[454.3,666.1],[454.9,665.3],[456.7,665.5],[457.4,663.4],[456.3,662.9],[456.5,662.1],[463.8,661.1],[464.9,663.1],[465.8,662.8],[467.4,661.3],[465.8,660.1],[467.1,658.7],[470.1,661.7],[467.3,664.6],[465.7,669.8],[462,673.2],[461.7,667.4],[462.6,666.4],[461.5,665.3],[454.3,666.1]]]],["Watson Bay",[[[309.3,589.2],[311.9,591.3],[313.8,591.7],[315.1,590.8],[315.1,588.9],[312,585.9],[310.4,585.6],[310,584.4],[310.6,582.7],[313.9,581.6],[313,578.4],[318.8,573.5],[323.6,582.4],[320.6,586.9],[320.6,589.4],[327.8,596],[327.1,596.9],[328.8,596.9],[334.4,602.1],[331.6,603.4],[319.5,596.4],[313.6,596.1],[310.1,594.3],[309.3,589.2]],[[321.8,573.9],[322.9,572.6],[324.1,572.7],[326.3,575.4],[328.2,579.6],[326.8,580.4],[327,581.4],[325.6,580.9],[324.2,576.5],[321.8,573.9]],[[323.1,585.6],[325.1,583.1],[327,583.8],[331.4,583.1],[331.1,584.8],[334.6,586.6],[335.8,590.5],[334.6,591.5],[334.4,593.1],[338.6,599.8],[338.7,600.9],[336.9,602.5],[339.3,603.4],[340.1,605.4],[343.6,607.5],[343.6,609.1],[344.8,609.1],[346.8,611.1],[345.5,613.2],[341.8,611.6],[333.7,604.9],[335.9,602.6],[335.8,601.3],[331.4,597.5],[332.2,596.6],[331.5,595.6],[330.6,596.8],[328.7,594.9],[329.9,594.1],[331.1,594.5],[329.5,591.1],[327.9,591.9],[324.2,591.5],[325.1,590.3],[323.8,589.9],[323.1,585.6]],[[336.1,578.9],[339.1,575.7],[339.8,577.1],[339.1,579.4],[341.2,578.6],[340.9,577.6],[342.2,579.1],[341.4,582.1],[340.2,581.6],[339.8,580.1],[338.7,580.4],[340.4,583.8],[339.6,585.6],[337.8,583.8],[337.9,581.3],[336.1,578.9]],[[341.1,584.8],[343.1,580.7],[345,585.7],[345.2,590.1],[341.9,587.1],[341.1,584.8]],[[344.8,604.8],[347.1,603.9],[348.6,600.9],[350.4,600.8],[351.2,602.9],[352.1,602.8],[352.5,604.2],[354,604.3],[357.6,608],[356.3,610.3],[358.3,610.5],[359.8,614.3],[364.9,616.7],[367.6,614.3],[367.1,613.5],[368.6,611.8],[364,612.7],[361.5,611.7],[358.7,606.8],[354.6,603.5],[353.6,601.4],[356.1,599.2],[359.6,601.1],[361.6,600.6],[365.1,603],[366.2,606.6],[367.1,607.1],[368.8,605.3],[367.5,602.3],[372.1,603.9],[372.6,603.1],[374.1,603.2],[374.3,602.2],[375.5,602.3],[376.3,603.8],[374.9,604.1],[377.3,605.9],[376.4,607.4],[376.8,609.1],[374.3,610.9],[370.1,610.2],[368.7,611],[369.5,612.2],[370,611.3],[371.4,613.6],[372,612.7],[374.4,612.6],[378.9,613.6],[380.3,614.9],[378.6,619.8],[379.3,621.3],[378.6,621.3],[377.8,623.9],[377.2,620.3],[378.3,618.8],[377.4,619.4],[375.6,618.7],[375.5,620.1],[377.1,619.6],[375.7,621.5],[373.5,621.4],[372.3,622.5],[374.4,624.6],[375.8,623.9],[376.4,624.6],[372.3,626.6],[372.5,627.9],[374.3,628.5],[374.2,630.8],[371.2,632.9],[370.9,631.6],[372.3,631],[370.7,630.1],[371.5,626.7],[367.8,629.6],[364.9,628.2],[363.3,628.4],[363.7,629.5],[362,629.2],[360.7,631.1],[361.7,632],[359.9,632.9],[358.9,630.8],[360.3,629.8],[356.8,627.8],[359.3,626.4],[359.8,621.9],[358.9,621.4],[357.8,624.9],[355.6,625.6],[354.9,624.8],[355.7,622],[354.3,620.3],[352.9,620.3],[352.8,618.1],[350.1,615.4],[348.9,616.5],[349.4,618.6],[352.9,621.3],[349.3,624.2],[348.8,623.8],[350.4,622.3],[347.7,620],[348.2,618.5],[347.3,618.1],[347.9,617.1],[347.1,615.1],[350.2,611.9],[348.2,610.8],[348.3,608.6],[345.8,608],[344.8,604.8]],[[352.5,597.2],[359.9,596.8],[367.4,593.9],[366.3,587.8],[366.6,584.3],[367.5,581.3],[368.7,582.4],[371.8,593.1],[371.8,594.5],[369.6,595.8],[371.1,597.4],[370.1,596.7],[369.6,597.9],[371.8,598.6],[370.9,601.2],[366.8,601.2],[362.3,597.7],[352.5,597.2]],[[369.6,580.5],[369.7,577.3],[371.6,575.1],[377.4,571.2],[384.3,569.8],[391.2,571.2],[394.3,572.8],[399.3,577.8],[402,584.8],[396.5,599.5],[395.4,599.1],[394.6,600.1],[394.1,599.1],[392.3,599.4],[392.4,598.2],[391.5,599.3],[389.6,598.8],[384.4,599.8],[379.4,598.2],[378.1,597],[378.9,596.1],[378.6,594.9],[377.6,595.5],[378.3,596.3],[377.6,596.1],[377.6,596.9],[376.8,595.7],[375.4,595.9],[376.5,595.1],[374.6,595.3],[372.1,588.9],[372.8,587.1],[370.3,584.8],[369.6,580.5]],[[376.8,602.3],[389.1,600.2],[390,604.8],[387,605.5],[388.1,611.6],[387.2,611.5],[387.4,612.5],[384.1,614.4],[382.6,614.3],[382.8,612.6],[380.4,609.8],[381.7,608.9],[380,609.1],[378.3,606.4],[377.6,604],[378.6,602.1],[377.3,602.9],[376.8,602.3]]]],["Port Gellhorn",[[[245.8,364.5],[247.7,356.6],[248.9,356.9],[250.5,354.6],[250.9,355.7],[257.5,356.4],[268.1,345.8],[277,341.8],[285.1,342.1],[288.9,340.3],[294.8,341.2],[298.8,343.8],[301.8,344.5],[301.3,347.6],[299.2,351.4],[299.9,354],[296.7,354.5],[297.6,358.6],[295.6,361.6],[291.5,363.6],[291.7,362],[293.6,360.9],[293,359.4],[291.6,359.1],[290,360.7],[288.5,360.6],[288.4,361.6],[284.4,364.8],[282,363.4],[281.4,368.2],[280.5,367.6],[275.6,370.1],[267.3,368.8],[259.5,362.3],[249.3,364.3],[246,366.7],[245.8,364.5]],[[251.8,373],[254.3,373.3],[256.3,370.1],[258.6,371.2],[259.5,370.2],[259.4,371.5],[260.6,372.4],[266.8,375.6],[268.3,382.5],[265.2,384.8],[256.1,381.1],[252.6,377.3],[253.2,375.1],[251.8,373]],[[252.4,352.5],[254.4,351.8],[255.5,350.1],[261.3,348.1],[264.2,348.1],[256.9,354.4],[253.8,354.3],[252.4,352.5]],[[264.3,336],[269.4,332.7],[277.5,331.2],[278.2,332.8],[274.1,337.3],[272.3,337.4],[271.9,336.2],[264.3,336]],[[268.7,409.4],[269.4,406.6],[270.9,407.3],[272.2,406.3],[271.1,406.6],[269.7,405.3],[271.4,404.5],[271.6,401.8],[273,400.3],[279.8,397.8],[288.9,395.9],[293.4,391.9],[294.1,392.6],[296,391.8],[296.4,389.6],[298.8,386.8],[297.9,385.8],[302.3,380.1],[301.6,378.8],[302.4,378.5],[302.6,379.8],[304.9,378.4],[305.8,379.4],[305.4,376.9],[309.2,374.3],[311.4,370.1],[311.4,366.8],[313.2,366.9],[313.6,363.1],[316.6,360.6],[319.1,361.1],[323.4,359.8],[325.8,362.2],[327.2,361.5],[325.6,360.8],[325.6,358.9],[328.1,360.7],[331.9,359.8],[334,365.6],[335.8,366.4],[339.1,365.3],[341,365.7],[343.4,367.9],[339.5,374.1],[344,376],[343.9,377.4],[344.5,376.3],[347.3,378.6],[348.4,380.8],[346.9,386.3],[349.1,389.3],[352.4,389.7],[351.2,398.2],[347.3,404],[341.5,407.9],[334.5,409.3],[336,416.5],[334.6,423.4],[332.8,426.9],[337.6,430.3],[341.5,436.1],[342.6,439.5],[342.6,446.5],[341.5,449.9],[337.6,455.7],[334.9,458],[328.4,460.7],[324.9,461],[318,459.6],[311.2,454.5],[305.1,457],[301.6,457.3],[294.7,455.9],[288.9,452],[285,446.2],[283.9,442.8],[283.9,436.6],[291.2,431.6],[296.9,424.8],[300.4,418.9],[303.5,417.6],[305.9,415.1],[306.6,409.6],[301.6,407.4],[301,408.4],[299.4,407.5],[300,406.2],[303.1,406.1],[304.3,404.9],[305.3,405.4],[305.8,403],[304.8,401.4],[303.1,400.4],[301.8,401.9],[300.4,401.4],[296.9,405.3],[292.4,405.1],[290.3,406.2],[289.1,408.1],[291.1,409.1],[291.1,411.5],[284.7,417.3],[281.4,422.1],[279.1,423.2],[275.9,423.1],[274.2,421.6],[273.2,418.8],[274.1,418.1],[270.4,414.9],[271.6,415.3],[272.1,410.3],[270.8,409.3],[269.3,411.1],[268.7,409.4]],[[295.7,334],[299.9,329.9],[301.5,329.8],[303.2,328.1],[311.3,326.8],[312.1,329.8],[310.3,330.1],[310.4,331.9],[308.1,333],[307.3,335.1],[306.9,334.3],[305.3,335.6],[304.6,334.6],[303.1,335.9],[300.9,335.9],[300.3,334.4],[298.8,334.3],[299.5,332.7],[297,334.4],[296.3,334.1],[297,333.2],[295.7,334]],[[300.8,354.5],[301.7,350.4],[303.6,349.3],[303.8,352.3],[304.3,347.1],[306.2,346.3],[307.1,347],[306.4,348.8],[308.7,350.1],[305.7,356],[306.4,356.3],[301.3,360.1],[302.4,355.3],[300.8,354.5]],[[309.3,359.5],[310.8,356.6],[312.3,355.9],[317.2,358.6],[315.8,358.7],[313.9,360.6],[311.3,359.1],[309.3,359.5]],[[311.7,349],[313.3,347.8],[313.3,345.8],[315.3,345],[313.7,344.5],[314.8,344.1],[314.9,342.6],[315.8,342.8],[315.1,342.1],[320.8,337.9],[320.4,335.9],[318.3,334.3],[320.6,333.9],[322.9,332.1],[326.7,337.8],[327.9,342.8],[336.6,346.6],[341.5,351.5],[344.3,358.1],[343.7,367],[340.4,364.2],[338.8,363.9],[335.1,365.4],[334.3,362],[332.6,359.6],[333.1,358.6],[329,359.4],[325.8,357.9],[319.3,358.8],[317.3,356.6],[314.5,355.9],[312.3,353.9],[313.3,350.8],[312.1,351.3],[311.8,350.5],[312.9,350.3],[311.7,349]]]],["Ambrosia",[[[361.6,384.8],[363,377.9],[364.6,374.8],[367.2,371.8],[371.5,371.1],[374.1,367.8],[383.1,367.1],[389.6,369.8],[393,372.8],[397.4,364.9],[402.3,360],[404.3,356.5],[404.8,357.3],[408.6,357.8],[413.4,355.2],[416.3,355.6],[424.8,361.2],[425.9,359.9],[426.1,361.6],[428.8,363.1],[426.4,371.1],[427.4,374.1],[429.2,372],[427.6,371.4],[428.9,364.1],[429.6,363.3],[431.9,364.1],[430.4,367.9],[430.7,371.4],[432.4,374.1],[434.2,380.3],[435.4,379.4],[437.8,382.6],[436.4,385.6],[433.8,383.7],[432.8,384.4],[435.6,387.8],[434.6,390.9],[439.1,391.5],[436.2,389.9],[437,387.7],[442.8,389.6],[443.9,392.6],[443.4,397],[443.9,395.9],[444.3,398.2],[445.2,386.4],[452.9,385.1],[455.6,381.8],[459,385.4],[461.3,390.8],[466.5,397.7],[467.8,403.1],[463.8,404.6],[467.8,404.1],[467.6,408.1],[466.5,411.6],[463.8,412.4],[466.3,411.9],[462.7,419],[455.8,425],[456.2,432.8],[448.4,429.1],[446.9,425.8],[446.1,425.5],[447.4,429.4],[452.3,431.6],[449.6,435.9],[446.8,434.6],[443.4,434.8],[443.2,445.1],[447.4,445.3],[442,447.4],[435,447.4],[428.5,444.7],[425.7,442.1],[425.7,419.5],[431.7,398.3],[432.9,395.4],[434.3,395],[433.9,394],[435.6,391.4],[434.3,391.5],[430.8,398],[430.6,398.9],[431.4,398.1],[430.9,400.1],[429.8,400.9],[425.3,416.6],[426.1,416.6],[425.7,418.1],[424.4,418.4],[424.7,415.1],[424,414.4],[423.9,415.9],[421.4,418.3],[423.1,419.7],[424.4,418.9],[425.3,419.6],[422.8,420.9],[415.1,418.9],[414.9,419.9],[416.3,420.4],[423.3,420.9],[424.8,423],[424.8,425.1],[425.7,425.9],[424.8,426.6],[424.8,441.2],[420.8,433.2],[421.2,425.1],[414.2,425.1],[410.8,424],[407.7,422.4],[402.7,417.4],[402.3,416.7],[406.3,417.1],[408.5,418.4],[414.7,419.8],[414.5,418.3],[410.1,417.1],[408.4,415.4],[406.3,415.1],[408.1,416.8],[404.3,415.6],[405.5,414.9],[403,414.9],[400.9,413.7],[399.4,402],[400.1,397.4],[395.2,393.6],[389.6,399.8],[384.3,402.1],[379.9,397.1],[366,396.4],[363,391.7],[361.6,384.8]],[[367.1,397.7],[374.3,397.9],[378.3,399.8],[376.3,398.4],[379.5,397.8],[380.8,399.3],[380.7,400.8],[383.3,402.4],[376.1,402.5],[372.7,401.4],[367.1,397.7]],[[405.7,354.9],[410,351.3],[419.5,340.9],[422.2,338.6],[428.7,335.9],[432.2,335.6],[439.1,337],[444.9,340.9],[448.7,346.6],[447.7,345.9],[448,347.9],[447.3,345.9],[444.8,345.6],[443.6,347.6],[441,348.8],[440,348.2],[437.8,348.8],[438.6,349.3],[437.4,350.4],[439.1,351.1],[439,352.6],[432.6,345.8],[431.3,345.4],[432.9,348.4],[431.9,349.5],[432.8,350.1],[433.1,359.4],[431.8,360.6],[425.9,359.4],[415,354.4],[407.4,356.3],[407.4,355.3],[405.7,354.9]],[[436.8,385.6],[438.1,383.6],[440.1,384.8],[439.8,386.4],[441.1,385.6],[444.8,386.1],[444.6,388.1],[443.1,389.3],[440.1,386.8],[437.9,387.1],[436.8,385.6]]]],["Waning Sands",[[[468.5,375.8],[469,371.9],[471.4,369.6],[469.4,370.6],[470.5,367.7],[473,368.4],[473,369.2],[475.4,368.9],[478.9,370.4],[488.3,381.5],[492.6,389.4],[496.7,393.5],[499.8,398.5],[513.4,411.4],[513.4,412.3],[514.1,411.8],[516.1,413.9],[515.2,409.1],[516.4,408.6],[517.5,410.4],[518.6,410.3],[521.4,407.3],[519.6,404.8],[517.9,406.2],[516.4,405.9],[515.6,408.6],[510.8,408.2],[502.4,400.3],[482.2,372.3],[472.8,364.3],[479.6,359.2],[486.5,357.8],[493.4,359.2],[498.1,362.1],[502.5,361.5],[512.9,362.3],[513.7,368.9],[515.3,371.1],[517.3,379.5],[519.7,385.5],[521.3,385.5],[520.2,386.1],[522.2,392.9],[520.7,394.5],[523.1,396.5],[523.8,399.1],[527.6,399],[527.3,406.6],[522.2,407.6],[526.4,409.1],[525.9,410.3],[523.1,408.4],[522.4,411],[523.2,411.3],[521.8,412.1],[524.4,413.1],[525.6,411.8],[525.6,413.5],[522.6,414.1],[523.8,415.3],[520.1,414.3],[520,412.9],[519,414.7],[517.1,414.3],[516.2,415.3],[519.2,419.3],[517,420],[510,420],[503.5,417.3],[498.5,412.3],[495.6,403.7],[484.6,399.8],[479.6,394.8],[477.9,391.5],[473.8,388.5],[469.9,382.7],[468.5,375.8]],[[516.6,361.9],[525.2,363],[530.1,378.5],[532.6,382.6],[536.8,393.6],[536.3,395.5],[532.3,399.6],[530.1,395.3],[526.1,392.9],[525.8,389.1],[523.9,387.6],[523.9,385.3],[520.1,379.1],[517.9,369],[518.8,366.6],[517.3,366],[516.6,361.9]]]]];
window.districts65=districts;
const pref=key+'-territory-v1',look=key+'-appearance';
const styleState=read(look),saved=read(pref);
const palette=['#ff86c5','#ffb066','#72ecce','#baabff','#90d5ff'];
let accent=palette.includes(styleState.accent)?styleState.accent:palette[0];
let size=[34,40,46].includes(styleState.size)?styleState.size:34;
let appearance=['night','sunset','oled','game'].includes(styleState.mode)?styleState.mode:'game';
// 8.3.0 abre una vez en Game Style (antes se guardaba otro estilo sin haberlo elegido).
// Desde entonces se respeta el estilo que la persona elija.
try{if(!localStorage.getItem(look+'-game65')){appearance='game';localStorage.setItem(look+'-game65','1')}}catch{}
const svg=d=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
const icons={
 guide:'<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 menu:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 area:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
 nav:'<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7.5 18H17a3 3 0 1 0 0-6H7a3 3 0 1 1 0-6h9.5"/>',
 prefs:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
 sun:'<path d="M2 15h20M5 18h14M9 21h6M6 15a6 6 0 0 1 12 0M12 2v3M4 6l2 2m14-2-2 2"/>'
};
const catArt=['<circle cx="12" cy="12" r="8"/><path d="M7 9h10M7 12h10M7 15h10"/>','<path d="M5 8h14v13H5zM9 8V4h6v4m3-5 3-1M9 13h6"/>','<path d="M4 12h16M12 4v16"/>','<path d="M9 22v-7q-7-2-4-7l7 1c4 1 0-6 5-6q3 0 3 4l-3-1q1 10-5 10v6"/>','<path d="M3 14C3 7 9 2 12 2s9 5 9 12a9 8 0 1 1-18 0Z"/><path d="m6 13 3 2m9-2-3 2"/>','<path d="m3 12 3-7h12l3 7v6H3zM3 12h18M6 15h2m8 0h2"/>','<circle cx="12" cy="12" r="7"/><path d="M12 2v6m0 8v6M2 12h6m8 0h6"/>','<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 5 9-5M12 12v9"/>','<path d="M2 19h18L4 11v8m6-9 10-6m-6-1 6 1-1 6"/>','<path d="M2 9l5-5h10l5 5-10 12ZM2 9h20M8 9l4 12 4-12-4-5Z"/>','<path d="M14 2 4 14h7l-1 8 10-13h-7z"/>',icons.area,'<path d="M3 11h18v9H3zM3 11V8q0-4 4-4h10q4 0 4 4v3M12 10v4"/>','<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="11" cy="12" r="4"/><path d="M18 10v4"/>','<path d="M2 11a10 9 0 0 1 20 0L12 22ZM2 11h20M12 11v11"/>','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m12 8 3 4-3 4-3-4z"/>','<path d="M5 18 17 3l4 4L7 20l-4 1ZM15 6l4 4"/>','<path d="M2 14q2-4 5 0t5 0 5 0 5 0M2 19q2-4 5 0t5 0 5 0 5 0M12 2v8m-4-4 4 4 4-4"/>'];
window.rosaArtwork=catArt.map(svg);window.art65={svg,icons};
const dock=el('nav','','glass5');dock.id='dock5';dock.setAttribute('aria-label','Secciones');document.body.append(dock);
const brand=el('button','','glass5');brand.id='brand5';brand.innerHTML='<i>'+svg(icons.sun)+'</i><span>My Leonida<em id="usuario7" translate="no"></em><small id="mini5"></small></span>';document.body.append(brand);
for(const [id,label] of Object.entries({guide:'Capas',menu:'Puntos',area:'Territorio',nav:'Ruta',prefs:'Ajustes'})){
 const b=$(id)||el('button','');b.id=id;b.className='dockButton';b.removeAttribute('style');
 const counter=b.querySelector('span');b.innerHTML=svg(icons[id])+'<span>'+label+'</span>';
 if(counter){counter.hidden=true;b.append(counter)}
 dock.append(b)
}
$('prefs').onclick=()=>openCatalog('settings');
const sheet=el('dialog','');sheet.id='zone5';sheet.setAttribute('aria-label','Territorio');document.body.append(sheet);
const shade=el('dialog','');shade.id='shade5';shade.setAttribute('aria-label','Apariencia');document.body.append(shade);
function title5(d,t){d.replaceChildren();const h=el('header','');h.append(el('h2',t));const close=btn('×',()=>d.close(),h,'close');close.setAttribute('aria-label','Cerrar');d.append(h)}
document.querySelectorAll('dialog').forEach(d=>{
 const grip=el('div','','grip5');grip.setAttribute('aria-hidden','true');d.prepend(grip);
 let start;
 d.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,input,textarea,select,a,summary')||!(e.target.closest('header,.grip5')))return;
 start=e.clientY;d.setPointerCapture(e.pointerId)
 });
 d.addEventListener('pointerup',e=>{if(start===undefined)return;
 const dy=e.clientY-start;start=undefined;
 if(dy>46){if(d.classList.contains('tall5'))d.classList.remove('tall5');else d.close()}
 if(dy< -36)d.classList.add('tall5')
 });
 d.onpointercancel=()=>start=undefined;d.addEventListener('close',()=>d.classList.remove('tall5'))
});
styles[2]={...styles[1],sea:'#17305e',shallow:'#2f6590',land:'#4d3d6b',urban:'#6d4d78',sand:'#f6b48a',park:'#3b6d7c',building:'#a585b0',paved:'#7c5c86',edge:'#ffb08f',street:'#f0c3c0',minor:'#bf95ad',main:'#ffd7b4',highway:'#ff9d57',rail:'#d3a3cb',curb:'#33244f'};
styles[3]={...styles[1],sea:'#000000',shallow:'#070709',land:'#151519',urban:'#26262c',sand:'#38343c',park:'#15211b',street:'#81818c',building:'#36363d',highway:'#ffa9ce'};
layer.showBuildings=styleState.buildings!==false;layer.detail=styleState.detail!==false;
const modes={game:'Game Style',night:'Noche',sunset:'Leonida Sunset',oled:'OLED'};
function applyLook(){
 const root=document.documentElement;
 root.dataset.look=appearance;root.style.setProperty('--accent5',accent);root.style.setProperty('--rose',accent);root.style.setProperty('--mint',accent);
 window.rosaPinSize=size;
 styles[0]=cityStyle;setTheme({game:0,night:1,sunset:2,oled:3}[appearance]);$('theme').innerHTML=svg(icons.sun);$('theme').setAttribute('aria-label','Apariencia');
 root.style.setProperty('--map-sea',styles[theme].sea);
 document.querySelector('meta[name="theme-color"]').content=styles[theme].sea;
 try{localStorage.setItem(look,JSON.stringify({mode:appearance,accent,size,buildings:layer.showBuildings,detail:layer.detail}))}catch{}
 plot()
}
// Miniatura con los colores reales de cada estilo.
function modeArt65(id){
 const p={night:styles[1],sunset:styles[2],oled:styles[3],game:cityStyle}[id],b=blue65.palette(p)||{dark:p.building,light:p.building,edge:p.curb},w=id==='game'?320:150;
 const blocks=[[12,10,26,18,1],[44,8,20,24,0],[12,50,30,20,0],[50,52,20,16,1],[168,10,30,20,1],[204,12,24,16,0],[168,50,22,22,0],[196,52,34,18,1]];
 return '<svg viewBox="0 0 '+w+' 78" preserveAspectRatio="xMidYMid slice"><path fill="'+p.urban+'" d="M0 0h320v78H0z"/><path fill="'+p.park+'" d="M78 48h24v30H78z"/><path fill="'+p.sea+'" d="M'+(w-40)+' 0Q'+(w-56)+' 40 '+(w-30)+' 78H320V0z"/><path fill="none" stroke="'+p.sand+'" stroke-width="5" d="M'+(w-42)+' -2Q'+(w-58)+' 40 '+(w-32)+' 80"/><path fill="none" stroke="'+p.street+'" stroke-width="6" d="M0 40H'+(w-48)+'M73 0V78M150 0V78"/><path fill="none" stroke="'+p.highway+'" stroke-width="4" d="M0 74L'+(w-46)+' 2"/>'+blocks.filter(q=>q[0]+q[2]<w-52).map(([x,y,u,v,k])=>'<path stroke="'+b.edge+'" stroke-width="1.2" fill="'+(k?b.dark:b.light)+'" d="M'+x+' '+y+'h'+u+'v'+v+'h-'+u+'z"/>').join('')+'</svg>'
}
function showLook(){
 title5(shade,'Apariencia');const quality=quality62.picker();shade.append(quality,blue65.picker());const group=el('div','','modes5');shade.append(group);
 for(const [id,label] of Object.entries(modes)){
 const b=btn(label,()=>{appearance=id;applyLook();showLook()},group,'mode5 '+id);
 const art=el('span','','modeArt65'),name=el('span','','modeName65');art.innerHTML=modeArt65(id);art.setAttribute('aria-hidden','true');name.append(el('b',label),el('i',id===appearance?'✓':''));b.replaceChildren(art,name);
 b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',id===appearance)
 }
 const roofs=el('label','','switch'),toggle=el('input','');
 toggle.type='checkbox';toggle.checked=layer.showBuildings;
 toggle.onchange=()=>{layer.showBuildings=toggle.checked;applyLook();quality.refresh()};
 roofs.append(toggle,el('span','Casas y edificios'));shade.append(roofs);
 const extra=el('label','','switch'),HD=el('input','');
 HD.type='checkbox';HD.checked=layer.detail;HD.onchange=()=>{layer.detail=HD.checked;applyLook();quality.refresh()};
 extra.append(HD,el('span','Detalle de toda Leonida'));shade.append(extra);
 shade.append(elegirNombres7());
 const plain=el('label','','switch'),CPU=el('input','');
 CPU.type='checkbox';CPU.checked=engine65.mode==='canvas';CPU.onchange=()=>engine65.set(CPU.checked?'canvas':'auto');
 plain.append(CPU,el('span','3D sin aceleración gráfica'));shade.append(plain);
 shade.append(el('small','Al acercarte se descargan las zonas visibles. En 3D los techos tienen relieve estimado.'));
 shade.append(el('h3','Color de los controles'));const row=el('div','','swatches5');shade.append(row);
 palette.forEach((c,i)=>{const b=btn(c===accent?'✓':'',()=>{accent=c;applyLook();showLook()},row,'swatch5');b.style.background=c;b.setAttribute('aria-label',['Rosa','Coral','Menta','Lavanda','Azul'][i])});
 shade.append(el('h3','Tamaño de los marcadores'));const sizes=el('div','','row');shade.append(sizes);
 [34,40,46].forEach((v,i)=>btn(['Normal','Grande','XL'][i],()=>{size=v;applyLook();showLook()},sizes,size===v?'primary':''));
 const credit=el('p','Mapas y modelos de GTADB.ORG y colaboradores. Coordenadas, colores, geometría y relieve adaptados para My Leonida. ');
 for(const [label,url] of [['Datos','https://github.com/rolux/gtadb.org'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/']]){
  const link=el('a',label);link.href=url;link.target='_blank';link.rel='noopener';credit.append(link,' ')
 }
 shade.append(credit);
 if(!shade.open)shade.showModal()
}
$('theme').onclick=showLook;
applyLook();
// El mapa se dibuja una sola vez, ya con su estilo y calidad definitivos.
if(!map.hasLayer(layer))layer.addTo(map);
// One sample per map unit. Clip district polygons against dry land.
function canvas5(){const c=document.createElement('canvas');c.width=W;c.height=H;return c}
const mask=canvas5().getContext('2d',{willReadFrequently:true});
for(const f of features.land)mask.fill(f.path,'evenodd');
const land=mask.getImageData(0,0,W,H).data,region=new Uint8Array(W*H),hits=new Uint16Array(W*H);
for(let i=0;i<region.length;i++)if(land[i*4+3]>127)region[i]=districts.length+1;
districts.forEach(([,rings],j)=>{
 mask.clearRect(0,0,W,H);
 for(const ring of rings){mask.beginPath();for(const [x,y] of ring)mask.lineTo(x-202,y-206);mask.closePath();mask.fill()}
 const pixel=mask.getImageData(0,0,W,H).data;
 for(let i=0;i<region.length;i++)if(region[i]===districts.length+1&&pixel[i*4+3]>127)region[i]=j+1
});
const zoneNames=['Leonida',...districts.map(d=>d[0]),'Otras zonas'];
const totals5=zoneNames.map(()=>0);for(const r of region)if(r){totals5[0]++;totals5[r]++}
let mode=['off','fog','heat'].includes(saved.mode)?saved.mode:'off',radius=[1,3,7,14].includes(saved.radius)?saved.radius:3;
let history5=[],previous=null,currentVisit=null,brush='paint',cache=null;
function unpackLand(x){
 if(x?.v!==1||!Array.isArray(x.cells)||x.cells.length>hits.length||!Array.isArray(x.history))throw Error('Formato de territorio inválido');
 const values=new Uint16Array(hits.length);
 let fuera=0;for(const pair of x.cells){
 const [i,n]=Array.isArray(pair)?pair:[];
 if(!Number.isInteger(i)||i<0||i>=hits.length||!Number.isInteger(n)||n<1||n>65535)throw Error('Zona no válida');
 if(region[i])values[i]=n;else fuera++
 }
 if(fuera>x.cells.length/2)throw Error('Mapa distinto');
 const hist=x.history.slice(0,200).filter(h=>region[h?.i]).map(h=>{
 if(!Number.isInteger(h.i)||!Number.isSafeInteger(h.t)||h.t<0||h.t>9e12||!Number.isInteger(h.n)||h.n<1||h.n>region.length)throw Error('Registro inválido');
 return {i:h.i,t:h.t,n:h.n,erase:!!h.erase}
 });
 return {values,hist}
}
function data5(){
 const cells=[];for(let i=0;i<hits.length;i++)if(hits[i])cells.push([i,hits[i]]);
 return {v:1,cells,history:history5,mode,radius}
}
let invalid=false;
try{if(localStorage.getItem(pref)){const a=unpackLand(saved);hits.set(a.values);history5=a.hist}}catch{invalid=true}
function persist(){
 try{if(invalid)throw Error();localStorage.setItem(pref,JSON.stringify(data5()));return true}
 catch{message('No se pudo guardar el territorio. Exporta una copia.',true);return false}
}
const ink=canvas5(),ctx=ink.getContext('2d'),counts=zoneNames.map(()=>0);
const fogTiles=L.GridLayer.extend({createTile({x,y,z}){
 const c=document.createElement('canvas');c.width=c.height=256;
 const g=c.getContext('2d'),scale=2**z;
 g.imageSmoothingEnabled=z<3;
 g.drawImage(ink,-x*256,-y*256,W*scale,H*scale);return c
}});
const overlay=new fogTiles({minZoom:-6,maxZoom:7,opacity:1,updateWhenIdle:true,zIndex:4});
const idioma5=()=>document.documentElement.lang==='en'?'en':'es';
const pc=i=>{if(!totals5[i])return '—';const v=100*counts[i]/totals5[i];return (v&&v<.01?'<':'')+(v?Math.max(.01,Math.floor(v*100)/100):0).toLocaleString(idioma5(),{maximumFractionDigits:2})+' %'};
const cuantos5=(n,uno,varios)=>n===1?'1 '+uno:n.toLocaleString(idioma5())+' '+varios;
function color5(i){
 const n=hits[i];
 if(!region[i]||mode==='off'||(mode==='heat'&&!n))return;
 ctx.fillStyle=mode==='fog'?(n?'#4ffad334':'#08051bb0'):n>4?'#ff395ae8':n>2?'#ff8022dc':n===2?'#ffdc48cb':'#24ffdd94';
 ctx.fillRect(i%W,Math.floor(i/W),1,1)
}
function draw5(){
 counts.fill(0);ctx.clearRect(0,0,W,H);
 for(let i=0;i<hits.length;i++){
 if(hits[i]){counts[0]++;counts[region[i]]++}
 if(mode!=='off')color5(i)
 }
 if(mode==='off')overlay.remove();else if(map.hasLayer(overlay))overlay.redraw();else overlay.addTo(map);
 $('mini5').textContent=pc(0)+' explorado';if($('live5'))$('live5').textContent=pc(0)
}
function setOverlay(v){mode=v;draw5();persist()}
const pad=el('div','');pad.id='pad5';pad.hidden=true;const bar=el('div','','glass5');bar.id='bar5';bar.hidden=true;
document.body.append(pad,bar);
function undo5(){
 if(!previous)return;
 const undo=previous;hits.set(undo.hits);history5=undo.hist;previous=null;
 draw5();persist();if($('undo5'))$('undo5').disabled=true
}
function remember(){return {hits:hits.slice(),hist:history5.slice()}}
function painting(tool){
 if(moving||picking){sheet.close();message('Termina de elegir la ubicación primero.');return}
 sheet.close();if(mode==='off')setOverlay('fog');brush=tool;tip.hidden=true;
 document.body.classList.add('painting5');pad.hidden=bar.hidden=false;bar.replaceChildren();
 const tools=el('div','','row');bar.append(tools);
 btn('Pintar',()=>painting('paint'),tools,brush==='paint'?'primary':'');
 btn('Borrar',()=>painting('erase'),tools,brush==='erase'?'primary':'');
 const undo=btn('Deshacer',undo5,tools,'');undo.id='undo5';undo.disabled=!previous;
 const done=btn('Listo',finish5,tools,'');done.id='done5';
 const bottom=el('div','','brush5');bar.append(bottom);bottom.append(el('small','Radio'));
 for(const n of [1,3,7,14])btn(String(n),()=>{radius=n;persist();painting(brush)},bottom,n===radius?'primary':'');
 const live=el('b',pc(0));live.id='live5';bottom.append(live)
}
function finish5(){if(currentVisit)end5();document.body.classList.remove('painting5');pad.hidden=bar.hidden=true}
function stamp(x,y){
 const visit=currentVisit;
 const cx=Math.floor(x),cy=Math.floor(y);
 for(let j=Math.max(0,cy-radius);j<=Math.min(H-1,cy+radius);j++){
 for(let k=Math.max(0,cx-radius);k<=Math.min(W-1,cx+radius);k++){
 const i=j*W+k;
 if(!region[i]||(k-cx)**2+(j-cy)**2>radius**2||visit.cells.has(i)||brush==='erase'&&!hits[i])continue;
 const habia=hits[i]>0;visit.cells.add(i);hits[i]=brush==='erase'?0:Math.min(65535,hits[i]+1);const paso=(hits[i]>0)-habia;if(paso){counts[0]+=paso;counts[region[i]]+=paso}
 ctx.clearRect(k,j,1,1);color5(i)
 }}
}
let frame5=0;
function trace5(e){
 const l=map.containerPointToLatLng(L.point(e.clientX,e.clientY)),x=l.lng,y=-l.lat;
 const [a,b]=currentVisit.last||[x,y];const steps=Math.min(1000,Math.ceil(Math.hypot(x-a,y-b))||1);
 for(let i=1;i<=steps;i++)stamp(a+(x-a)*i/steps,b+(y-b)*i/steps);
 currentVisit.last=[x,y];
 if(!frame5)frame5=requestAnimationFrame(()=>{frame5=0;if(currentVisit){overlay.redraw();$('live5').textContent=pc(0)}})
}
pad.onpointerdown=e=>{
 if(currentVisit&&e.pointerId!==currentVisit.id){const u=currentVisit.undo;currentVisit=null;hits.set(u.hits);history5=u.hist;draw5();return}
 if(currentVisit||e.button!==0)return;pad.setPointerCapture(e.pointerId);currentVisit={id:e.pointerId,cells:new Set(),undo:remember()};trace5(e)};
pad.onpointermove=e=>{if(currentVisit?.id===e.pointerId)trace5(e)};
function end5(){
 const visit=currentVisit;if(!visit)return;currentVisit=null;
 if(!visit.cells.size){message(brush==='paint'?'Marca una zona de tierra':'No hay visitas en esa zona');return}
 previous=visit.undo;history5.unshift({i:visit.cells.values().next().value,t:Date.now(),n:visit.cells.size,erase:brush==='erase'});
 history5.length=Math.min(200,history5.length);draw5();persist();$('undo5').disabled=false
}
pad.onpointerup=e=>{if(currentVisit?.id===e.pointerId){trace5(e);end5()}};
pad.onlostpointercapture=pad.onpointercancel=e=>{if(currentVisit?.id===e.pointerId)end5()};
window.addEventListener('pagehide',end5);
document.addEventListener('keydown',e=>{if(!pad.hidden&&e.key==='Escape')finish5()});
function visitedRows(){
 return locations.filter(p=>allowed(p)&&!found.has(p.id)&&hits[Math.floor(-p.pos[0])*W+Math.floor(p.pos[1])])
}
function reviewVisits(){
 title5(sheet,'Completar visitadas');
 const list=visitedRows(),selected=new Set();
 sheet.append(el('p','Pendientes del mapa dentro de lo que pintaste, según tu nivel de spoilers. Elige solo las que ya completaste en el juego.'));
 if(!list.length){sheet.append(el('p','No hay pendientes en el territorio pintado.'));btn('Volver',()=>territory(),sheet,'wide5');return}
 const search=el('input','');search.placeholder='Filtrar por categoría o zona';search.type='search';search.style.width='100%';sheet.append(search);
 const tools=el('div','','row');sheet.append(tools);
 const box=el('div','');box.id='review5';sheet.append(box);
 const action=btn('',()=>{
 if(!selected.size||!confirm(selected.size===1?'¿Marcar 1 ubicación como completada? El territorio no cambiará.':'¿Marcar '+selected.size+' ubicaciones como completadas? El territorio no cambiará.'))return;
 if(change(()=>{for(const id of selected)found.add(id)})){
 for(const id of selected)if(stops.includes(id))completeStop(byId.get(id));
 territory();sheet.append(el('p',selected.size===1?'Se completó 1 ubicación. Puedes desmarcarla desde su ficha.':'Se completaron '+selected.size+' ubicaciones. Puedes desmarcarlas desde sus fichas.'))
 }else alert($('warning').textContent)
 },sheet,'primary wide5');
 btn('Volver',()=>territory(),sheet,'wide5');
 const rows=()=>list.filter(p=>textKey([labels[p.g],p.region,p.n,p.title].join(' ')).includes(textKey(search.value.trim())));
 function count(){action.disabled=!selected.size;action.textContent='Completar selección ('+selected.size+')'}
 function renderReview(){
 box.replaceChildren();const visible=rows();
 for(const p of visible){const l=el('label','','switch'),i=el('input','');i.type='checkbox';i.checked=selected.has(p.id);
 i.onchange=()=>{toggle(selected,p.id);count()};
 l.append(i,el('span',labels[p.g]+' #'+p.n+(p.title?' · '+p.title:'')),el('small',found.has(p.id)?'✓':''));box.append(l)}
 if(!visible.length)box.append(el('p','Sin coincidencias.'));count()
 }
 btn('Elegir filtradas',()=>{for(const p of rows())selected.add(p.id);renderReview()},tools,'');
 btn('Quitar selección',()=>{selected.clear();renderReview()},tools,'');
 search.oninput=renderReview;renderReview()
}

function territory(tab='map'){
 title5(sheet,'Territorio');
 const head=el('section','','areaHead5');head.append(el('strong',pc(0)),el('span','de tierra explorada'));
 const progress=el('progress','');progress.max=totals5[0];progress.value=counts[0];head.append(progress);sheet.append(head);
 const tabs=el('div','','tabs');sheet.append(tabs);
 for(const [id,label] of [['map','Mapa'],['cities','Zonas'],['history','Historial']])btn(label,()=>territory(id),tabs,tab===id?'on':'');
 if(tab==='map'){
 const views=el('div','','tabs');sheet.append(views);
 for(const [v,l] of [['off','Normal'],['fog','Niebla'],['heat','Calor']])btn(l,()=>{setOverlay(v);territory()},views,mode===v?'on':'');
 sheet.append(el('p',mode==='heat'?'Visitas por celda · Turquesa 1 · Amarillo 2 · Naranja 3–4 · Rojo 5+':mode==='fog'?'La tierra oscura está pendiente. Lo que pintes quedará visible.':'El mapa normal conserva tus visitas sin mostrar la capa.'));
 btn('Pintar recorrido',()=>painting('paint'),sheet,'primary wide5');
 btn('Completar visitadas · '+visitedRows().length,reviewVisits,sheet,'wide5');
 sheet.append(el('p','Acerca el mapa antes de pintar. Toca o arrastra para registrar una visita por trazo. Borrar quita todas las visitas de las celdas tocadas. Usa Listo para volver a mover el mapa.'));
 const backup=el('div','','row');sheet.append(backup);btn('Exportar',export5,backup,'');btn('Importar',()=>file5.click(),backup,'');
 sheet.append(el('p','Lo que pintas se guarda solo en este dispositivo y no va a tu cuenta. Exportar aquí copia el territorio; tus puntos tienen su propia copia.'));
 }else if(tab==='cities'){
 sheet.append(el('p','Cada celda mide unos 32 m. Los límites son aproximados y el agua no cuenta. «Otras zonas» es el campo, las islas y los barrios sin límite conocido.'));
 zoneNames.forEach((name,i)=>{if(!i||!totals5[i])return;
 const row=el('div','','zoneRow5');row.append(el('b',name),el('span',pc(i)));const bar=el('progress','');bar.max=totals5[i];bar.value=counts[i];row.append(bar);sheet.append(row)})
 }else{
 sheet.append(el('p','Tus últimos trazos, hasta 200. Toca uno para ver dónde empezó.'));
 if(!history5.length)sheet.append(el('p','Aún no has registrado visitas.'));
 for(const h of history5){
 const b=btn((h.erase?'Borrado':'Visita')+' · '+zoneNames[region[h.i]],()=>{sheet.close();map.setView([-Math.floor(h.i/W)-.5,h.i%W+.5],4)},sheet);
 b.append(el('small',new Date(h.t).toLocaleString(idioma5())+' · '+cuantos5(h.n,'celda','celdas')))
 }}
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0
}
function export5(){
 const a=document.createElement('a');a.download='Leonida-territorio.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data5())],{type:'application/json'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
const file5=el('input','');file5.type='file';file5.accept='.json,application/json';file5.hidden=true;sheet.after(file5);
file5.onchange=async()=>{
 const f=file5.files[0];file5.value='';if(!f)return;
 try{if(f.size>5000000)throw Error();const imported=unpackLand(JSON.parse(await f.text()));
 if(!confirm('¿Reemplazar tu territorio y su historial por la copia? Tus puntos no cambian.'))return;
 previous=remember();hits.set(imported.values);history5=imported.hist;invalid=false;draw5();persist();territory()
 }catch{alert('Copia de territorio no válida. No se importó.')}}
$('area').onclick=brand.onclick=()=>territory();
const statsBefore=renderStats;renderStats=()=>{btn('Territorio · '+pc(0),()=>{catalog.close();territory('cities')});statsBefore()};
const phone62=el('dialog','');phone62.id='phone62';phone62.setAttribute('aria-label','Instalar en el teléfono');document.body.append(phone62);
function showPhone62(){
 title5(phone62,'Instalar en el teléfono');
 const url='https://acontrerascg.github.io/mi-mapa-gta6/';
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 const wide=matchMedia('(min-width: 760px) and (pointer: fine)').matches;
 if(standalone)phone62.append(el('p','Ya abriste My Leonida desde su icono.'));
 if(wide){
  const img=el('img','');img.width=img.height=164;img.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUgAAAFIAQAAAAAab1qeAAACCklEQVR4nO2azW7DMAyD+Q17/1fmDpLsdKe6wBq7U3po0xCwLOiHooP15PX1LLCRjWxkI/8F8luSiN8WkowlsqyOJ3fbeQryW1L4SwgZISFLyLie3G7nKcjwpwifOgOUuPd8credZyJxRGR+8d7VPw45kxs/OvMdq38EMvO9WD2SMNWaLk+O2dEO/sxYxBgTPd74IUpP2dEG/vw9czo+1d7/bvUPRUYQErST4ExxjwTsYucByAtfslSV04zi2XxpHRnZjSybcJ+FDcxisIGdByBzsEwvMhg8MormlC49ZUcb5HvOmVk8Zcg/nZPn/XYehsQ4XJnp7kFB6fl9Od8ZnacSP9I9/dn5vogMOcnpwBRDgn9mt9/Dzv2RVT8l4UsZVdZSur8vIWs+ili0pjdDFBkV4JgdbYAEUk2ObMeSPdWmXew8B2kPAVlJmIozVc/aws7tkbJ9kT1cdMnzLoLVp+xoB2RNQWMcQpPIyx2fi8ik70aejNOOKtD60iqfvwzxKcs/0Pzu76v+rLN3FbUfvtVoUqfsaA/+eSGe42Qz32zA9PsMz14P74d4sk3DoErNlxb9OQ6KnaR+6kyT0Z+yoy2QeUhECU2EUJ8CfeshLyJd5xwWJs43Tff3l5EeTGnoyK3Pr9fP+X5IzkakOKLmn68ggZRAQrLLII0bd3wu8vnbVm9kIxvZyHORP0fe8oqjPtQSAAAAAElFTkSuQmCC';img.alt='Código QR para abrir My Leonida en tu teléfono';
  phone62.append(img,el('p','Escanea el código con la cámara del teléfono para abrir el mapa.'))
 }
 const copy=btn('Copiar enlace',async()=>{
  try{await navigator.clipboard.writeText(url);copy.textContent='Enlace copiado'}
  catch{const field=el('input','');field.value=url;field.readOnly=true;field.setAttribute('aria-label','Enlace del mapa');copy.replaceWith(field);field.select()}
 },phone62,'wide5');
 const tabs=el('div','','qualityOptions62'),steps=el('ol','');
 phone62.append(el('h3','Elige tu teléfono'),tabs,steps);
 const guides={
  iPhone:['Abre My Leonida en Safari.','Toca Compartir. Si no aparece, abre el menú de Safari y elige Compartir.','Elige Agregar a pantalla de inicio. Si falta, busca Editar acciones al final de la lista.','Activa Abrir como app web si aparece y toca Agregar.'],
  Android:['Abre My Leonida en Chrome.','Toca ⋮ y elige Agregar a la pantalla principal o Instalar y crear acceso directo.','Toca Instalar y confirma. Si solo aparece Crear acceso directo, puedes usarlo para abrir el mapa.']
 };
 function show(platform){
  for(const tab of tabs.children)tab.setAttribute('aria-pressed',tab.textContent===platform);
  steps.replaceChildren(...guides[platform].map(s=>el('li',s)))
 }
 for(const p of Object.keys(guides))btn(p,()=>show(p),tabs,'');
 show(/Android/i.test(navigator.userAgent)?'Android':'iPhone');
 phone62.append(el('h3','Conserva tu progreso'),el('p','Antes de cambiar de navegador o dispositivo, abre Puntos → Exportar. Si tus marcas no aparecen al abrir el icono, usa Puntos → Importar con esa copia.'),el('p','Abre la app con internet la primera vez. Visita las zonas que quieras consultar sin conexión para guardar sus detalles.'));
 phone62.showModal();phone62.scrollTop=0
}
function offerInstall62(){
 const dismissed=key+'-install-hint-v1';
 const standalone=()=>navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
 const mobile=/iPhone|iPod|Android.*Mobile/i.test(navigator.userAgent)||matchMedia('(pointer: coarse) and (max-width: 600px)').matches;
 if(!mobile||standalone())return;
 try{if(localStorage.getItem(dismissed))return}catch{}
 const bar=el('aside','','offer62');bar.setAttribute('aria-label','Instalación de My Leonida');
 function hide(){bar.remove();try{localStorage.setItem(dismissed,'1')}catch{}}
 btn('📱 Agregar a la pantalla de inicio',()=>{hide();showPhone62()},bar,'');
 const close=btn('×',hide,bar,'');close.setAttribute('aria-label','Ocultar aviso de instalación');
 document.body.append(bar);
 window.addEventListener('appinstalled',hide,{once:true});
 window.addEventListener('pageshow',()=>{if(standalone())bar.remove()})
}
offerInstall62();

const settingsBefore=settings;settings=()=>{results.append(quality62.picker());btn('📱 Agregar a la pantalla de inicio del teléfono',()=>{catalog.close();showPhone62()});btn('Apariencia · '+modes[appearance],()=>{catalog.close();showLook()});settingsBefore()};
draw5();
})();

// Orthographic neighborhood view. GTADB meshes plus illustrative fallback blocks.
(()=>{
 if(!layer.paintGround)return;
 const d=el('dialog','','');d.id='orbitView';d.setAttribute('aria-label','Vista 3D');document.body.append(d);
 const canvas=el('canvas','');canvas.setAttribute('aria-label','Arrastra para moverte. Usa dos dedos para acercar y girar.');d.append(canvas);
 // El motor WebGL2 dibuja debajo suelo y edificios. Este lienzo 2D queda encima con las
 // etiquetas y los gestos, o dibuja toda la escena cuando no hay GPU.
 const glass=el('canvas','','gl65');glass.setAttribute('aria-hidden','true');glass.style.display='none';canvas.before(glass);
 const g=canvas.getContext('2d'),head=el('div','','panel3 head3'),controls=el('div','','panel3 controls3'),tools=el('div','','panel3 tools3');
 const title=el('strong','Vista 3D');const legend=el('small','');title.append(legend);head.append(title);
 const help=el('div','Arrastra para moverte · Pellizca para acercar','help3');d.append(head,controls,tools,help);
 // Cuánto océano se puede recorrer más allá del mapa, en unidades del mapa.
 const mar7=70;
 let cx,cy,s,a,tilt,frame=0,w,h,ratio;
 const fingers=new Map(),clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
 function schedule(){if(d.open&&!frame)frame=requestAnimationFrame(paint)}
 // Escala con la que cabe el mapa entero con la inclinación actual. Es el tope al alejar.
 const whole7=()=>Math.min((d.clientWidth-20)/W,(d.clientHeight-40)/(H*Math.cos(tilt))),far7=()=>Math.min(8,whole7()*.92);
 // Cuanto más lejos, menos se puede descentrar: así el mapa nunca se pierde de vista.
 function hold7(){
  const k=.5*Math.min(1,(8-s)/4),mx=clamp(W/2+mar7-d.clientWidth*k/s,0,W/2+mar7),my=clamp(H/2+mar7-d.clientHeight*k/(s*Math.cos(tilt)),0,H/2+mar7);
  cx=clamp(cx,W/2-mx,W/2+mx);cy=clamp(cy,H/2-my,H/2+my)
 }
 function pan(x,y){
  travelled61=true;y/=Math.cos(tilt);
  cx=clamp(cx-(x*Math.cos(a)+y*Math.sin(a))/s,-mar7,W+mar7);
  cy=clamp(cy-(-x*Math.sin(a)+y*Math.cos(a))/s,-mar7,H+mar7)
 }
 // Lugar del suelo bajo un punto de la pantalla, medido desde la cámara.
 function suelo7(X,Y){const co=Math.cos(a),si=Math.sin(a),p=(X-d.clientWidth/2)/s,q=(Y-d.clientHeight/2)/(s*Math.cos(tilt));return [co*p+si*q,co*q-si*p]}
 // El lugar que se señala al empezar el gesto. Se guarda entero: si de lejos el tope no deja llegar, al acercar se llega igual.
 let ancla7=null;
 const anclar7=(X,Y)=>{const [u,v]=suelo7(X,Y);ancla7=[cx+u,cy+v]};
 function change(mult=1,angle=0,pitch=0,en=null){
  if(mult!==1)travelled61=true;
  a+=angle;tilt=clamp(tilt+pitch,.26,1.16);s=clamp(s*mult,far7(),200);
  if(en&&ancla7){const [u,v]=suelo7(en.x,en.y);cx=clamp(ancla7[0]-u,-mar7,W+mar7);cy=clamp(ancla7[1]-v,-mar7,H+mar7)}
  if(s<8&&mult<1){const x=cx,y=cy,k=s<=far7()*1.02?1:clamp((1-mult)*3,0,1);hold7();cx=x+(cx-x)*k;cy=y+(cy-y)*k}
  vista7.mover?.();schedule()
 }
 function control(group,label,caption,fn){
  const b=btn(label,fn,group,'');b.title=caption;b.setAttribute('aria-label',caption);return b
 }
 const salir7=control(head,'','Salir de 3D y volver al mapa 2D',()=>{
   leave65();d.close()
 });salir7.className='dos7';salir7.innerHTML='<span>2D</span><span class="on">3D</span>';
 control(controls,'↶','Girar a la izquierda',()=>change(1,-Math.PI/8));
 const north=control(controls,'N','Orientar al norte',()=>{a=0;schedule()});north.className='north3';
 control(controls,'↷','Girar a la derecha',()=>change(1,Math.PI/8));
 const down=control(controls,'↓','Reducir inclinación',()=>change(1,0,-.15));
 const up=control(controls,'↑','Aumentar inclinación',()=>change(1,0,.15));
 const plus=control(tools,'+','Acercar en 3D',()=>change(1.4));
 const minus=control(tools,'−','Alejar en 3D',()=>change(1/1.4));
 control(tools,'⛶','Ver mapa completo en 3D',()=>{travelled61=true;s=whole7();cx=W/2;cy=H/2;a=0;schedule()});
 // Un toque pasa de todos los nombres a menos y a ninguno.
 const rot7=control(tools,'Aa','Nombres de zonas',()=>{nombrar7({todos:'pocos',pocos:'no',no:'todos'}[nivel7()]);aviso7=Date.now()+1800;schedule();setTimeout(schedule,1850)});let aviso7=0;rot7.classList.add('rot7');
 const verRot7=()=>{const n=nivel7();rot7.dataset.nivel=n;rot7.textContent=n==='pocos'?'A':'Aa';rot7.setAttribute('aria-label','Nombres de zonas: '+{todos:'todos',pocos:'menos',no:'ninguno'}[n])};
 control(tools,'⌖','Centrar en el edificio más cercano',()=>{
  let best=Infinity,nearest;
  for(const f of [...models60,...features.building]){
   const x=(f.a+f.c)/2,y=(f.b+f.d)/2,r=(x-cx)**2+(y-cy)**2;
   if(r<best){best=r;nearest=[x,y]}
  }
  if(nearest){travelled61=true;[cx,cy]=nearest;s=Math.max(s,52);schedule()}
 });
 let travelled61=false,refresh61=0,settle61=0,busy61=false,painted61=null,pad61=0;
 const requests61=new Map();
 function level65(rx,ry,ct){
  const profile=quality62.spec;
  let z=Math.max(2,Math.min(profile.max,Math.round(Math.log2(s))+profile.bias,Math.floor(Math.log2(256*Math.sqrt(profile.tiles*ct/(w*h))*s))));
  while(z>2&&(Math.ceil(rx*2*2**z/256)+1)*(Math.ceil(ry*2*2**z/256)+1)>190)z--;
  canvas.dataset.nativeZoom=z;return z
 }
 function rows65(z,co,si,ct,rx,ry){
  return atlas61.grid(z,cx-rx,cy-ry,cx+rx,cy+ry).filter(r=>{
   const u=r.x+r.size/2-cx,v=r.y+r.size/2-cy,pad=r.size*.71;
   return Math.abs(u*co-v*si)<w/(2*s)+pad&&Math.abs(u*si+v*co)<h/(2*s*ct)+pad
  })
 }
 function request65(r){
  if(requests61.has(r.path)||atlas61.failed(r.path))return;
  // Con red lenta, el suelo vectorial local entra a los 700 ms aunque la foto siga en camino.
  requests61.set(r.path,performance.now());setTimeout(()=>{if(d.open&&requests61.has(r.path))schedule()},720);
  atlas61.get(r.path).then(e=>{
   requests61.delete(r.path);
   if(d.open&&!refresh61)refresh61=setTimeout(()=>{refresh61=0;schedule()},110)
  })
 }
 // Prepara el relieve en ratos cortos entre cuadros, una vez por tesela.
 const bake65=new Map();let baking65=0;
 function relief65(r){
  if(r.entry.mask===undefined&&!bake65.has(r.path)){bake65.set(r.path,r);if(!baking65)baking65=setTimeout(work65,0)}
  return r.entry.mask
 }
 function work65(){
  const start=performance.now();
  for(const [path,r] of bake65){bake65.delete(path);atlas61.relief(r.entry,r);if(performance.now()-start>9)break}
  baking65=bake65.size&&d.open?setTimeout(work65,12):0;if(!baking65)bake65.clear();
  if(d.open&&(gpu65()||!baking65))schedule()
 }
 const rise65=.19;
 function detailedGround(co,si,ct,st,rx,ry,p,visible){
  const z=level65(rx,ry,ct),rows=layer.showBuildings&&layer.detail?rows65(z,co,si,ct,rx,ry):[];
  const available=rows.filter(r=>r.entry);
  if(!available.length||available.length<rows.length||cx-rx<0||cy-ry<0||cx+rx>W||cy+ry>H){
   layer.paintGround(g,s,Math.round(Math.log2(s)),p,visible,false)
  }
  const sea=sea7(rows,p);
  if(sea!==p.sea){g.fillStyle=sea;g.fillRect(-9e3,-9e3,2e4,9e3);g.fillRect(-9e3,H,2e4,9e3);g.fillRect(-9e3,-1,9e3,H+2);g.fillRect(W,-1,9e3,H+2)}
  for(const r of rows){
   if(r.entry)g.drawImage(atlas61.color(r.entry,p),r.x,r.y,r.size+.65/s,r.size+.65/s);
   else request65(r)
  }
  let roofs=0;
  if(s>=9&&z>=3){
   const tiles=available.filter(r=>relief65(r));roofs=tiles.length;
   if(roofs){
    // Paredes continuas del contorno al suelo y, después, los techos. Es el mismo
    // volumen cerrado en reposo y en movimiento: ya no se apilan copias del techo.
    const shift=rise65*st/ct,sx=-shift*si,sy=-shift*co,blue=blue65.palette(p);
    const ink=blue?[blue.block.light,blue.block.dark,blue.towers.dark[0],blue.edge]:['#8398b1','#64819d','#6f87a6','#577190'];
    const paths=[new Path2D(),new Path2D(),new Path2D(),new Path2D()];
    for(const {x,y,size,entry} of tiles){
     const q=entry.mask.walls,k=size/256;
     for(let i=0;i<q.length;i+=7){
      // Solo las caras que miran a la cámara. El resto lo tapa el propio techo.
      if(q[i+4]*si+q[i+5]*co<=0)continue;
      const X=x+q[i]*k,Y=y+q[i+1]*k,U=x+q[i+2]*k,V=y+q[i+3]*k,path=paths[(q[i+6]?0:2)+(q[i+4]*co-q[i+5]*si>.15?1:0)];
      path.moveTo(X,Y);path.lineTo(U,V);path.lineTo(U+sx,V+sy);path.lineTo(X+sx,Y+sy)
     }
    }
    paths.forEach((path,i)=>{g.fillStyle=ink[i];g.fill(path)});
    for(const {x,y,size,entry} of tiles)g.drawImage(atlas61.roof(entry,p),x+sx,y+sy,size,size)
   }
  }
  return {roofs,available,solid:s>=9&&z>=3}
 }
 function idle61(){
  clearTimeout(settle61);
  settle61=setTimeout(()=>{if(!fingers.size){busy61=false;schedule()}},125)
 }
 function move61(){
  busy61=true;idle61();vista7.mover?.();
  const last=painted61;
  if(last&&last.a===a&&last.tilt===tilt&&last.s===s&&pad61){
   const x=last.cx-cx,y=last.cy-cy,X=s*(x*Math.cos(a)-y*Math.sin(a)),Y=s*Math.cos(tilt)*(x*Math.sin(a)+y*Math.cos(a));
   if(Math.max(Math.abs(X),Math.abs(Y))<pad61-2){
    // Una cámara ortográfica se desplaza sin deformarse. Ambas capas se mueven juntas y
    // en píxeles enteros de pantalla para que las líneas no se ablanden.
    const dpr=devicePixelRatio||1,snap=v=>Math.round(v*dpr)/dpr;
    canvas.style.transform=glass.style.transform='translate3d('+snap(X)+'px,'+snap(Y)+'px,0)';return
   }
  }
  schedule()
 }

 const buffer=document.createElement('canvas'),bg=buffer.getContext('2d');let pixels,zbuf,packed63,towerKey63;
 // Use native byte order and the canvas's exact Uint8Clamped rounding.
 const shade63=new Uint8ClampedArray([0,0,0,255]),word63=new Uint32Array(shade63.buffer);
 function modelColors65(f,style){
  const blue=blue65.palette(style),t=style===cityStyle?[79,113,149]:[[123,94,73],[47,73,102],[137,65,105],[60,60,67]][theme],hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  if(blue&&f.tone){const [lo,hi]=blue.towers[f.tone];return [hex(lo),hex(hi),hex(blue.edge)]}
  return [t.map(v=>v+10),t.map(v=>v+75),t.map(v=>v*.62)]
 }
 function near65(co,si,ct,st){
  return models60.filter(f=>{
   const x=(f.a+f.c)/2-cx,y=(f.b+f.d)/2-cy,R=s*(f.c-f.a+f.d-f.b)/2;
   return Math.abs(s*(x*co-y*si))<w/2+R&&Math.abs(s*ct*(si*x+co*y))<h/2+R+s*st*f.peak
  })
 }
 // Respaldo sin GPU: las mismas mallas, con búfer de profundidad por software. Al mover
 // puede bajar la resolución interna, nunca la geometría ni los helipuertos.
 function towers(co,si,ct,st,style){
  const budget=busy61?quality62.spec.moving:quality62.spec.mesh;
  const Q=Math.min(ratio,Math.sqrt(budget/(w*h))),W0=Math.round(w*Q),H0=Math.round(h*Q),scale=s*Q;
  const list=near65(co,si,ct,st);
  if(!list.length)return 0;
  // Reuse only the opaque geometry pass. Labels and pads still update independently.
  const key63=[cx,cy,s,a,tilt,w,h,W0,H0,Q,theme,style===cityStyle,blue65.level].join('|');
  if(towerKey63!==key63){
  if(!pixels||buffer.width!==W0||buffer.height!==H0){
   buffer.width=W0;buffer.height=H0;pixels=bg.createImageData(W0,H0);zbuf=new Float32Array(W0*H0);packed63=new Uint32Array(pixels.data.buffer)
  }
  const rgb=pixels.data;rgb.fill(0);zbuf.fill(-1e6);
  for(const f of list){
   const {v,proj:p,ix}=f,[lo,hi]=modelColors65(f,style);
   for(let i=0;i<v.length;i+=3){
    const x=v[i]-cx,y=v[i+1]-cy,q=x*si+y*co,z=v[i+2];
    p[i]=W0/2+scale*(x*co-y*si);p[i+1]=H0/2+scale*(q*ct-z*st);p[i+2]=scale*(z*ct+q*st)
   }
   for(let i=0;i<ix.length;i+=3){
    const A=3*ix[i],B=3*ix[i+1],D=3*ix[i+2],x=p[A],y=p[A+1],q=p[A+2],u=p[B]-x,r=p[B+1]-y,b=p[B+2]-q,j=p[D]-x,k=p[D+1]-y,l=p[D+2]-q,det=u*k-r*j;
    if(Math.abs(det)<.0001)continue;
    const x0=Math.max(0,Math.ceil(x+Math.min(0,u,j))),x1=Math.min(W0-1,Math.floor(x+Math.max(0,u,j))),y0=Math.max(0,Math.ceil(y+Math.min(0,r,k))),y1=Math.min(H0-1,Math.floor(y+Math.max(0,r,k)));
    if(x0>x1||y0>y1)continue;
    const nx=(r*l-b*k)/det,ny=(b*j-u*l)/det,shade=(6+(.62-.47*nx-.65*ny)*61/Math.sqrt(1+nx*nx+ny*ny))/65;
    for(let n=0;n<3;n++)shade63[n]=lo[n]+(hi[n]-lo[n])*shade;
    const color63=word63[0];
    for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
     const m=((X-x)*k-(Y-y)*j)/det,n=(u*(Y-y)-r*(X-x))/det;if(m<-.00001||n<-.00001||m+n>1.00001)continue;
     const idx=Y*W0+X,Z=q+m*b+n*l;if(Z<=zbuf[idx])continue;zbuf[idx]=Z;
     packed63[idx]=color63
    }
   }
  }
  for(let i=W0;i<zbuf.length-W0;i++)if(zbuf[i]>-1e5&&zbuf[i]-Math.min(zbuf[i+1],zbuf[i-1],zbuf[i-W0],zbuf[i+W0])>8){
   for(let j=4*i;j<4*i+3;j++)rgb[j]*=.77
  }
  bg.putImageData(pixels,0,0);towerKey63=key63;
  }
  g.imageSmoothingQuality='high';g.drawImage(buffer,0,0,w,h);
  if(padsOn&&s>=15)for(const [e,x,y] of roofPads){
   const u=x-cx,v=y-cy,q=u*si+v*co,X=w/2+s*(u*co-v*si),Y=h/2+s*(q*ct-e/32*st);
   if(X<0||Y<0||X>=w||Y>=h||zbuf[Math.floor(Y*Q)*W0+Math.floor(X*Q)]>scale*(e/32*ct+q*st)+3)continue;
   const R=clamp(s*.23,5,15);
   g.save();g.translate(X,Y);g.scale(1,Math.max(.58,ct));g.lineWidth=1.3;
   g.fillStyle='#34597ed9';g.strokeStyle='white';g.beginPath();g.arc(0,0,R,0,Math.PI*2);g.fill();g.stroke();
   g.fillStyle='white';g.textAlign='center';g.textBaseline='middle';g.font='bold '+R*1.45+'px "Barlow Semi Condensed",system-ui';g.fillText('H',0,0);g.restore()
  }
  return list.length
 }

 // Lleva el encuadre al mapa 2D, también al cerrar con Escape o el botón Atrás.
 function leave65(){
  if(!travelled61)return;travelled61=false;
  map.setView([-cy,cx],Math.min(7,Math.max(map.getMinZoom(),Math.log2(s))),{animate:false})
 }
 // ------------------------------------------------ escena WebGL2 ---
 let engine=null,tried65='',blocks65=null,shown65=0,target65=0,since65=0;
 function gpu65(){
  if(engine65.mode==='canvas'||typeof Edificios65==='undefined')return null;
  if(tried65!==engine65.mode&&!engine){
   tried65=engine65.mode;
   engine=Edificios65.create(glass,{force:engine65.mode==='gpu',onchange(){painted61=null;schedule()}});
   if(engine){
    build60();
    blocks65=features.building.filter(f=>!covered60.has(f)).sort((l,r)=>(l.b>>5)-(r.b>>5)||(l.a>>5)-(r.a>>5)||l.a-r.a);
    blocks65.forEach((f,i)=>{f.rise=height65(f);f.slot65=i});
    engine.scene(models60,blocks65)
   }
  }
  return engine?.ready?engine:null
 }
 const height65=f=>clamp(.13+Math.sqrt((f.c-f.a)*(f.d-f.b))*.21,.16,.72);
 function vector65(p,x,y,size,z,pixels){
  const c=document.createElement('canvas');c.width=Math.round(size[0]*pixels);c.height=Math.round(size[1]*pixels);
  const q=c.getContext('2d');q.fillStyle=p.sea;q.fillRect(0,0,c.width,c.height);q.setTransform(pixels,0,0,pixels,-x*pixels,-y*pixels);q.lineJoin=q.lineCap='round';
  const pad=8/pixels;layer.paintGround(q,pixels,z,p,f=>f.c>=x-pad&&f.a<=x+size[0]+pad&&f.d>=y-pad&&f.b<=y+size[1]+pad,false);return c
 }
 // Color del mar tomado del propio mapa, para que no se note dónde termina.
 const seas7=new Map(),dot7=document.createElement('canvas').getContext('2d',{willReadFrequently:true});dot7.canvas.width=dot7.canvas.height=1;
 function sea7(rows,p){
  if(!layer.showBuildings||!layer.detail)return p.sea;
  const key=[p.sea,p===cityStyle,theme,blue65.level].join('|');
  if(!seas7.has(key)){
   const r=rows.find(r=>r.entry&&r.x<=8&&r.x+r.size>8&&r.y<=8&&r.y+r.size>8);if(!r)return p.sea;
   const im=atlas61.color(r.entry,p),k=im.width/r.size;
   dot7.drawImage(im,(8-r.x)*k,(8-r.y)*k,1,1,0,0,1,1);seas7.set(key,'#'+[...dot7.getImageData(0,0,1,1).data].slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join(''))
  }
  return seas7.get(key)
 }
 function scene65(gl,co,si,ct,st,rx,ry,p,visible){
  const start=performance.now(),limit=busy61?7:26,time=()=>performance.now()-start<limit,raster=layer.showBuildings&&layer.detail;
  let z=level65(rx,ry,ct),waiting=false;const look=p===cityStyle?'game':'t'+theme;
  const tint=look+'|'+blue65.level,ground=[],relief=[],key65=r=>'r'+r.path+'|'+tint;
  let rows=rows65(z,co,si,ct,rx,ry);
  // Al cruzar un nivel de zoom mantiene el anterior hasta tener el nuevo completo, con su
  // relieve. Así los techos no se aplanan ni saltan a mitad de un pellizco.
  if(raster&&shown65&&shown65!==z){
   if(target65!==z){target65=z;since65=start;setTimeout(schedule,2600)}
   let ready=start-since65>2500;
   if(!ready){
    ready=true;
    for(const r of rows){
     if(!r.entry){request65(r);if(!atlas61.failed(r.path))ready=false;continue}
     if(!gl.has(key65(r))){if(time())gl.warm(key65(r),()=>atlas61.color(r.entry,p),()=>atlas61.drop(r.entry));else{ready=false;waiting=true}}
     if(s>=9&&z>=3){const data=relief65(r);if(data===undefined)ready=false;else if(data&&!gl.has('q'+key65(r))){if(time())gl.warm('q'+key65(r),()=>atlas61.roofs(r.entry,p),()=>atlas61.drop(r.entry));else{ready=false;waiting=true}}}
    }
   }
   const before=ready?null:rows65(shown65,co,si,ct,rx,ry);
   if(before&&before.length<=170&&before.every(r=>r.entry)){z=shown65;rows=before}
  }
  if(shown65!==z)shown65=target65=z;
  const solid=s>=9&&z>=3;
  let open=0;const covered=[],detail=[];
  // Mejor tesela disponible y, mientras llega, la de un nivel menor.
  for(const r of rows){
   const place={x:r.x,y:r.y,w:r.size,h:r.size};let done=false;
   if(raster&&!r.entry)request65(r);
   if(raster&&r.entry){
    const id=key65(r);
    if(gl.has(id)||time()){
     ground.push({key:id,...place,make:()=>atlas61.color(r.entry,p),after:()=>atlas61.drop(r.entry)});done=true;covered.push(r);
     if(solid){const data=relief65(r),top='q'+id;if(data){if(gl.has(top)||time())relief.push({key:top,make:()=>atlas61.roofs(r.entry,p),after:()=>atlas61.drop(r.entry),id:r.path,data,...place});else waiting=true}}
    }else waiting=true
   }
   if(done)continue;
   open++;
   if(raster)for(let up=1;up<=3&&z-up>=2;up++){
    const [,Y,X]=r.path.split('/')[1].replace('.jpg','').split(',').map(Number),n=2**up,Z=z-up,path=Z+'/'+Z+','+(Y>>up)+','+(X>>up)+'.jpg',e=atlas61.peek(path);
    if(!e)continue;
    const id='r'+path+'|'+tint;if(!gl.has(id)&&!time()){waiting=true;continue}
    detail.push({key:id,...place,uv:[(X%n)/n,(Y%n)/n,1/n,1/n],make:()=>atlas61.color(e,p),after:()=>atlas61.drop(e)});covered.push(r);done=true;break
   }
   // Sin tesela ni nivel previo: suelo vectorial local, también sin conexión.
   if(!done&&(!raster||atlas61.failed(r.path)||performance.now()-requests61.get(r.path)>700)){
    const px=quality62.mode==='High'?512:quality62.mode==='Mid'?384:256,id='v'+r.path+'|'+look+px;
    if(gl.has(id)||time())detail.push({key:id,...place,make:()=>vector65(p,r.x,r.y,[r.size,r.size],Math.max(2,Math.min(7,Math.round(Math.log2(s)))),px/r.size)});else waiting=true
   }
  }
  ground.unshift(...detail);
  if(open||cx-rx<0||cy-ry<0||cx+rx>W||cy+ry>H)ground.unshift({key:'base|'+look,x:0,y:0,w:W,h:H,make:()=>vector65(p,0,0,[W,H],2,2.5)});
  const list=layer.showBuildings?near65(co,si,ct,st):[];
  const hidden=f=>{const x=(f.a+f.c)/2,y=(f.b+f.d)/2;return solid&&covered.some(r=>x>=r.x&&x<r.x+r.size&&y>=r.y&&y<r.y+r.size)};
  const shapes=layer.showBuildings&&s>=3?blocks65.filter(f=>visible(f)&&!hidden(f)).map(f=>f.slot65):[];
  const blue=blue65.palette(p),block=blue?blue.block:game3?{roof:'#a9bfd4',light:'#8aa6c4',dark:'#6986aa',edge:'#526e90'}:[
   {roof:'#f7dfbf',light:'#ca997c',dark:'#98695d',edge:'#744c42'},{roof:'#a0c2dd',light:'#627e9c',dark:'#354767',edge:'#1b2941'},
   {roof:'#ffb8cc',light:'#cb729a',dark:'#814465',edge:'#4b203e'},{roof:'#bbbcc6',light:'#6a6977',dark:'#41414b',edge:'#16161c'}][theme];
  const scale=quality62.mode==='Low'?1:ratio;
  const ok=gl.draw({w,h,ratio:scale,cx,cy,s,a,tilt,sea:sea7(rows,p),ground,relief,rise:rise65,shapes,block,
   edge:blue?blue.edge:game3?'#526e90':p.curb,crisp:quality62.mode==='High',lines:quality62.mode!=='Low',busy:busy61,
   models:list.map(f=>{const [lo,hi,edge]=modelColors65(f,p),mine=entries65.has(f.id);return {i:models60.indexOf(f),lo,hi,edge:mine?accent65:edge,accent:mine}}),
   pads:padsOn&&s>=15&&layer.showBuildings?roofPads:[]});
  if(!ok)return null;
  if(waiting||gl.pending)schedule();
  return {shapes:shapes.length,models:list.length,roofs:relief.length}
 }

 let game3=true,padsOn=true;
 const menu=el('div','','city6');d.append(menu);
 const centro7=control(menu,'🏙️','Downtown',()=>{travelled61=true;cx=290.6;cy=322.6;s=clamp(Math.min(d.clientWidth/15,d.clientHeight/18),22,62);a=.18;tilt=.94;schedule()});
 const padBtn=control(menu,'H','Helipuertos y helicópteros vistos',()=>{padsOn=!padsOn;schedule()});padBtn.innerHTML='<i aria-hidden="true">🚁</i><span>Helipuertos</span>';
 const selector=el('select',''),caja7=el('label','','calidad3');selector.setAttribute('aria-label','Calidad gráfica en 3D');
 for(const q of quality62.options)selector.add(new Option(quality62.nombre(q),q));
 selector.value=quality62.mode;const aguja7=el('i','');aguja7.setAttribute('aria-hidden','true');aguja7.innerHTML=quality62.reloj(quality62.mode);caja7.append(aguja7,selector);menu.append(caja7);
 let redraw62=false;
 selector.onchange=()=>quality62.set(selector.value);
 window.addEventListener('quality62',()=>{
  selector.value=quality62.mode;aguja7.innerHTML=quality62.reloj(quality62.mode);
  if(d.open){redraw62=true;busy61=false;schedule()}
 });
 window.addEventListener('blue65',schedule);window.addEventListener('engine65',()=>{painted61=null;schedule()});
 function paint(){
  frame=0;if(!d.open)return;
  pad61=Math.min(130,Math.round(Math.min(d.clientWidth,d.clientHeight)*.20));
  w=d.clientWidth+2*pad61;h=d.clientHeight+2*pad61;
  if(!painted61||canvas.style.width!==w+'px'||canvas.style.height!==h+'px'||canvas.style.left!==-pad61+'px')canvas.style.cssText=glass.style.cssText='will-change:transform;position:absolute;left:-'+pad61+'px;top:-'+pad61+'px;width:'+w+'px;height:'+h+'px;';
  else if(canvas.style.transform)canvas.style.transform=glass.style.transform='';
  const profile=quality62.spec;
  const gl=gpu65(),dpr=devicePixelRatio||1,sharp=quality62.mode==='High'?(dpr<1.5?2:dpr):dpr*profile.scale;
  // En High la escala interna coincide con la pantalla. Con GPU las etiquetas van aparte
  // y conservan siempre la resolución del dispositivo.
  ratio=Math.min(profile.dpi,sharp,Math.sqrt(profile.pixels/(w*h)));
  const area=ratio;if(gl)ratio=Math.min(dpr,3,Math.sqrt(6000000/(w*h)));
  canvas.dataset.quality=quality62.mode;painted61={cx,cy,a,tilt,s};
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  }
  const co=Math.cos(a),si=Math.sin(a),ct=Math.cos(tilt),st=Math.sin(tilt),p=styles[theme];game3=p===cityStyle;
  padBtn.setAttribute('aria-pressed',padsOn);
  const rx=(Math.abs(co)*w+Math.abs(si)*h/ct)/(2*s)+3,ry=(Math.abs(si)*w+Math.abs(co)*h/ct)/(2*s)+3;
  const visible=f=>f.c>=cx-rx&&f.a<=cx+rx&&f.d>=cy-ry&&f.b<=cy+ry;
  const depth=f=>si*(f.a+f.c)+co*(f.b+f.d);
  let shapes=!gl&&layer.showBuildings&&s>=3?features.building.filter(f=>visible(f)&&!covered60.has(f)):[];
  const blue=blue65.palette(p),[roof,light,dark,edge]=blue?[blue.block.roof,blue.block.light,blue.block.dark,blue.edge]:game3?['#a9bfd4','#8aa6c4','#6986aa','#526e90']:[
   ['#f7dfbf','#ca997c','#98695d','#744c42'],['#a0c2dd','#627e9c','#354767','#1b2941'],
   ['#ffb8cc','#cb729a','#814465','#4b203e'],['#bbbcc6','#6a6977','#41414b','#16161c']
  ][theme];
  let count=0,detailed=0,roofs=0;g.setTransform(ratio,0,0,ratio,0,0);
  if(gl){
   const label=ratio;ratio=area;const drawn=scene65(gl,co,si,ct,st,rx,ry,p,visible);ratio=label;
   if(!drawn){glass.style.display='none';painted61=null;schedule();return}
   g.clearRect(0,0,w,h);glass.style.display='';canvas.dataset.motor='webgl2';
   detailed=drawn.models;roofs=drawn.roofs;count=drawn.shapes
  }else{
  glass.style.display='none';canvas.dataset.motor='canvas';g.fillStyle=p.sea;g.fillRect(0,0,w,h);
  g.save();g.translate(w/2,h/2);g.scale(s,s*ct);g.rotate(a);g.translate(-cx,-cy);
  g.lineJoin=g.lineCap='round';
  const context61=detailedGround(co,si,ct,st,rx,ry,p,visible);
  if(context61.solid)shapes=shapes.filter(f=>!context61.available.some(r=>(f.a+f.c)/2>=r.x&&(f.a+f.c)/2<r.x+r.size&&(f.b+f.d)/2>=r.y&&(f.b+f.d)/2<r.y+r.size));
  shapes.sort((l,r)=>depth(l)-depth(r));
  const height=height65;
  g.fillStyle='#11092148';
  for(const f of shapes){
   const offset=height(f)*.68;
   g.save();g.translate((co+si)*offset,(co-si)*offset);g.fill(f.path,'evenodd');g.restore()
  }
  g.restore();g.lineJoin='round';g.lineWidth=.75;g.strokeStyle=edge;
  for(const f of shapes){
   const mx=(f.a+f.c)/2-cx,my=(f.b+f.d)/2-cy;
   const X=w/2+s*(co*mx-si*my),Y=h/2+s*ct*(si*mx+co*my);
   const margin=(f.c-f.a+f.d-f.b)*s/2,lift=height(f)*s*st;
   if(X<-margin||X>w+margin||Y<-margin||Y>h+margin+lift)continue;
   count++;
   const faces=[];
   for(const ring of f.walls){
    let last=ring.at(-1);
    for(const point of ring){
     const vx=point[0]-last[0],vy=point[1]-last[1];
     const u=s*(co*vx-si*vy),v=s*ct*(si*vx+co*vy);
     const x=w/2+s*(co*(last[0]-cx)-si*(last[1]-cy)),y=h/2+s*ct*(si*(last[0]-cx)+co*(last[1]-cy));
     if(Math.abs(u)>.03)faces.push({x,y,u,v,order:y+v/2});
     last=point
    }
   }
   faces.sort((l,r)=>l.order-r.order);
   for(const {x,y,u,v} of faces){
    g.fillStyle=u*v>0?light:dark;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+u,y+v);g.lineTo(x+u,y+v-lift);g.lineTo(x,y-lift);g.closePath();g.fill();g.stroke()
   }
   g.save();g.translate(w/2,h/2-lift);g.scale(s,s*ct);g.rotate(a);g.translate(-cx,-cy);
   g.fillStyle=roof;g.fill(f.path,'evenodd');g.lineWidth=.93/s;g.stroke(f.path);g.restore()
  }
  detailed=layer.showBuildings?towers(co,si,ct,st,p):0;roofs=context61.roofs
  }
  count+=detailed+roofs;
  legend.textContent=!layer.showBuildings?'Edificios ocultos en Apariencia':detailed?'Modelos y alturas aproximadas':roofs?'Relieve estimado de techos':'Alturas ilustrativas';
  if(nivel7()!=='no'){
   const occupied=[],zoom=Math.max(0,Math.log2(s)),aire=nivel7()==='pocos'?1.35:1;
   g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=3.5;g.strokeStyle='#1f1128e0';g.fillStyle='#fffafe';
   for(const r of padsOn?[...(window.pads67||[]),...rotulos7]:rotulos7){
    const [name,x,y,z]=r;if(r.length<5?zoom<z-.7:!visible7(r,zoom))continue;
    const u=x-202-cx,v=y-206-cy,X=w/2+s*(co*u-si*v),Y=h/2+s*ct*(si*u+co*v);
    if(X<pad61+24||X>w-pad61-24||Y<pad61+146||Y>h-pad61-122||(X>w-pad61-76&&Y>h-pad61-330))continue;
    g.font=z===0?'bold 14px "Barlow Semi Condensed",system-ui':'600 12px "Barlow Semi Condensed",system-ui';
    const width=g.measureText(name).width/2+8;if(X+width>w-pad61-70&&Y>h-pad61-330)continue;
    if(X<width||X>w-width||occupied.some(([l,t,r])=>Math.abs(Y-t)<37*aire&&Math.abs(X-l)<(r+width)*aire))continue;
    occupied.push([X,Y,width]);g.strokeText(name,X,Y);g.fillText(name,X,Y)
   }
   g.restore()
  }
  verRot7();vista7.pintar?.();north.textContent='N '+((Math.round(a*180/Math.PI)%360+360)%360)+'°';
  plus.disabled=s>=200;minus.disabled=s<=far7()*1.001;up.disabled=tilt>=1.16;down.disabled=tilt<=.26;
  help.textContent=Date.now()<aviso7?{todos:'Todos los nombres',pocos:'Menos nombres',no:'Sin nombres'}[nivel7()]:!layer.showBuildings?'Activa Casas y edificios en Apariencia':vista7.ayuda?vista7.ayuda:s<3?'Acerca para ver más edificios':count?'Arrastra para explorar · ⌖ Edificio cercano':'Sin edificios aquí · Toca ⌖ para ir al más cercano'
 }
 // Si la app mueve el mapa con el 3D abierto (ver en el mapa, resaltar fichas), la cámara va al mismo sitio.
 let base7=null,turn7=0;let size7='';const mark7=()=>{const c=map.getCenter();base7=[c.lng,-c.lat,map.getZoom()]};window.addEventListener('resize',()=>turn7=Date.now());
 map.on('moveend',()=>{
  if(!d.open)return;const old=base7,now=d.clientWidth+'x'+d.clientHeight;mark7();if(now!==size7){size7=now;turn7=Date.now()}if(!old||Date.now()-turn7<900||base7.every((v,i)=>Math.abs(v-old[i])<1e-6))return;
  [cx,cy]=base7;s=clamp(2**base7[2],far7(),160);travelled61=true;vista7.mover?.();schedule()
 });
 window.vista7={d,canvas,menu,antes:padBtn,schedule,
  punto(x,y){const u=x-cx,v=y-cy,co=Math.cos(a),si=Math.sin(a);return [d.clientWidth/2+s*(co*u-si*v),d.clientHeight/2+s*Math.cos(tilt)*(si*u+co*v)]},
  ir(x,y,z){travelled61=true;cx=clamp(x,0,W);cy=clamp(y,0,H);s=clamp(z,far7(),200);vista7.mover();schedule()},
  get escala(){return s},get inclinacion(){return tilt},get ocupado(){return busy61}
 };
 function gesture(){
  const [l,r]=[...fingers.values()];
  if(!r)return {...l};
  return {x:(l.x+r.x)/2,y:(l.y+r.y)/2,len:Math.hypot(r.x-l.x,r.y-l.y),angle:Math.atan2(r.y-l.y,r.x-l.x)}
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});ancla7=null;if(fingers.size===2){const g=gesture();anclar7(g.x,g.y)}};
 canvas.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  const prev=gesture();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});const now=gesture();
  if(prev.len>5&&now.len>5){busy61=true;change(now.len/prev.len,now.angle-prev.angle,0,now)}else{pan(now.x-prev.x,now.y-prev.y);move61()}
 };
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(fingers.delete(e.pointerId)){ancla7=null;if(fingers.size===2){const g=gesture();anclar7(g.x,g.y)}if(fingers.size)return;busy61=false;clearTimeout(settle61);schedule()}};
 let rueda7=null;
 canvas.onwheel=e=>{e.preventDefault();busy61=true;idle61();const camara=()=>[cx,cy,s,a,tilt].join();if(!rueda7||!ancla7||rueda7.c!==camara()||Math.hypot(e.clientX-rueda7.x,e.clientY-rueda7.y)>4){anclar7(e.clientX,e.clientY);rueda7={x:e.clientX,y:e.clientY}}change(Math.exp(-clamp(e.deltaY,-120,120)*.002),0,0,rueda7);rueda7.c=camara()};
 d.onclose=()=>{leave65();engine?.rest();bake65.clear();shown65=0;if(redraw62){layer.redraw();redraw62=false}clearTimeout(settle61);busy61=false;painted61=null;pixels=null;zbuf=null;packed63=null;towerKey63=null;buffer.width=1;fingers.clear();cancelAnimationFrame(frame);frame=0};
 window.addEventListener('resize',schedule);
 const open=control($('zoom'),'3D','Vista 3D',async()=>{
  if(!window.meshData){open.setAttribute('aria-busy','true');try{await mallas7()}catch{alert('No se pudo cargar la vista 3D. Revisa la conexión.');return}finally{open.removeAttribute('aria-busy')}if(d.open)return}
  const c=map.getCenter();cx=c.lng;cy=-c.lat;a=0;tilt=.84;s=160;
  travelled61=false;armar7();d.showModal();mark7();size7=d.clientWidth+'x'+d.clientHeight;
  s=clamp(2**map.getZoom(),far7(),160);
  paint()
 });
 open.id='orbitOpen';open.className='dos7';open.innerHTML='<span class="on">2D</span><span>3D</span>';$('zoom').prepend(open)
})();
try{
 for(const [id,v] of Object.entries(JSON.parse(localStorage.getItem(key+'-trip-fichas')||'{}'))){
  if(!/^f7:[A-Z]:[a-z0-9-]{3,80}:[0-9]{1,3}$/.test(id)||!Array.isArray(v)||!Number.isFinite(v[0])||!Number.isFinite(v[1]))continue;
  byId.set(id,{id,x:v[0],y:v[1],pos:[206-v[1],v[0]-202],poi:true,g:0,n:0,region:'',title:String(v[2]).slice(0,120),ficha:String(v[3]),tipo:String(v[4])});known.add(id)
 }
}catch{}
