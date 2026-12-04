/* Vereinfachte Umrisse (Länge, Breite), ohne Geodaten aus dem Gedächtnis gezeichnet */
const GL_LAND = {
afrika:[-5.9,35.8,-2,35.1,1,36.5,3,36.8,8.2,37,10.2,37.2,11.1,36.9,10.4,35.3,10.1,34.2,11.1,33.2,13.2,32.9,15.2,32.4,19,30.3,20.1,32,21.6,32.9,25,31.6,29,30.9,31.2,31.5,32.3,31.3,32.5,30,33.6,27.9,35.5,24,37.2,21,38.5,18,39.4,15.6,41,14.5,43.1,12.7,43.4,11.6,44.9,10.4,48,11.2,51.2,11.8,51,10.4,50,8,47.9,4.6,45,2,42.6,-0.8,40.2,-2.9,39.2,-5,39.4,-7.5,40.5,-10.5,40.6,-14.6,37,-17.5,34.8,-19.9,35.5,-24,32.8,-26,32.9,-28.5,30,-31.2,27,-33.5,25.6,-34,22.5,-34,20,-34.8,18.4,-34.1,18.2,-32.5,16.5,-28.6,15.2,-26.5,14.5,-22.5,11.8,-17.2,13.7,-12,12.3,-6,9.3,-1.5,9.4,0.3,9.6,3.8,8.7,4.4,6,4.3,4,6.3,2,6.3,-1.6,5,-4,5.2,-7.5,4.4,-9.8,6.2,-11.5,7.4,-13.2,9,-14.5,10.5,-16.7,12.5,-16.5,13.8,-17.5,14.7,-16.5,16.1,-16,19.5,-16.9,21,-14.5,26,-13,27.7,-10.2,29.5,-9.8,31,-8.5,33.2,-6.8,34],
madagaskar:[49.3,-12,50.5,-15.5,49.5,-17.5,48.3,-22,47,-25,45.2,-25.5,43.7,-23.5,43.4,-21,44.5,-16.5,47,-15,48.5,-13.5],
eurasien:[-5.4,36.1,-4.4,36.7,-2.2,36.7,-0.7,37.6,-0.3,39.4,0.9,40.7,3.2,41.9,3,43,4.5,43.4,6,43.1,7.4,43.7,8.8,44.4,10,44,10.5,42.9,12.3,41.7,14,40.8,15.6,40,16.1,38.9,15.7,38,16.6,38.4,17.1,39,16.6,39.7,17,40.4,18.4,39.8,17.9,40.7,16.9,41.1,15.9,41.9,14.1,42.4,13,43.6,12.4,44.3,12.3,45.4,13.6,45.7,13.7,45.1,14.4,45.2,15.2,44.1,16.4,43.5,17.7,43,19.1,42,19.4,41.8,19.5,40.5,20,39.7,20.7,38.9,21.1,37.9,21.9,36.9,22.5,36.4,23.1,36.5,22.9,37.6,23.5,38,24,37.7,22.8,39,23,40.3,24,40.7,26,40.8,26.4,40,26.2,39.4,26.8,38.3,27.2,37,28.5,36.7,30.5,36.3,32.5,36.1,34.5,36.8,36,36.7,36.2,35.8,35.9,34.6,35.5,33.8,35.1,32.7,34.5,31.5,34.2,31.3,32.3,31.3,32.5,29.9,33.6,28,34.3,27.8,34.9,29.5,35,28,36.5,26,38,24,39.2,21.5,40.5,19,41.5,17,42.7,15.5,43.2,13,44,12.7,45,12.8,48.5,14,52.2,15.9,55,17,57.5,18.9,58.7,20.5,59.8,22.5,58.5,23.7,56.5,24.8,56.3,26.2,55.2,25.3,54,24.2,51.6,24.2,51.2,26,50.2,26.3,48.7,28.5,48,29.5,50,30,51.5,28,53,27,56.3,27.2,57.5,25.8,61.5,25.2,66.5,25.4,67.2,24.8,68.5,23.5,70,21,72.6,21.2,72.8,19,73.5,16,74.8,12.8,76.2,9.9,77.5,8.1,79,9.2,80.2,13,80,15.5,82,16.8,85,19.5,87,21.5,88,21.6,90.5,22.5,91.8,22.3,93.5,19.5,94.5,17,94.2,16,97.5,16.5,98,14,98.5,10.5,99.2,8.3,100.4,6,101.5,2.8,103.5,1.3,104.2,1.7,103.4,4,102.2,6.2,100.6,7.3,100,9.5,99.2,10.3,100,12.5,101.2,12.7,102.5,12.2,103.5,10.6,104.8,10,105.2,8.7,106.7,10.4,108.8,11.3,109.3,12.8,109.2,15,108.2,16.1,106.5,18.5,105.8,19,106.8,20.8,108,21.5,109.5,21.7,110.5,20.5,111.5,21.5,113.5,22.2,116.5,23,118,24.5,119.6,26,120.5,27.8,121.8,29.5,121.9,31,120.8,32.5,119.5,34.5,120.3,35.9,121.5,36.8,122.5,37.3,119,37.2,118,38.5,117.7,39,119.5,39.8,121,40.9,122.2,40.4,121.6,38.9,123.5,39.8,124.7,39.7,125,38.3,126.5,37.5,126.4,34.7,127.5,34.5,129.3,35.2,129.4,37,128.5,38.4,127.8,39.5,129.7,41,130.6,42.4,131.9,43.1,133,42.8,135.5,43.5,138,46,140.5,48.5,140.7,53.5,138.5,54.3,136.5,54.6,135,54.7,137,56,140,57.5,142,59,147,59.4,150,59.5,154,59.2,156.5,61,160,61.5,163,62.4,162,60,156,57,155.7,55,156.7,51,158.5,53,160,54.5,162,56,163.5,57.5,164.5,60,166,60.4,170,60,172,61,174.5,61.8,177.5,62.5,179.5,62.5,178.5,64.5,180,65.1,-177.5,65.5,-173,64.4,-171,66,-169.8,66.1,-171,67.5,-176,68.5,179,68.9,170,69.8,165,69.5,160,69.5,150,71,142,72.5,135,71.5,129,73,127,73.5,120,73,113.5,73.7,113,75.5,108,76.5,104.3,77.7,100,76.5,95,76,88,75.5,82,73.5,80.5,72.5,80,73.5,72,73,70,72.5,68.5,71,66.5,70.5,68.5,68.5,66,69,60,69.5,56,68.5,54,68.5,44,68.5,41,67.5,40,66.3,41,65,37.5,64.5,34.8,65.8,34,66.8,33,69,36,69.2,31.1,70.4,28,71.1,25.8,71.2,23,70.5,19,70.2,16,68.5,14,67.5,12.5,66,10.5,64.5,8,63.5,5,62,5,60.5,5.2,59,7,58,8.5,58.2,10.5,59.5,11.2,59,11.5,58,12.5,56.5,13,55.4,14.2,55.5,16,56.2,16.5,57,18,59,18.5,59.4,17.2,60.8,18.8,62.5,21.5,64,22,65.5,24,65.8,25.5,65,24.5,64,21.5,62.8,21.3,61.2,22.5,60,25,60.2,28,60.6,29.5,60,30.3,59.9,28,59.5,26,59.6,23.5,59.2,23,58.5,24.4,57.8,24,57,21.5,57.5,21,56.5,21,55.4,19.8,54.5,18.6,54.4,16.5,54.5,14.4,53.9,13,54.4,11,54,10,54.4,9.9,55.2,9.6,55.8,10.3,56.2,10.5,57.7,8.2,57,8.1,56,8.6,55,8.7,54,7.2,53.5,6,53.4,4.8,53,4.5,52.2,3.4,51.4,1.6,50.9,1.5,50,0,49.6,-1.2,49.7,-1.8,48.8,-3.5,48.8,-4.7,48.5,-4.5,47.8,-2.8,47.5,-1.9,47,-1.2,46,-1.3,44.5,-1.5,43.4,-3,43.4,-5,43.5,-8,43.7,-9.3,43.1,-8.9,42,-8.8,41,-9.4,39,-9.5,38.7,-8.9,37,-7.4,37.2,-6.2,36.7,-5.6,36],
namerika:[-168,65.5,-166.8,68.3,-163,69.7,-156.5,71.3,-150,70.5,-141,69.7,-135,69,-129,70,-124,69.4,-117,68,-108,67.8,-98,68,-94.5,72,-90,69,-86,68.5,-82,66.5,-86,64,-90,64,-94,61,-94.5,58.8,-92.5,57,-88,56.5,-85,55.3,-82.3,53,-79.5,51.5,-79,54.5,-77,56,-78,58.5,-77.5,60.5,-78,62.3,-74,62.2,-70,61,-69.5,59,-65,60.5,-64.5,60.3,-62,57.5,-60,55.5,-57,53.5,-55.8,52,-57.5,50.5,-60,50.2,-66,50.2,-69.5,48,-65,49.2,-64.2,48.6,-65.5,47.8,-64.8,46.5,-63.5,45.8,-61,45.5,-61.5,45.2,-63.5,44.6,-65.8,43.5,-66.2,44.7,-67,44.8,-69,44,-70.2,43.6,-70.7,42.9,-70,41.8,-71.5,41.3,-73.8,40.6,-74,39.7,-75,38.5,-75.1,38,-76,37,-75.8,36,-75.5,35.2,-77,34.5,-78.8,33.7,-80,32.5,-81.2,31.5,-81.3,30,-80.5,28,-80.1,26.5,-80.2,25.3,-80.8,25.1,-81.8,26,-82.8,27.8,-82.7,29,-83.7,29.9,-84.5,29.8,-85.4,29.7,-86.5,30.4,-88,30.3,-89.2,30.2,-89.2,29,-90.5,29.1,-92,29.6,-93.8,29.7,-95,29.2,-96.5,28.2,-97.2,27,-97.3,25.9,-97.5,24,-97.8,22,-97,20,-96.1,19.2,-94.5,18.2,-91.5,18.7,-90.5,20,-90.3,21.2,-88,21.5,-86.8,21.2,-87.5,19.5,-88,17,-88.3,15.8,-86,15.9,-84,15.5,-83.3,15,-83.5,12.5,-83.6,11,-82.5,9.5,-80,9.3,-79,9.5,-77.35,8.67,-77.5,8.1,-77.9,7.2,-80,7.4,-81.3,8,-82.8,8.2,-83.7,8.7,-85.7,10,-85.9,11,-87.3,12.8,-88.5,13.2,-90.5,13.8,-92.2,14.5,-94.5,16.1,-96.5,15.7,-99,16.8,-101,17.5,-103.5,18.3,-105.5,20,-105.3,21.5,-106,23,-108.5,25.5,-110.5,27.5,-112.2,29,-114.8,31.7,-114.7,30,-113.2,28.5,-112,26.5,-110.3,24.2,-109.5,23.2,-110.5,24,-112,25,-112.5,27,-114.2,28.5,-115.7,30,-116.7,31.5,-117.3,33,-118.5,34,-120.6,34.6,-121.9,36.6,-122.5,37.7,-123.8,39.5,-124.3,40.4,-124.1,43,-124,46.2,-124.7,48.3,-123,48.2,-122.5,49,-124.5,50,-127,51,-128.5,52.5,-130.2,54.5,-132,56,-134,58,-136.5,58.5,-139,59.8,-144,60,-148,60.3,-151.5,59.2,-152,60.5,-154,59,-157,58,-158,56.7,-161.5,55.3,-164.5,54.5,-162,55.5,-160.5,57.5,-162.2,58.5,-161.7,59.8,-164,60.5,-165.5,62,-164.7,63.5,-161,64.5,-163,64.5,-166,63.1,-168,65.5],
samerika:[-77.35,8.67,-76.2,8.9,-75.5,10.7,-74,11.3,-72,12.3,-71.7,11.5,-70,11.5,-68,10.6,-66,10.6,-64,10.6,-62,10.7,-61,9.9,-60.5,8.6,-58,6.8,-55,5.9,-52,4.8,-50,1.8,-50,0,-48.5,-1,-44.5,-2.5,-41,-2.9,-37,-4.8,-35.2,-5.5,-34.8,-7.1,-35.2,-9,-37,-11,-38.5,-13,-39,-15.8,-39.8,-19,-41,-22,-43.2,-23,-45.5,-23.8,-48.5,-26,-48.8,-28.5,-50.5,-31,-52.5,-33.5,-54,-34.7,-56,-34.9,-58,-34.3,-57.5,-36,-57.5,-38.2,-62,-39,-62.3,-40.8,-65,-41,-64.5,-42.5,-65.2,-44.5,-67.5,-46,-66.5,-48,-68.5,-50,-69,-51.7,-68.5,-52.4,-65.5,-54.8,-68,-55.5,-67.3,-56,-70.5,-55,-74,-52.5,-75.5,-50,-75.2,-47,-74,-44,-73.8,-42,-73.5,-39,-73.5,-37,-72,-33,-71.5,-30,-71.3,-27,-70.5,-23.5,-70.3,-18.5,-71.5,-17.5,-75,-15.5,-76.5,-13.5,-77.1,-12,-79,-8,-81.2,-6,-81.3,-4.7,-80,-3,-80.9,-2,-80.1,0,-79.5,1.5,-78.8,1.5,-77.4,4,-77.5,5.5,-77.9,7.2,-77.5,8.1],
australien:[114,-21.8,116,-20.5,118.5,-20.3,122.2,-18,123.5,-17,125,-14.5,127,-14,129.5,-14.9,130.5,-12.5,132.5,-11.2,136,-12,136.8,-12.2,135.5,-14.5,136,-15.5,137.5,-16,139.5,-17.5,141.5,-17,141.5,-13,142.5,-10.7,143.5,-14,145.5,-15,146.2,-19,150,-22.5,153,-25.5,153.5,-28.5,152.5,-32,151.2,-33.9,150.2,-37,147.5,-38,145,-38.3,143.5,-38.8,140.5,-38,138.5,-35.5,138.5,-34.9,137.5,-33.5,135.8,-34.8,134,-32.5,131,-31.5,129,-31.6,126,-32.3,123.5,-33.8,120,-34,117.5,-35,115.2,-34.3,115,-33,115.7,-31.9,114.9,-29.5,114.1,-26,113.5,-24.5],
tasmanien:[145.2,-40.8,148.3,-40.9,148,-43.2,146.5,-43.6,145.2,-42.2],
antarktis:[-180,-78,-160,-77.5,-140,-76,-120,-74,-100,-73.5,-80,-73,-74,-71,-72,-68,-67,-65,-60,-63.5,-57,-63.3,-62,-65,-65,-68,-62,-71,-60,-74,-55,-76,-45,-78,-35,-77.5,-20,-73,-10,-71,0,-70,15,-70,30,-69.5,45,-68,60,-67.5,70,-69,80,-67,100,-66,115,-66,130,-66,145,-67.5,160,-70,170,-72,180,-78,180,-90,-180,-90],
grönland:[-73,78.5,-62,81.5,-40,83.5,-25,83.5,-18,81.5,-18,77,-20,74,-22,70.5,-25,69.5,-32,68,-38,65.5,-42,62.5,-44,59.8,-48,61,-51,64,-53.5,66.5,-54,69,-52,70.5,-56,72.5,-58,75.5,-65,76.5,-70,77],
grossbritannien:[-5.7,50,-3,50.7,1.4,51.2,1.7,52.7,0.2,53.4,-0.2,54.2,-1.5,55.5,-2,57.5,-3.5,57.7,-4,58.6,-5,58.6,-6.2,57.5,-5.7,56,-5,55,-3,54.9,-3.2,53.5,-4.5,53.2,-4.2,52,-5.2,51.7,-3,51.4,-4.5,50.4],
irland:[-10,51.8,-6,52.2,-6,53.5,-5.7,54.5,-6.2,55.2,-7.5,55.3,-9,54.2,-10,53.5,-10.3,52.2],
island:[-24,65.5,-22,66.4,-18,66.2,-14.5,66.3,-13.5,65,-15,64.2,-19,63.4,-22.5,63.8],
honshu:[130.9,34,133,35.5,136,36,136.7,37.3,139,38,140,40,140.8,41.2,141.5,40,141.5,38,140.8,36,139.8,35,138,34.6,136.5,34.2,135,33.5,135,34.6,132.5,34.3],
hokkaido:[140,42,140.3,43.5,141.7,45.4,145.3,44,143.2,42,141,42.5],
kyushu:[130,33.5,131.8,33,131.5,31.5,130.2,31.2,129.8,32.8],
sumatra:[95.3,5.5,98,4,100.5,2,103.5,-1,106,-3,105.8,-5.9,102.3,-4,100,-1.5,98.5,1.5,97.5,3.5],
java:[105.2,-6.8,108,-6.2,111,-6.5,114.5,-7.8,113,-8.5,110,-8,106.5,-7.5],
borneo:[109,1.5,111,1.8,113,3.2,115,5,117,6.9,119,5.2,117.8,1,117.5,-0.5,116.5,-3.5,114.5,-4,111,-3.2,110.2,-2,109,-0.5],
sulawesi:[119.5,0.5,121,1.2,125,1.5,124.5,0.2,122,-0.8,123,-1.5,121.5,-3,123,-4.5,122,-5.5,120.5,-5.5,119.5,-3.5,119.5,-0.5],
neuguinea:[131,-0.8,134,-0.8,135,-3.3,138,-1.7,141,-2.5,145,-4.5,147.5,-6,147.8,-8,150,-10.3,147,-10,143.5,-9,141,-9,138.5,-8.5,137.5,-5.5,135,-4.5,133,-4,132,-2.8,131,-1.5],
luzon:[120.5,18.5,122.2,18.5,122,16,124,13,123.5,13.8,121,14,120,14.5,120.2,16.5],
mindanao:[122,7,123.5,8.5,125.5,9.5,126.5,7,125.5,5.7,124,6.5,122.5,6.9],
nz_nord:[172.7,-34.4,175,-36.5,178.5,-37.7,177,-39.5,176,-41.5,174.8,-41.3,175,-39.5,173.8,-39.2,174.5,-37],
nz_sued:[172.7,-40.5,174.3,-41.7,173,-43.8,171,-44.5,170.5,-46,168,-46.7,166.5,-46.2,168,-44,170.5,-43,172.5,-40.6],
srilanka:[79.8,9.5,81.5,8,81.8,7,80.5,5.9,79.8,6.5,79.8,8.5],
kuba:[-84.9,21.9,-82.5,23.1,-80,23,-77.5,21.5,-74.2,20.2,-77.2,19.9,-78.5,21.5,-81.5,22.2,-83.5,22],
hispaniola:[-74.4,18.5,-72.5,19.9,-70,19.8,-68.4,18.6,-70,18.2,-71.5,17.7],
taiwan:[121,25,122,25,121.5,23,120.8,22,120.1,23],
neufundland:[-59.3,47.6,-55.5,51.5,-53.5,49.5,-52.7,47.5,-54,46.8,-57,47.5],
baffin:[-80,73.5,-74,72,-68,70,-62,66.5,-64,64,-68,62.5,-73,64.5,-78,65,-76,68,-84,70],
kreta:[23.5,35.5,24.5,35.4,26.3,35.2,26.2,35,24,35,23.5,35.2],
zypern:[32.3,35,33.5,35.4,34.5,35.7,34,35,33,34.6],
korsika:[8.6,41.4,8.7,42.6,9.4,43,9.5,42,9.2,41.4],
sizilien:[12.4,37.8,15.6,38.2,15.1,36.7,12.5,37.6],
sardinien:[8.2,41,9.7,40.9,9.6,39.2,8.4,39],
sachalin:[142,46,143.5,49,143,52,142.5,54,142,50]
};
const GL_WATER = {
schwarzesmeer:[28,41.2,28.7,43.5,30,45.5,31.5,46.6,33.5,46,34,44.5,35.5,45.2,37.5,47,38.5,46.5,37,45.2,39.5,43.5,41.5,41.8,41,41,38,41,35.5,41.8,33,42,31,41.2,29,41.2],
kaspisches:[49,46.5,51.5,47,53,46.8,53,45,51,44.5,50.5,42.5,51.5,41,53,40,53.9,37.3,52,36.7,50,37,49,38.5,48.8,40,49.8,40.5,50.2,40.3,49,42,47.5,43,47,44.5,47.7,45.5,48.5,46.5]
};

