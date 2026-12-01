/* Vrsaranka – jelovnik. Cijene s fotografije jelovnika, PROVJERITI S VLASNIKOM. */
window.SHOW_PRICES = false; // true kad vlasnik potvrdi cijene; dok je false prikazuje se "Cijena na upit"

(() => {
  const U = {
    kg: { hr: 'po kilogramu', en: 'per kg' },
    g100: { hr: '100 g', en: '100 g' },
    g500: { hr: '500 g', en: '500 g' },
    kom2: { hr: '2 kom', en: '2 pcs' },
    kom6: { hr: '6 kom', en: '6 pcs' },
    os2: { hr: 'za 2 osobe', en: 'for 2 people' },
    od2: { hr: 'od 2 osobe', en: 'for 2 or more' },
    kugla: { hr: 'kugla', en: 'per scoop' }
  };
  const KP = ['Krumpir, povrće', 'Potatoes, vegetables'];
  const PD = ['Pomfrit, đuveč', 'Fries, đuveč'];
  const BL = ['Blitva', 'Swiss chard'];
  const P = (document.documentElement.dataset.root || '') + 'uploads/';
  // i(hr, en, cijena, {u: jedinica, t: f riba / m meso / v vegetarijansko, d: [opis hr, en], img, f: featured})
  const i = (hr, en, price, o = {}) => ({
    name: { hr, en }, price, unit: o.u ? U[o.u] : null, type: o.t || '',
    desc: o.d ? { hr: o.d[0], en: o.d[1] } : null, img: o.img ? P + o.img : null, featured: !!o.f
  });
  const c = (id, hr, en, items) => ({ id, hr, en, items });

  window.MENU = [
    c('specijaliteti', 'Kućni specijaliteti', 'House specialities', [
      i('Teletina ispod peke / u loncu s prilozima', 'Veal under the peka / in a pot, with sides', 18, { t: 'm' }),
      i('Fileti brancina sa žara', 'Grilled sea bass fillets', 23, { t: 'f', d: BL, img: '037_file_brancin.jpg', f: 1 }),
      i('Riba iz pećnice s krumpirom', 'Oven-baked fish with potatoes', 65, { t: 'f', u: 'kg', d: ['I. klasa', 'First class'] }),
      i('Pljukanci (istarska tjestenina) s rakovima i gljivama', 'Pljukanci (Istrian pasta) with crab and mushrooms', 18, { t: 'f' }),
      i('Tatar biftek', 'Steak tartare', 25, { t: 'm', d: ['Pripremamo za stolom', 'Prepared at your table'], img: '030_tartar_za_stolom_1.jpg', f: 1 }),
      i('Biftek s tartufima', 'Beef fillet steak with truffles', 32, { t: 'm', d: ['Njoki', 'Gnocchi'], img: '112_tartufi.jpg' }),
      i('Mesna plata „Vrsaranka”', 'Meat platter “Vrsaranka”', 28, { t: 'm', u: 'os2', d: KP, img: '071_mesna_plata.jpg', f: 1 })
    ]),
    c('hladna-predjela', 'Hladna predjela', 'Cold starters', [
      i('Riblji tris', 'Fish trio', 15, { t: 'f', d: ['Hobotnica, bakalar, slani inćuni, marinirane srdele', 'Octopus, salt cod, salted anchovies, marinated sardines'], img: '083_riblji_tris.jpg' }),
      i('Salata od hobotnice', 'Octopus salad', 14, { t: 'f' }),
      i('Riblji carpaccio', 'Fish carpaccio', 15, { t: 'f', img: '010_carpaccio.jpg' }),
      i('Bakalar na bijelo', 'Salt cod “na bijelo”', 11, { t: 'f' }),
      i('Istarski pršut', 'Istrian prosciutto', 14, { t: 'm', u: 'g100' }),
      i('Ovčji sir', 'Sheep’s cheese', 13, { t: 'v', u: 'g100' }),
      i('Goveđi carpaccio', 'Beef carpaccio', 15.5, { t: 'm' })
    ]),
    c('juhe', 'Juhe', 'Soups', [
      i('Riblja juha', 'Fish soup', 6, { t: 'f' }),
      i('Goveđa juha', 'Beef soup', 4.5, { t: 'm' }),
      i('Krem juha od rajčice', 'Cream of tomato soup', 4.5),
      i('Juha od povrća', 'Vegetable soup', 5)
    ]),
    c('topla-predjela', 'Topla predjela', 'Warm starters', [
      i('Rižoto s plodovima mora', 'Seafood risotto', 15, { t: 'f' }),
      i('Tjestenina s plodovima mora', 'Seafood pasta', 15, { t: 'f' }),
      i('Crni rižoto od sipe', 'Black cuttlefish risotto', 15, { t: 'f' }),
      i('Rižoto sa škampima', 'Scampi risotto', 18, { t: 'f' }),
      i('Tjestenina s tartufima', 'Pasta with truffles', 17, { t: 'v' }),
      i('Ravioli sa sirom u umaku od 4 sira', 'Cheese ravioli in four-cheese sauce', 13, { t: 'v' }),
      i('Špageti bolonjez', 'Spaghetti bolognese', 12, { t: 'm' }),
      i('Rižoto s tikvicama, Grana Padanom i rukolom', 'Risotto with courgette, Grana Padano and rocket', 12.5, { t: 'v' }),
      i('Pohani sir', 'Breaded cheese', 11, { t: 'v' }),
      i('Goveđi gulaš s njokima ili fužima', 'Beef goulash with gnocchi or fuži', 13, { t: 'm', img: '016_njoki_gulas.jpg' })
    ]),
    c('riba', 'Riba', 'Fish', [
      i('Orada ili brancin', 'Gilt-head bream or sea bass', 19, { t: 'f', d: BL, img: '018_brancin.jpg' }),
      i('Riblja plata', 'Fish platter', 40, { t: 'f', u: 'os2', d: BL, img: '057_riblja_plata.jpg', f: 1 }),
      i('Riba I. klase', 'First-class fish', 63, { t: 'f', u: 'kg', img: '021_riba_zar.jpg' }),
      i('Riba EXTRA klase', 'EXTRA-class fish', 75, { t: 'f', u: 'kg' }),
      i('Riba II. klase', 'Second-class fish', 52, { t: 'f', u: 'kg', d: ['List, pagar', 'Sole, common pandora'] }),
      i('Pohane ili lignje sa žara s prilogom', 'Fried or grilled squid with a side', 14, { t: 'f', img: '070_lignje.jpg' })
    ]),
    c('rakovi-i-skoljke', 'Rakovi i školjke', 'Crustaceans & shellfish', [
      i('Jastog ili hlap po izboru', 'Spiny lobster or lobster, your choice', 129, { t: 'f', u: 'kg' }),
      i('Škampi sa žara', 'Grilled scampi', 29, { t: 'f', img: '095_skampi.jpg' }),
      i('Škampi na buzaru', 'Scampi buzara', 29, { t: 'f', d: ['U buzara umaku', 'In buzara sauce'], img: '095_skampi.jpg', f: 1 }),
      i('Škampi na buzaru s tjesteninom', 'Scampi buzara with pasta', 31, { t: 'f' }),
      i('Jakobove kapice', 'Scallops', 11, { t: 'f', u: 'kom2' }),
      i('Dagnje', 'Mussels', 10, { t: 'f', u: 'g500' }),
      i('Kućice', 'Clams', 16, { t: 'f', u: 'kom6' }),
      i('Miješane školjke', 'Mixed shellfish', 14, { t: 'f', img: '062_skoljke.jpg' })
    ]),
    c('meso', 'Meso', 'Meat', [
      i('Biftek u umaku od gorgonzole', 'Beef fillet steak in gorgonzola sauce', 29, { t: 'm', d: KP }),
      i('Biftek s gljivama', 'Beef fillet steak with mushrooms', 29, { t: 'm', d: KP }),
      i('Biftek sa zelenim paprom', 'Beef fillet steak with green pepper', 29, { t: 'm', d: KP }),
      i('Chateaubriand', 'Chateaubriand', 59, { t: 'm', u: 'od2', d: ['Miješani prilozi', 'Mixed sides'] }),
      i('Fiorentina', 'Florentine steak', 43, { t: 'm', u: 'kg', d: KP }),
      i('Ramstek s gljivama', 'Rump steak with mushrooms', 22, { t: 'm', d: KP }),
      i('Tagliata na rukoli', 'Tagliata on rocket', 25, { t: 'm', d: KP, img: '041_tagliata.jpg' }),
      i('Svinjski file', 'Pork fillet', 15, { t: 'm', d: PD }),
      i('Bečki odrezak', 'Wiener schnitzel', 12, { t: 'm', d: ['Pomfrit', 'Fries'], img: '004_becka_snicla.jpg' }),
      i('Miješano meso', 'Mixed grill', 13, { t: 'm', d: PD }),
      i('Pljeskavica', 'Pljeskavica', 12, { t: 'm', d: PD }),
      i('Gurmanska pljeskavica sa sirom', 'Gourmet pljeskavica with cheese', 15, { t: 'm', d: PD }),
      i('Jetrica', 'Liver', 12, { t: 'm', d: PD }),
      i('Ćevapčići', 'Ćevapčići', 12, { t: 'm', d: PD, img: '020_cevapi_pljeskavica.jpg' })
    ]),
    c('prilozi', 'Prilozi', 'Sides', [
      i('Đuveč', 'Đuveč (vegetable rice)', 3.5, { t: 'v' }),
      i('Blitva', 'Swiss chard', 4.5, { t: 'v' }),
      i('Kuhani krumpir', 'Boiled potatoes', 3, { t: 'v' }),
      i('Povrće sa žara', 'Grilled vegetables', 4.5, { t: 'v' }),
      i('Pomfrit', 'French fries', 3.5, { t: 'v' })
    ]),
    c('salate', 'Salate', 'Salads', [
      i('Miješana salata', 'Mixed salad', 4, { t: 'v' }),
      i('Ribarska salata (s tunom)', 'Fisherman’s salad (with tuna)', 6, { t: 'f', img: '035_salata.jpg' }),
      i('Mediteranska salata (sa sirom)', 'Mediterranean salad (with cheese)', 6, { t: 'v' }),
      i('Zelena salata', 'Green salad', 4, { t: 'v' }),
      i('Rukola, matovilac, radič (sezonski)', 'Rocket, lamb’s lettuce, radicchio (seasonal)', 5, { t: 'v' })
    ]),
    c('za-djecu', 'Za djecu', 'For children', [
      i('Špageti bolonjez', 'Spaghetti bolognese', 8, { t: 'm' }),
      i('Bečki odrezak s pomfritom', 'Wiener schnitzel with fries', 8, { t: 'm' }),
      i('Palačinke s Nutellom', 'Pancakes with Nutella', 4.5, { t: 'v' })
    ]),
    c('deserti', 'Deserti', 'Desserts', [
      i('Palačinke po izboru', 'Pancakes of your choice', 4.5, { t: 'v' }),
      i('Voćna salata', 'Fruit salad', 4.5, { t: 'v' }),
      i('Sladoled', 'Ice cream', 1.5, { t: 'v', u: 'kugla' }),
      i('Sladoled sa šlagom', 'Ice cream with whipped cream', 5, { t: 'v' }),
      i('Čokoladni sufle', 'Chocolate soufflé', 4, { t: 'v', img: '017_sufle.jpg', f: 1 }),
      i('Panna cotta', 'Panna cotta', 3, { t: 'v' }),
      i('Sorbet', 'Sorbet', 4.5, { t: 'v' }),
      i('Torta', 'Cake', 4.5, { t: 'v' }),
      i('Semifreddo', 'Semifreddo', null, { t: 'v' }) // PLACEHOLDER: cijena
    ])
  ];
})();