/* ---------- Globus: orthografische Projektion, Gradnetz, Halbkugeln ---------- */
const GD = Math.PI / 180, GR = 170, GC = 200;
const GF = {   // Merkmale des Gradnetzes
  aequator: { n: "Äquator", t: "lat", v: 0, c: "#d62d2d" },
  krebs: { n: "Wendekreis des Krebses", t: "lat", v: 23.44, c: "#e8892b" },
  steinbock: { n: "Wendekreis des Steinbocks", t: "lat", v: -23.44, c: "#e8892b" },
  nordpolar: { n: "Nördlicher Polarkreis", t: "lat", v: 66.56, c: "#2aa3c9" },
  suedpolar: { n: "Südlicher Polarkreis", t: "lat", v: -66.56, c: "#2aa3c9" },
  null: { n: "Nullmeridian", t: "lon", v: 0, c: "#1f9d55" },
  gegen: { n: "180°-Meridian (Gegenmeridian)", t: "lon", v: 180, c: "#8a3fd1" },
  nordpol: { n: "Nordpol", t: "pt", lat: 90, lon: 0 },
  suedpol: { n: "Südpol", t: "pt", lat: -90, lon: 0 },
  nord: { n: "Nordhalbkugel", t: "hemi", lat: 90, lon: 0, c: "#ff8c3c" },
  sued: { n: "Südhalbkugel", t: "hemi", lat: -90, lon: 0, c: "#3c82ff" },
  ost: { n: "Osthalbkugel", t: "hemi", lat: 0, lon: 90, c: "#2fb35a" },
  west: { n: "Westhalbkugel", t: "hemi", lat: 0, lon: -90, c: "#c03cc8" },
  afrika: { n: "Afrika", t: "kont" }, europa: { n: "Europa", t: "kont" }, asien: { n: "Asien", t: "kont" }, namerika: { n: "Nordamerika", t: "kont" },
  samerika: { n: "Südamerika", t: "kont" }, australien: { n: "Australien", t: "kont" }, antarktis: { n: "Antarktis", t: "kont" },
  pazifik: { n: "Pazifischer Ozean", t: "ozean" }, atlantik: { n: "Atlantischer Ozean", t: "ozean" }, indik: { n: "Indischer Ozean", t: "ozean" },
  arktis: { n: "Arktischer Ozean", t: "ozean" }, suedmeer: { n: "Südlicher Ozean", t: "ozean" }
};
const glVec = (lon, lat) => { const p = lat * GD, l = lon * GD, c = Math.cos(p); return [c * Math.sin(l), Math.sin(p), c * Math.cos(l)]; };
function glView(v, w) {   // Weltvektor -> Bildschirmvektor (z zeigt zum Betrachter)
  const a = -v.lon * GD, x1 = w[0] * Math.cos(a) + w[2] * Math.sin(a), z1 = -w[0] * Math.sin(a) + w[2] * Math.cos(a);
  const t = v.lat * GD, y1 = w[1] * Math.cos(t) - z1 * Math.sin(t), z2 = w[1] * Math.sin(t) + z1 * Math.cos(t);
  return [x1, y1, z2];
}
const glXY = p => [GC + GR * p[0], GC - GR * p[1]];
function glInv(v, sx, sy) {   // Bildschirm -> [lon, lat] oder null
  const x = (sx - GC) / GR, y = (GC - sy) / GR, r2 = x * x + y * y; if (r2 > 1) return null;
  const z = Math.sqrt(1 - r2), t = v.lat * GD, y1 = y * Math.cos(t) + z * Math.sin(t), z1 = -y * Math.sin(t) + z * Math.cos(t);
  let lon = v.lon + Math.atan2(x, z1) / GD; lon = ((lon + 540) % 360) - 180;
  return [lon, Math.asin(Math.max(-1, Math.min(1, y1))) / GD];
}
const f1 = n => n.toFixed(1);
function glLine(pts, v) {   // sichtbare Teile einer Linie (lon/lat-Punkte) als Pfad
  let d = "", prev = null;
  const limb = (a, b) => { const t = a[2] / (a[2] - b[2]), m = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])], L = Math.hypot(m[0], m[1]) || 1, e = glXY([m[0] / L, m[1] / L]); return f1(e[0]) + " " + f1(e[1]); };
  pts.forEach(q => {
    const p = glView(v, glVec(q[0], q[1])), cv = p[2] > 0;
    if (prev) { const pv = prev[2] > 0; if (pv && cv) { const s = glXY(p); d += "L" + f1(s[0]) + " " + f1(s[1]); } else if (pv) d += "L" + limb(prev, p); else if (cv) { const s = glXY(p); d += "M" + limb(prev, p) + "L" + f1(s[0]) + " " + f1(s[1]); } }
    else if (cv) { const s = glXY(p); d += "M" + f1(s[0]) + " " + f1(s[1]); }
    prev = p;
  });
  return d;
}
const glLat = lat => { const a = []; for (let l = -180; l <= 180; l += 2) a.push([l, lat]); return a; };
const glLon = lon => { const a = []; for (let l = -90; l <= 90; l += 2) a.push([lon, l]); return a; };
function glPoly(flat, v) {   // gefülltes Polygon: unsichtbare Punkte auf den Rand klemmen
  const pts = []; const n = flat.length / 2;
  for (let i = 0; i < n; i++) {
    const a = glVec(flat[2 * i], flat[2 * i + 1]), j = (i + 1) % n, b = glVec(flat[2 * j], flat[2 * j + 1]);
    const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), ang = Math.acos(dot), k = Math.max(1, Math.ceil(ang / (3 * GD)));
    for (let s = 0; s < k; s++) { const t = s / k, m = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])], L = Math.hypot(...m); pts.push(glView(v, m.map(c => c / L))); }
  }
  if (!pts.some(p => p[2] > 0)) return "";
  return "M" + pts.map(p => { let x = p[0], y = p[1]; if (p[2] <= 0) { const L = Math.hypot(x, y) || 1; x /= L; y /= L; } const s = glXY([x, y]); return f1(s[0]) + " " + f1(s[1]); }).join("L") + "Z";
}
const glDisc = () => `M${GC - GR} ${GC}A${GR} ${GR} 0 1 0 ${GC + GR} ${GC}A${GR} ${GR} 0 1 0 ${GC - GR} ${GC}Z`;
function glHemi(id, v) {   // Fläche einer Halbkugel (Pfad, evenodd)
  const F = GF[id], a = glView(v, glVec(F.lon, F.lat)), axy = Math.hypot(a[0], a[1]);
  if (axy < 1e-3) return a[2] > 0 ? glDisc() : "";
  const e1 = [-a[1] / axy, a[0] / axy, 0], e2 = [a[1] * e1[2] - a[2] * e1[1], a[2] * e1[0] - a[0] * e1[2], a[0] * e1[1] - a[1] * e1[0]];
  const ring = []; for (let i = 0; i < 180; i++) { const t = i * 2 * GD, p = [Math.cos(t) * e1[0] + Math.sin(t) * e2[0], Math.cos(t) * e1[1] + Math.sin(t) * e2[1], Math.cos(t) * e1[2] + Math.sin(t) * e2[2]]; let x = p[0], y = p[1]; if (p[2] <= 0) { const L = Math.hypot(x, y) || 1; x /= L; y /= L; } ring.push(glXY([x, y])); }
  const d = "M" + ring.map(q => f1(q[0]) + " " + f1(q[1])).join("L") + "Z";
  let tp; if (a[2] > 0) tp = [GC, GC]; else { const r = (Math.abs(a[2]) + 1) / 2; tp = glXY([a[0] / axy * r, a[1] / axy * r]); }
  let inside = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > tp[1]) != (yj > tp[1]) && tp[0] < (xj - xi) * (tp[1] - yi) / (yj - yi) + xi) inside = !inside; }
  return inside ? d : glDisc() + d;
}
/* Abstand (in Grad) eines Punktes zu einem Merkmal */
function glDist(id, lon, lat) {
  const F = GF[id];
  if (F.t == "lat") return Math.abs(lat - F.v);
  if (F.t == "pt") return F.lat > 0 ? 90 - lat : 90 + lat;
  const dl = (lon - F.v) * GD;
  if (Math.cos(dl) >= 0) return Math.asin(Math.min(1, Math.abs(Math.sin(dl)) * Math.cos(lat * GD))) / GD;
  return 90 - Math.abs(lat) + 0;
}
const glHemiOk = (id, lon, lat) => id == "nord" ? lat > 0 : id == "sued" ? lat < 0 : id == "ost" ? Math.sin(lon * GD) > 0 : Math.sin(lon * GD) < 0;
function glPick(lon, lat, tg) {   // welches Merkmal wurde getroffen?
  const TOL = 4.5, lines = Object.keys(GF).filter(k => ["lat", "lon", "pt"].includes(GF[k].t)), T = GF[tg];
  if (T.t == "kont") { const w = glWhere(lon, lat); const kk = Object.keys(GF).find(k => (GF[k].t == "kont" || GF[k].t == "ozean") && GF[k].n == w.name); if (w.name == T.n) return tg; return kk || "ozean"; }
  if (T.t == "ozean") { const w = glWhere(lon, lat); if (w.name == T.n) return tg; return Object.keys(GF).find(k => (GF[k].t == "kont" || GF[k].t == "ozean") && GF[k].n == w.name) || "ozean"; }
  if (T.t != "hemi") { if (glDist(tg, lon, lat) <= TOL) return tg; }
  let best = null, bd = TOL; lines.forEach(k => { if (k == tg) return; const d = glDist(k, lon, lat); if (d < bd) { bd = d; best = k; } });
  if (T.t != "hemi") return best || (lat >= 0 ? "nord" : "sued");
  if (best && (best == "aequator" || best == "null" || best == "gegen") && glDist(best, lon, lat) < 3) return best;
  if (glHemiOk(tg, lon, lat)) return tg;
  return { nord: "sued", sued: "nord", ost: "west", west: "ost" }[tg];
}

/* ---------- Darstellung ---------- */
const GTOG = [["aequator", "Äquator"], ["null", "Nullmeridian"], ["gegen", "180°-Meridian"], ["pole", "Pole"], ["wende", "Wendekreise"], ["polar", "Polarkreise"], ["nsh", "Nord-/Südhalbkugel"], ["ewh", "West-/Osthalbkugel"], ["cont", "Kontinente"], ["grenz", "Kontinentgrenzen (Ural, Suez, Panama)"], ["lb", "Beschriftung"]];
const GVIEWS = [["Europa & Afrika", 15, 25], ["Amerika", -75, 15], ["Asien", 95, 25], ["Pazifik", -160, 0], ["Nordpol", 0, 90], ["Südpol", 0, -90]];
const GDEF = { aequator: 1, null: 1, pole: 1, cont: 1, lb: 1 };
function glSvg(v, o) {
  o = o || {}; const T = o.tog || {}, id = k => `${k}`;
  let s = `<svg viewBox="0 0 400 400" class="map gl" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="gdc"><circle cx="${GC}" cy="${GC}" r="${GR}"/></clipPath><radialGradient id="gsh" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1d3a6b" stop-opacity=".28"/></radialGradient></defs>`;
  s += `<circle cx="${GC}" cy="${GC}" r="${GR}" fill="#c6ecff"/><g clip-path="url(#gdc)">`;
  const oc = (o.oceans || []).concat(o.sel && o.sel.kind == "Ozean" ? [{ name: o.sel.name, fill: "#ff9f1c" }] : []);
  oc.forEach(q => { const d = glOceanPath(q.name, v); if (d) s += `<path d="${d}" fill="${q.fill}" fill-opacity=".72" stroke="none"/>`; });
  if (T.cont) { Object.values(GL_LAND).forEach(p => { const d = glPoly(p, v); if (d) s += `<path d="${d}" fill="#fefee9" stroke="#1a85b8" stroke-width=".9" stroke-linejoin="round"/>`; }); Object.values(GL_WATER).forEach(p => { const d = glPoly(p, v); if (d) s += `<path d="${d}" fill="#c6ecff" stroke="#1a85b8" stroke-width=".9"/>`; }); }
  const tint = (k, op) => { const d = glHemi(k, v); return d ? `<path d="${d}" fill="${GF[k].c}" fill-opacity="${op}" fill-rule="evenodd"/>` : ""; };
  const sels = (o.sels || (o.sel ? [o.sel] : [])).filter(q => q && q.keys && q.keys.length);
  if (sels.length) s += `<defs><clipPath id="gce"><path d="${glPoly(GEU, v)}"/></clipPath></defs>`;
  sels.forEach(q => {
    const fi = q.fill || "#ffd27a", st = q.stroke || "#e8892b";
    q.keys.forEach(k => { const d = glPoly(GL_LAND[k], v); if (!d) return;
      if (k == "eurasien" && q.name == "Europa") s += `<path d="${d}" clip-path="url(#gce)" fill="${fi}" stroke="${st}" stroke-width="2.2"/>`;
      else if (k == "eurasien") s += `<path d="${d}" fill="${fi}" stroke="${st}" stroke-width="2.2"/><path d="${d}" clip-path="url(#gce)" fill="#fefee9"/><path d="${d}" clip-path="url(#gce)" fill="none" stroke="#1a85b8" stroke-width=".9"/>`;
      else s += `<path d="${d}" fill="${fi}" stroke="${st}" stroke-width="2.2"/>`; });
  });
  if (T.nsh) s += tint("nord", .22) + tint("sued", .22);
  if (T.ewh) s += tint("ost", .2) + tint("west", .2);
  if (o.hemi && GF[o.hemi]) { const d = glHemi(o.hemi, v); if (d) s += `<path d="${d}" fill="${o.hemiCol || GF[o.hemi].c}" fill-opacity=".55" fill-rule="evenodd"/>`; }
  if (o.bhemi && GF[o.bhemi]) s += `<path d="${glHemi(o.bhemi, v)}" fill="#e04040" fill-opacity=".5" fill-rule="evenodd"/>`;
  if (T.grenz) { const bl = f => { const a = []; for (let i = 0; i < f.length; i += 2) a.push([f[i], f[i + 1]]); return a; };
    const dens = a => { const o = []; for (let i = 0; i < a.length - 1; i++) { const n = Math.max(1, Math.ceil(Math.hypot(a[i + 1][0] - a[i][0], a[i + 1][1] - a[i][1]) / 1.5)); for (let k = 0; k < n; k++) o.push([a[i][0] + (a[i + 1][0] - a[i][0]) * k / n, a[i][1] + (a[i + 1][1] - a[i][1]) * k / n]); } o.push(a[a.length - 1]); return o; };
    s += `<path d="${Object.values(GBND).map(f => glLine(dens(bl(f)), v)).join("")}" fill="none" stroke="#c2185b" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"/>`; }
  const line = (k, w, dash) => { const F = GF[k]; return `<path d="${glLine(F.t == "lat" ? glLat(F.v) : glLon(F.v), v)}" fill="none" stroke="${F.c}" stroke-width="${w}" ${dash ? 'stroke-dasharray="6 4"' : ""} stroke-linecap="round"/>`; };
  if (T.wende) s += line("krebs", 1.8, 1) + line("steinbock", 1.8, 1);
  if (T.polar) s += line("nordpolar", 1.8, 1) + line("suedpolar", 1.8, 1);
  if (T.aequator) s += line("aequator", 2.6);
  if (T.null) s += line("null", 2.6);
  if (T.gegen) s += line("gegen", 2.4);
  const hl = (k, col, w) => { const F = GF[k]; if (F.t == "pt") { const p = glView(v, glVec(F.lon, F.lat)); if (p[2] <= 0) return ""; const q = glXY(p); return `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="9" fill="none" stroke="${col}" stroke-width="4"/>`; } if (F.t == "hemi" || F.t == "kont") return ""; return `<path d="${glLine(F.t == "lat" ? glLat(F.v) : glLon(F.v), v)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-opacity=".85" stroke-linecap="round"/>`; };
  s += `</g><circle cx="${GC}" cy="${GC}" r="${GR}" fill="url(#gsh)"/><circle cx="${GC}" cy="${GC}" r="${GR}" fill="none" stroke="#5b6b8c" stroke-width="1.5"/>`;
  if (o.hi) s += hl(o.hi, "#ff8a00", 6); if (o.ok) s += hl(o.ok, "#2fb35a", 6); if (o.bad) s += hl(o.bad, "#e04040", 6);
  if (T.pole || o.poles) ["nordpol", "suedpol"].forEach(k => { const F = GF[k], p = glView(v, glVec(F.lon, F.lat)); if (p[2] > 0) { const q = glXY(p); s += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="4.5" fill="#111" stroke="#fff" stroke-width="1.5"/>`; } });
  if (T.lb) s += glLabels(v, T);
  if (o.pt) { const p = glView(v, glVec(o.pt[0], o.pt[1])); if (p[2] > 0) { const q = glXY(p); s += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="5" fill="${o.ptc || "#e04040"}" stroke="#fff" stroke-width="2"/>`; } }
  if (o.tap) s += `<circle cx="${GC}" cy="${GC}" r="${GR}" fill="transparent" style="cursor:pointer" onclick="glClick(event)"/>`;
  return s + `</svg>`;
}
function glLabels(v, T) {
  let s = `<g font-family="Arial,sans-serif" font-size="11" font-weight="bold" style="paint-order:stroke;stroke:#fefee9;stroke-width:3px;stroke-linejoin:round;pointer-events:none">`;
  const put = (txt, lon, lat, col, dx, dy, an) => { const p = glView(v, glVec(lon, lat)); if (p[2] < .22) return; const q = glXY(p); s += `<text x="${f1(q[0] + (dx || 0))}" y="${f1(q[1] + (dy || 0))}" text-anchor="${an || "middle"}" fill="${col}">${txt}</text>`; };
  const cl = (id, tf) => { for (const o of tf) { const p = glView(v, glVec(o[0], o[1])); if (p[2] > .3) return o; } return null; };
  const lat = (k, txt) => { const F = GF[k], c = cl(k, [[v.lon + 30, F.v], [v.lon - 30, F.v], [v.lon + 55, F.v], [v.lon - 55, F.v]]); if (c) put(txt, c[0], c[1], F.c, 0, -4); };
  const lon = (k, txt) => { const F = GF[k], c = cl(k, [[F.v, 25], [F.v, -25], [F.v, 45], [F.v, -45], [F.v, 5]]); if (c) put(txt, c[0], c[1], F.c, 5, 0, "start"); };
  if (T.aequator) lat("aequator", "Äquator"); if (T.wende) { lat("krebs", "Wendekreis des Krebses"); lat("steinbock", "Wendekreis des Steinbocks"); }
  if (T.polar) { lat("nordpolar", "Nördl. Polarkreis"); lat("suedpolar", "Südl. Polarkreis"); }
  if (T.null) lon("null", "Nullmeridian"); if (T.gegen) lon("gegen", "180°-Meridian");
  if (T.pole) { put("Nordpol", 0, 90, "#111", 0, -9); put("Südpol", 0, -90, "#111", 0, 17); }
  if (T.nsh) { put("Nordhalbkugel", v.lon, 55, "#c25a00"); put("Südhalbkugel", v.lon, -55, "#1f5fd0"); }
  if (T.ewh) { put("Osthalbkugel", 90, 12, "#1b7a40"); put("Westhalbkugel", -90, 12, "#8a1f90"); }
  return s + `</g>`;
}

/* ---------- Seiten: Globus erkunden, Übungen ---------- */
const glWrap = l => ((l + 540) % 360) - 180;
function lernglobus() {
  V.gl = V.gl || { lon: 15, lat: 25 }; V.glt = V.glt || Object.assign({}, GDEF);
  return `<h1>Globus</h1><p class="mu">Dreh den Globus mit dem Finger. Tippe auf eine Stelle, dann siehst du ihre Lage. Mit den Häkchen schaltest du Linien und Flächen ein und aus.</p>
  <div class="card"><div id="glw" style="touch-action:none;user-select:none;-webkit-user-select:none">${glSvg(V.gl, { tog: V.glt, pt: V.glp, sel: V.gsel })}</div>
  <div class="big" id="gli" style="font-size:18px;min-height:56px">${V.gli || "&nbsp;"}</div>
  <div class="gv">${GVIEWS.map((g, i) => `<button onclick="glSet(${i})">${g[0]}</button>`).join("")}</div>
  <div class="gt">${GTOG.map(([k, n]) => `<label class="gopt"><input type="checkbox" ${V.glt[k] ? "checked" : ""} onchange="glTog('${k}')"><span>${n}</span></label>`).join("")}</div>
  <a class="btn" href="#b-globus">Zurück</a></div>`;
}
const glDraw = () => { const w = document.getElementById("glw"); if (w) w.innerHTML = glSvg(V.gl, { tog: V.glt, pt: V.glp, sel: V.gsel }); };
function glTog(k) { V.glt[k] = !V.glt[k]; glDraw(); }
function glSet(i) { V.gsel = null; glRotateTo(GVIEWS[i][1], GVIEWS[i][2]); }
function glInfo(g) {
  const lon = g[0], lat = g[1], nm = (a, p, n) => Math.round(Math.abs(a)) + "° " + (a >= 0 ? p : n);
  const hs = (lat >= 0 ? "Nordhalbkugel" : "Südhalbkugel") + ", " + (Math.sin(lon * GD) > 0 ? "Osthalbkugel" : "Westhalbkugel");
  let near = ""; const k = Object.keys(GF).filter(x => ["lat", "lon", "pt"].includes(GF[x].t)).map(x => [x, glDist(x, lon, lat)]).sort((a, b) => a[1] - b[1])[0];
  if (k && k[1] < 4.5) near = `<br><small>Nah bei: ${GF[k[0]].n}</small>`;
  V.glp = g; V.gli = `${nm(lat, "N", "S")}, ${nm(lon, "O", "W")}<br><small>${hs}</small>${near}`;
  const e = document.getElementById("gli"); if (e) e.innerHTML = V.gli; glDraw();
}
function glBind() {
  const w = document.getElementById("glw"); if (!w) return; let st = null, raf = 0;
  w.onpointerdown = e => { cancelAnimationFrame(glAnim); st = { x: e.clientX, y: e.clientY, lon: V.gl.lon, lat: V.gl.lat, m: false }; w.setPointerCapture(e.pointerId); };
  w.onpointermove = e => {
    if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y; if (Math.hypot(dx, dy) > 5) st.m = true; if (!st.m) return;
    const k = 62 / (GR * (w.clientWidth / 400));
    V.gl = { lon: glWrap(st.lon - dx * k), lat: Math.max(-90, Math.min(90, st.lat + dy * k)) };
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; glDraw(); });
  };
  w.onpointerup = e => {
    if (st && !st.m) { const sv = w.querySelector("svg"), p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(sv.getScreenCTM().inverse()), g = glInv(V.gl, q.x, q.y); if (g) glSelect(g); }
    st = null;
  };
  w.onpointercancel = () => { st = null; };
}
/* Übungen */
const GGRP = { lin: ["aequator", "null", "gegen", "krebs", "steinbock", "nordpolar", "suedpolar"], pol: ["nordpol", "suedpol"], hem: ["nord", "sued", "ost", "west"], kon: ["afrika", "europa", "asien", "namerika", "samerika", "australien", "antarktis"], oz: ["pazifik", "atlantik", "indik", "arktis", "suedmeer"] };
function glViewFor(id) {
  const r = a => a[Math.floor(Math.random() * a.length)], j = r([-1, 1]) * (Math.random() * 25);
  switch (id) {
    case "nordpol": return { lon: r([-120, -60, 0, 60, 120, 180]), lat: 55 };
    case "suedpol": return { lon: r([-120, -60, 0, 60, 120, 180]), lat: -55 };
    case "null": return { lon: j / 2, lat: j };
    case "gegen": return { lon: 180 + j / 2, lat: j };
    case "krebs": return { lon: r([-90, 0, 60, 120]), lat: 32 };
    case "steinbock": return { lon: r([-90, 0, 60, 120]), lat: -28 };
    case "nordpolar": return { lon: r([-90, 0, 60, 120]), lat: 58 };
    case "suedpolar": return { lon: r([-90, 0, 60, 120]), lat: -58 };
    case "ost": case "west": return { lon: j, lat: j };
    case "afrika": case "europa": case "asien": case "namerika": case "samerika": case "australien": { const f = GFOCUS[GF[id].n]; return { lon: glWrap(f[0] + j), lat: f[1] + j / 3 }; }
    case "antarktis": return { lon: r([-120, -60, 0, 60, 120, 180]), lat: -58 };
    case "pazifik": return { lon: r([-165, 180, 160]), lat: 5 + j / 3 };
    case "atlantik": return { lon: -30 + j, lat: 10 + j / 3 };
    case "indik": return { lon: 80 + j, lat: -10 + j / 3 };
    case "arktis": return { lon: r([-90, 0, 90, 180]), lat: 62 };
    case "suedmeer": return { lon: r([-90, 0, 90, 180]), lat: -62 };
    default: return { lon: r([-90, 0, 60, 120, 180]), lat: 22 };
  }
}
function glGo(kind) {
  const by = t => Object.keys(GF).filter(k => GF[k].t == t), rest = Object.keys(GF).filter(k => !["kont", "ozean"].includes(GF[k].t)),
    all = sh(by("kont")).slice(0, 3).concat(sh(by("ozean")).slice(0, 2), sh(rest).slice(0, 5)), qs = sh(all).map(id => {
    const nm = GF[id].n, k = ["globus", "t:Gradnetz"], view = glViewFor(id);
    if (kind == "tap") return { q: "Tippe auf dem Globus: " + nm, a: nm, opts: [], gl: { view }, tg: id, e: "Gesucht war: " + nm, k };
    const grp = Object.values(GGRP).find(g => g.includes(id)), pool = sh(grp.filter(x => x != id)).concat(sh(GGRP.lin.filter(x => x != id)));
    const wr = [...new Set(pool)].slice(0, 3).map(x => GF[x].n);
    return { q: "Was ist auf dem Globus markiert?", a: nm, opts: sh([nm].concat(wr)), gl: { view, hi: id }, e: "", k };
  });
  start(qs, "Globus");
}
function glKont(n) { return { name: n, keys: Object.keys(GL_LAND).filter(q => GKONT[q] == n || (q == "eurasien" && (n == "Europa" || n == "Asien"))) }; }
function glQuiz(q) {
  const g = q.gl, ans = Q.sel != null, kind = k => GF[k] && GF[k].t, o = { tog: { cont: 1 }, tap: !ans && q.tg != null };
  const green = { fill: "#9be7a8", stroke: "#2fb35a", ocean: "#3ccf6b", ok: 1 }, red = { fill: "#f5a3a3", stroke: "#e04040", ocean: "#e04040" };
  const add = (id, col) => { const t = kind(id);
    if (t == "kont") (o.sels = o.sels || []).push(Object.assign(glKont(GF[id].n), col));
    else if (t == "ozean") (o.oceans = o.oceans || []).push({ name: GF[id].n, fill: col.ocean });
    else if (t == "hemi") { if (col.ok) { o.hemi = id; o.hemiCol = "#2fb35a"; } else o.bhemi = id; }
    else if (t) { if (col.ok) o.ok = id; else o.bad = id; } };
  const hid = q.hi || g.hi;
  if (hid) { const t = kind(hid); if (t == "kont") o.sels = [glKont(GF[hid].n)]; else if (t == "ozean") o.oceans = [{ name: GF[hid].n, fill: "#ff9f1c" }]; else if (t == "hemi") o.hemi = hid; else o.hi = hid; }
  if (ans && q.tg != null) {
    add(q.tg, green); if (Q.sel == "✗" && GF[Q.tap]) add(Q.tap, red);
    if (Q.glpt) { o.pt = Q.glpt; o.ptc = Q.sel == "✗" ? "#e04040" : "#2fb35a"; }
  }
  return `<div>${glSvg(g.view, o)}</div>`;
}
function glClick(e) {
  const q = Q.qs[Q.i]; if (!q || Q.sel != null || q.tg == null) return;
  const sv = e.currentTarget.ownerSVGElement, p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
  const m = p.matrixTransform(sv.getScreenCTM().inverse()), g = glInv(q.gl.view, m.x, m.y); if (!g) return;
  Q.glpt = g; tapMap(glPick(g[0], g[1], q.tg));
}

/* ---------- Kontinente und Ozeane antippen, sanfte Drehung ---------- */
const GKONT = { afrika: "Afrika", madagaskar: "Afrika", namerika: "Nordamerika", kuba: "Nordamerika", hispaniola: "Nordamerika", neufundland: "Nordamerika", baffin: "Nordamerika", grönland: "Nordamerika",
  samerika: "Südamerika", australien: "Australien", tasmanien: "Australien", neuguinea: "Australien", nz_nord: "Australien", nz_sued: "Australien", antarktis: "Antarktis",
  grossbritannien: "Europa", irland: "Europa", island: "Europa", sizilien: "Europa", sardinien: "Europa", kreta: "Europa", korsika: "Europa", zypern: "Asien", honshu: "Asien", hokkaido: "Asien", kyushu: "Asien", sumatra: "Asien", java: "Asien",
  borneo: "Asien", sulawesi: "Asien", luzon: "Asien", mindanao: "Asien", srilanka: "Asien", taiwan: "Asien", sachalin: "Asien", eurasien: "Eurasien" };
const GCAP = { afrika: [20, 5, 52], eurasien: [85, 48, 80], namerika: [-100, 48, 55], samerika: [-60, -15, 46], australien: [134, -25, 28], antarktis: [0, -90, 36], grönland: [-40, 73, 24] };
const GFOCUS = { Afrika: [20, 5], Europa: [15, 50], Asien: [90, 38], Nordamerika: [-100, 45], Südamerika: [-60, -15], Australien: [134, -25], Antarktis: [0, -75],
  "Pazifischer Ozean": [-160, 0], "Atlantischer Ozean": [-30, 5], "Indischer Ozean": [80, -15], "Arktischer Ozean": [0, 80], "Südlicher Ozean": [0, -70] };
const GBND = { ural: [66, 69.5, 66, 67.5, 64.5, 65.5, 61.5, 62.5, 59.8, 59, 59.8, 56.5, 59, 54, 58.6, 52, 58.5, 51.2, 55.1, 51.2, 52, 51, 51.8, 47],   // Ural, Uralfluss
  kaspi: [51.8, 47, 51, 44.5, 50.3, 41.8, 49.8, 41],                                                                                                 // durch das Kaspische Meer
  kaukasus: [49.8, 41, 48.3, 41.9, 46, 42.5, 43.8, 42.6, 42, 43.3, 40, 43.5, 38.2, 44.3, 37.2, 44.9],                                              // Kamm des Großen Kaukasus
  bosporus: [37.2, 44.9, 35, 43.5, 33, 42.5, 30, 41.4, 29.2, 41.2, 28.9, 40.9, 27.5, 40.6, 26.3, 40.1],                                             // Schwarzes Meer, Bosporus, Dardanellen
  suez: [32.3, 31.3, 32.5, 29.9],                                                                                                                     // Suezkanal (Afrika/Asien)
  darien: [-77.35, 8.67, -77.5, 8.1, -77.9, 7.2] };                                                                                                   // Panama/Kolumbien (Nord-/Südamerika)
const GEU = [66, 82, 66, 69.5, 66, 67.5, 64.5, 65.5, 61.5, 62.5, 59.8, 59, 59.8, 56.5, 59, 54, 58.6, 52, 58.5, 51.2, 55.1, 51.2, 52, 51, 51.8, 47, 51, 44.5, 50.3, 41.8, 49.8, 41, 48.3, 41.9, 46, 42.5, 43.8, 42.6, 42, 43.3, 40, 43.5, 38.2, 44.3, 37.2, 44.9, 35, 43.5, 33, 42.5, 30, 41.4, 29.2, 41.2, 28.9, 40.9, 27.5, 40.6, 26.3, 40.1, 25.5, 39.5, 25, 38, 24.5, 36, 26.5, 34.5, 10, 34.5, 0, 35, -5.6, 35.95, -30, 35, -30, 82];   // Europa: Ural – Kaukasus – Bosporus
function glDens(flat) {
  const out = [], n = flat.length / 2;
  for (let i = 0; i < n; i++) {
    const a = glVec(flat[2 * i], flat[2 * i + 1]), j = (i + 1) % n, b = glVec(flat[2 * j], flat[2 * j + 1]);
    const ang = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))), k = Math.max(1, Math.ceil(ang / (3 * GD)));
    for (let s = 0; s < k; s++) { const t = s / k, m = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])], L = Math.hypot(...m); out.push(m.map(c => c / L)); }
  }
  return out;
}
function glInside(flat, lon, lat) {   // Punkt im Polygon auf der Kugel (Umlaufzahl um den Punkt)
  const p = glVec(lon, lat), nrt = [-Math.sin(lat * GD) * Math.sin(lon * GD), Math.cos(lat * GD), -Math.sin(lat * GD) * Math.cos(lon * GD)], est = [Math.cos(lon * GD), 0, -Math.sin(lon * GD)];
  let sum = 0, prev = null;
  glDens(flat).forEach(v => { const x = v[0] * est[0] + v[1] * est[1] + v[2] * est[2], y = v[0] * nrt[0] + v[1] * nrt[1] + v[2] * nrt[2], a = Math.atan2(x, y); if (prev !== null) { let d = a - prev; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; sum += d; } prev = a; });
  return Math.abs(sum) > Math.PI;
}
function glWhere(lon, lat) {
  for (const k of Object.keys(GL_LAND)) {
    const f = GL_LAND[k], c = GCAP[k] || [f[0], f[1], 16], cv = glVec(c[0], c[1]), pv = glVec(lon, lat);
    if (Math.acos(Math.max(-1, Math.min(1, cv[0] * pv[0] + cv[1] * pv[1] + cv[2] * pv[2]))) / GD > c[2]) continue;
    if (k == "antarktis" && lat > -58) continue;
    if (glInside(f, lon, lat)) {
      let n = GKONT[k];
      if (n == "Eurasien") n = glInside(GEU, lon, lat) ? "Europa" : "Asien";
      const keys = Object.keys(GL_LAND).filter(q => GKONT[q] == n || (n == "Europa" && q == "eurasien") || (n == "Asien" && q == "eurasien"));
      return { name: n, kind: "Kontinent", keys, focus: GFOCUS[n] };
    }
  }
  const o = glOcean(lon, lat);
  return { name: o, kind: "Ozean", keys: [], focus: GFOCUS[o] };
}
let glAnim = 0;
function glRotateTo(lon, lat, ms) {
  cancelAnimationFrame(glAnim); const s = { lon: V.gl.lon, lat: V.gl.lat }, dl = glWrap(lon - s.lon), t0 = performance.now(); ms = ms || 1100;
  const step = t => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; V.gl = { lon: glWrap(s.lon + dl * e), lat: s.lat + (lat - s.lat) * e }; glDraw(); if (k < 1) glAnim = requestAnimationFrame(step); };
  glAnim = requestAnimationFrame(step);
}
function glSelect(g) {
  const sel = glWhere(g[0], g[1]); V.gsel = sel;
  const nm = (a, p, n) => Math.round(Math.abs(a)) + "° " + (a >= 0 ? p : n);
  V.glp = null; V.gli = `<b>${sel.name}</b> <small>(${sel.kind})</small><br><small>${nm(g[1], "N", "S")}, ${nm(g[0], "O", "W")} · ${g[1] >= 0 ? "Nordhalbkugel" : "Südhalbkugel"}, ${Math.sin(g[0] * GD) > 0 ? "Osthalbkugel" : "Westhalbkugel"}</small>`;
  const e = document.getElementById("gli"); if (e) e.innerHTML = V.gli;
  glRotateTo(sel.focus[0], sel.focus[1]);
}

/* Einteilung der Meere (grob, nach Längen- und Breitenbereichen) */
function glOcean(lon, lat) {
  if (lat > 66.56) return "Arktischer Ozean";
  if (lat < -60) return "Südlicher Ozean";
  if (lat > 30 && lat < 48 && lon > -6 && lon < 42) return "Atlantischer Ozean";      // Mittelmeer, Schwarzes Meer
  if (lat > 45 && lon > -60 && lon <= 30) return "Atlantischer Ozean";               // Nordatlantik, Nord- und Ostsee
  const lb = lat >= 18 ? -100 : lat >= 8 ? -100 + (18 - lat) * 2.2 : lat >= 0 ? -78 : lat < -52 ? -67.3 : -70;   // Grenze Pazifik/Atlantik an Amerika (Kap Hoorn 67,3° W)
  if (lon < lb) return "Pazifischer Ozean";
  if (lon <= 20) return "Atlantischer Ozean";
  if (lon <= 120) return lat > 2 && lon > 100 ? "Pazifischer Ozean" : "Indischer Ozean";
  if (lon <= 147 && lat <= -10) return "Indischer Ozean";
  return "Pazifischer Ozean";
}
function glOceanPath(name, v, step) {
  step = step || 3; const h = step / 2 + .3; let d = "";
  for (let la = -90 + step / 2; la < 90; la += step) for (let lo = -180 + step / 2; lo < 180; lo += step) {
    if (glOcean(lo, la) != name) continue;
    const ps = [[lo - h, la - h], [lo + h, la - h], [lo + h, la + h], [lo - h, la + h]].map(q => glView(v, glVec(q[0], q[1])));
    if (!ps.some(p => p[2] > 0)) continue;
    d += "M" + ps.map(p => { let x = p[0], y = p[1]; if (p[2] <= 0) { const L = Math.hypot(x, y) || 1; x /= L; y /= L; } const s = glXY([x, y]); return f1(s[0]) + " " + f1(s[1]); }).join("L") + "Z";
  }
  return d;
}
