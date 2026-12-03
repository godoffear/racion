const APP_VERSION='10.4';
/* ===== Справочники ===== */
const DAYS=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const DAYS_ACC=['понедельник','вторник','среду','четверг','пятницу','субботу','воскресенье'];
const DAYS_FULL=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
const MONTHS=['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
const SLOTS={pre:'До тренировки',bf:'Завтрак',lunch:'Обед',snack:'Перекус',dinner:'Ужин',late:'Поздний перекус'};
const DTYPE={S:'силовая утром',W:'ходьба 45–60 мин',R:'день отдыха'};
const MEASURES={palm:['ладонь','ладони','ладоней','ладони'],cup:['чашка','чашки','чашек','чашки'],ccup:['чашка готового','чашки готового','чашек готового','чашки готового'],handful:['горсть','горсти','горстей','горсти'],scoop:['мерная ложка','мерные ложки','мерных ложек','мерной ложки'],tsp:['ч. л.','ч. л.','ч. л.','ч. л.']};
// k,p,f,c на 100 г; u — единица (г/шт); pg — вес штуки; m/mg — бытовая мера; shop — шаг округления при покупке; bulk — долгий запас
const PR={
 egg:{vi:'Trứng gà (куриные яйца)',sec:'egg',pk:'Коробка 10 шт',n:'Яйца',s:'яйца',u:'шт',pg:55,k:143,p:12.6,f:9.5,c:0.7,cat:'Белок',shop:10},
 chicken:{vi:'Ức gà phi lê (куриное филе, грудка)',sec:'meat',pk:'Лотки по 400–600 г (марки CP, 3F). Дома сразу подели на порции по 150–200 г (1½–2 ладони)',n:'Куриное филе',s:'курица',u:'г',m:'palm',mg:100,k:110,p:23,f:1.5,c:0,cat:'Белок',shop:100,how:'Курица: полосками на сковороду, средний огонь 8–10 мин. Соль, перец, куркума.'},
 thigh:{vi:'Đùi gà phi lê (филе бедра без кости)',sec:'meat',pk:'Лоток ~500 г',n:'Куриные бёдра без кости',s:'куриные бёдра',u:'г',m:'palm',mg:100,k:150,p:18,f:8.5,c:0,cat:'Белок',shop:100,how:'Бёдра: на сковороду без масла под крышку 12–15 мин, в конце 2 мин без крышки.'},
 fish:{vi:'Cá basa phi lê (филе пангасиуса) или cá rô phi phi lê (филе тилапии)',sec:'sea',pk:'Чаще замороженное, пакеты 500 г–1 кг',n:'Рыба, филе (тилапия, пангасиус)',s:'рыба',u:'г',m:'palm',mg:100,k:105,p:20,f:2.5,c:0,cat:'Белок',shop:100,how:'Рыба: по 3–4 мин с каждой стороны. Паприка, соль, лимон.'},
 shrimp:{vi:'Tôm thẻ bóc vỏ (очищенные креветки)',sec:'sea',pk:'Замороженные, пакеты 250–500 г',n:'Креветки очищенные',s:'креветки',u:'г',m:'palm',mg:100,k:85,p:20,f:0.5,c:0,cat:'Белок',shop:100,how:'Креветки: 3–4 мин на сильном огне с чесноком и чили.'},
 squid:{vi:'Mực ống (кальмар)',sec:'sea',pk:'На развес в рыбном отделе или замороженный в пакетах. Лучше брать уже почищенный',n:'Кальмар',s:'кальмар',u:'г',m:'palm',mg:100,k:92,p:16,f:1.4,c:3,cat:'Белок',shop:100,how:'Кальмар: кольцами 2 мин на сильном огне. Дольше — станет резиновым.'},
 pork:{vi:'Thăn heo (свиная вырезка)',sec:'meat',pk:'Лоток 300–500 г',n:'Свиная вырезка (thăn heo)',s:'свинина',u:'г',m:'palm',mg:100,k:120,p:21,f:3.5,c:0,cat:'Белок',shop:100,how:'Свинина: тонкими ломтиками 6–8 мин, перец и чеснок.'},
 tofu:{vi:'Đậu hũ trắng (белый тофу)',sec:'egg',pk:'Брусок 250–300 г, в холодильнике держи в воде',n:'Тофу',s:'тофу',u:'г',m:'palm',mg:100,k:100,p:10,f:6,c:2,cat:'Белок',shop:100,how:'Тофу: кубиками на сухую сковороду 5 мин, соль и перец. Можно и не жарить.'},
 sweet:{nobuy:1,vi:'Khoai lang (батат)',sec:'veg',pk:'На развес, средний батат ≈ 200 г — взвешивай дома',n:'Батат (khoai lang)',s:'батат',u:'г',k:86,p:1.6,f:0.1,c:20,cat:'Овощи и фрукты',shop:100},
 veg:{vi:'Rau củ (овощи)',sec:'veg',n:'Овощи',s:'овощи',u:'г',m:'cup',mg:100,k:30,p:1.5,f:0.2,c:6,cat:'Овощи и фрукты',shop:500},
 banana:{vi:'Chuối (бананы)',sec:'fruit',pk:'Связка, бери немного зелёные',n:'Бананы',s:'банан',u:'шт',pg:120,k:89,p:1.1,f:0.3,c:23,cat:'Овощи и фрукты',shop:1},
 apple:{vi:'Táo (яблоки)',sec:'fruit',n:'Яблоки',s:'яблоко',u:'шт',pg:180,k:52,p:0.3,f:0.2,c:14,cat:'Овощи и фрукты',shop:1},
 cucumber:{vi:'Dưa leo (огурцы)',sec:'veg',n:'Огурцы',s:'огурец',u:'шт',pg:150,k:15,p:0.7,f:0.1,c:3.6,cat:'Овощи и фрукты',shop:1},
 tomato:{vi:'Cà chua (помидоры)',sec:'veg',pk:'На развес',n:'Помидоры',s:'помидоры',u:'г',k:18,p:0.9,f:0.2,c:3.9,cat:'Овощи и фрукты',shop:100},
 mushroom:{vi:'Nấm rơm / nấm bào ngư (грибы)',sec:'veg',pk:'Лоток 200–300 г',n:'Грибы',s:'грибы',u:'г',k:25,p:3,f:0.3,c:3.5,cat:'Овощи и фрукты',shop:100},
 burger:{vi:'Бургер (готовый): говяжья котлета, сыр, яйцо',sec:'dry',n:'Бургер (котлета, сыр, яйцо)',s:'бургер',u:'шт',pg:300,k:283,p:16.7,f:17.3,c:15,cat:'Готовое',shop:1,nobuy:1},
 ramen_j:{vi:'Mì xốt tương đen (лапша с чёрным соевым соусом, CJ)',sec:'dry',n:'Лапша Jjajang (чёрный соевый соус)',s:'лапша jjajang',u:'шт',pg:88,k:414.8,p:8.8,f:16.1,c:57.7,cat:'Готовое',shop:1,nobuy:1,keep:1,how:'Лапшу варить 4–5 минут, воду слить (оставить 2 ложки), добавить соус из пакетика, перемешать'},
 ramen_c:{vi:'Cheesy Ramen (лапша с сырным порошком, Otoki)',sec:'dry',n:'Лапша Cheesy Ramen (сырная)',s:'лапша сырная',u:'шт',pg:120,k:433.3,p:7.8,f:18.4,c:57.8,cat:'Готовое',shop:1,nobuy:1,keep:1,how:'Лапшу варить 3 минуты 30 секунд, воду слить (оставить 2 ложки), добавить соус и сырный порошок, перемешать'},
 ramen_b:{vi:'Buldak Habanero Lime (острая лапша с курицей, Samyang)',sec:'dry',n:'Лапша Buldak Habanero Lime (острая)',s:'лапша buldak',u:'шт',pg:135,k:377.8,p:10.4,f:10.4,c:61.5,cat:'Готовое',shop:1,nobuy:1,keep:1,how:'Лапшу варить 5 минут, воду слить (оставить 2 ложки), добавить соус, перемешать'},
 phobo:{vi:'Phở bò (фо-бо в кафе, миска с двойным мясом)',sec:'dry',n:'Фо-бо в кафе (двойное мясо)',s:'фо-бо в кафе',u:'шт',pg:100,k:600,p:45,f:14,c:65,cat:'Готовое',shop:1,nobuy:1,keep:1,how:'Готовить не нужно: заказать в кафе; кнопка «Показать продавцу» покажет фразу на вьетнамском'},
 ramen_ch:{vi:'Chacharoni (Samyang, острая лапша с соусом из чёрных бобов)',sec:'dry',n:'Лапша Chacharoni (Samyang, чёрные бобы)',s:'лапша chacharoni',u:'шт',pg:140,k:393.6,p:9.3,f:13.6,c:58.6,cat:'Готовое',shop:1,nobuy:1,keep:1,how:'Лапшу варить 5 минут, воду слить (оставить 2–3 ложки), добавить соус и хлопья из пакетов, перемешать'},
 ramen_o:{vi:'Mì tương đen vị bò (лапша Jajang со вкусом говядины, Otoki)',sec:'dry',n:'Лапша Otoki Jajang (чёрный соус)',s:'лапша otoki',u:'шт',pg:135,k:423,p:9.0,f:14.0,c:63.6,cat:'Готовое',shop:1,nobuy:1,keep:1,how:'Лапшу варить 4–5 минут, воду слить (оставить 2 ложки), добавить соус и порошок из пакетов, перемешать'},
 ricenoodle:{vi:'Bánh phở khô (сухая рисовая лапша)',sec:'dry',pk:'Пачка 200–400 г',n:'Рисовая лапша сухая',s:'рисовая лапша',u:'г',k:360,p:6,f:0.6,c:80,cat:'Крупы',shop:100},
 // ---- 4.8.1: расширенный справочник; keep — долго хранится (консервы, сухое), остаток помнится между неделями
 beef:{vi:'Thịt bò nạc vai / đùi bò (говядина: лопатка или бедро)',sec:'meat',pk:'Лоток 300–500 г',n:'Говядина',s:'говядина',u:'г',m:'palm',mg:100,k:150,p:21,f:7,c:0,cat:'Белок',shop:100,how:'Говядина: тонкими ломтиками 2–3 мин на сильном огне, перец и чеснок.'},
 mince:{vi:'Thịt heo xay (свиной фарш)',sec:'meat',pk:'Лоток 300–500 г, бери нежирный (nạc)',n:'Свиной фарш',s:'свиной фарш',u:'г',m:'palm',mg:100,k:170,p:19,f:10,c:0,cat:'Белок',shop:100,how:'Фарш: 6–8 мин на сковороде, разбивая лопаткой. Соль, перец, чеснок.'},
 tunaw:{vi:'Cá ngừ ngâm nước (тунец в собственном соку)',sec:'can',pk:'Банка 150–185 г, без жидкости ≈ 130 г',n:'Тунец в собственном соку',s:'тунец в соку',u:'шт',pg:130,k:116,p:26,f:1,c:0,cat:'Белок',shop:1,keep:1,how:'Тунец: слить жидкость, размять вилкой — с овощами, лаймом и перцем. Готовить не нужно.'},
 tunao:{vi:'Cá ngừ ngâm dầu (тунец в масле)',sec:'can',pk:'Банка 150–185 г, масло слить — без него ≈ 130 г',n:'Тунец в масле',s:'тунец в масле',u:'шт',pg:130,k:190,p:26,f:9,c:0,cat:'Белок',shop:1,keep:1,how:'Тунец: масло слить, размять вилкой — с овощами и лаймом. Готовить не нужно.'},
 sardine:{vi:'Cá mòi sốt cà chua (сардины в томате)',sec:'can',pk:'Банка 155 г',n:'Сардины в томате',s:'сардины',u:'шт',pg:155,k:180,p:17,f:11,c:3,cat:'Белок',shop:1,keep:1,how:'Сардины: разогреть 2–3 мин на сковороде или есть холодными с овощами.'},
 yogurt:{vi:'Sữa chua không đường (йогурт без сахара)',sec:'milk',pk:'Vinamilk без сахара, баночка 100 г',n:'Йогурт Vinamilk без сахара',s:'йогурт',u:'шт',pg:100,k:60,p:4,f:3,c:5,cat:'Молочное',shop:4},
 milk:{vi:'Sữa tươi không đường (молоко без сахара)',sec:'milk',pk:'Пакет 1 л',n:'Молоко без сахара',s:'молоко',u:'г',k:64,p:3.2,f:3.5,c:4.8,cat:'Молочное',shop:1000},
 potato:{nobuy:1,vi:'Khoai tây (картофель)',sec:'veg',pk:'На развес',n:'Картофель',s:'картофель',u:'г',k:77,p:2,f:0.1,c:17,cat:'Овощи и фрукты',shop:100},
 pumpkin:{vi:'Bí đỏ (тыква)',sec:'veg',pk:'Кусками на развес',n:'Тыква',s:'тыква',u:'г',k:26,p:1,f:0.1,c:6.5,cat:'Овощи и фрукты',shop:100},
 corn:{vi:'Bắp ngọt (сладкая кукуруза, початок)',sec:'veg',pk:'Початки поштучно',n:'Кукуруза, початок',s:'кукуруза',u:'шт',pg:150,k:86,p:3.3,f:1.4,c:19,cat:'Овощи и фрукты',shop:1},
 corncan:{vi:'Bắp hạt đóng hộp (кукуруза консервированная)',sec:'can',pk:'Банка ≈ 400 г, без жидкости ≈ 250 г',n:'Кукуруза консервированная',s:'кукуруза из банки',u:'г',k:80,p:2.5,f:1,c:16,cat:'Крупы',shop:250,keep:1},
 glassnoodle:{vi:'Miến dong (стеклянная лапша, сухая)',sec:'dry',pk:'Пачка 200–500 г',n:'Стеклянная лапша сухая',s:'стеклянная лапша',u:'г',k:350,p:0.2,f:0,c:86,cat:'Крупы',shop:100,keep:1},
 eggnoodle:{vi:'Mì trứng khô (яичная лапша, сухая)',sec:'dry',pk:'Пачка 400–500 г',n:'Яичная лапша сухая',s:'яичная лапша',u:'г',k:380,p:13,f:3,c:75,cat:'Крупы',shop:100,keep:1},
 bread:{daily:1,vi:'Bánh mì (вьетнамский багет)',sec:'bak',pk:'Поштучно в пекарне GO!',n:'Багет',s:'багет',u:'шт',pg:80,k:270,p:9,f:3,c:52,cat:'Крупы',shop:1},
 broccoli:{vi:'Bông cải xanh (брокколи)',sec:'veg',n:'Брокколи',s:'брокколи',u:'г',k:34,p:2.8,f:0.4,c:7,cat:'Овощи и фрукты',shop:100},
 cabbage:{vi:'Bắp cải (капуста)',sec:'veg',n:'Капуста',s:'капуста',u:'г',k:25,p:1.3,f:0.1,c:6,cat:'Овощи и фрукты',shop:100},
 carrot:{vi:'Cà rốt (морковь)',sec:'veg',n:'Морковь',s:'морковь',u:'г',k:41,p:0.9,f:0.2,c:10,cat:'Овощи и фрукты',shop:100},
 greens:{daily:1,vi:'Rau muống (водяной шпинат)',sec:'veg',n:'Водяной шпинат',s:'водяной шпинат',u:'г',k:19,p:2.6,f:0.2,c:3,cat:'Овощи и фрукты',shop:100},
 beans:{vi:'Đậu que (стручковая фасоль)',sec:'veg',n:'Стручковая фасоль',s:'фасоль',u:'г',k:31,p:1.8,f:0.2,c:7,cat:'Овощи и фрукты',shop:100},
 bokchoy:{daily:1,vi:'Cải thìa (бок-чой)',sec:'veg',n:'Бок-чой',s:'бок-чой',u:'г',k:13,p:1.5,f:0.2,c:2.2,cat:'Овощи и фрукты',shop:100},
 onion:{vi:'Hành tây (лук репчатый)',sec:'veg',n:'Лук репчатый',s:'лук',u:'г',k:40,p:1.1,f:0.1,c:9,cat:'Овощи и фрукты',shop:100},
 bellpep:{vi:'Ớt chuông (болгарский перец)',sec:'veg',n:'Болгарский перец',s:'болгарский перец',u:'г',k:26,p:1,f:0.3,c:6,cat:'Овощи и фрукты',shop:100},
 mango:{vi:'Xoài (манго)',sec:'fruit',pk:'Поштучно, мякоть ≈ 200 г',n:'Манго',s:'манго',u:'шт',pg:200,k:60,p:0.8,f:0.4,c:15,cat:'Овощи и фрукты',shop:1},
 papaya:{vi:'Đu đủ (папайя)',sec:'fruit',n:'Папайя',s:'папайя',u:'г',k:43,p:0.5,f:0.3,c:11,cat:'Овощи и фрукты',shop:100},
 pineapple:{vi:'Thơm / dứa (ананас)',sec:'fruit',pk:'Можно уже очищенный в лотке',n:'Ананас',s:'ананас',u:'г',k:50,p:0.5,f:0.1,c:13,cat:'Овощи и фрукты',shop:100},
 dragon:{vi:'Thanh long (драконий фрукт)',sec:'fruit',n:'Драконий фрукт',s:'драконий фрукт',u:'г',k:50,p:1.1,f:0.4,c:11,cat:'Овощи и фрукты',shop:100},
 watermelon:{vi:'Dưa hấu (арбуз)',sec:'fruit',n:'Арбуз',s:'арбуз',u:'г',k:30,p:0.6,f:0.2,c:7.6,cat:'Овощи и фрукты',shop:100},
 zucchini:{vi:'Bí ngòi (кабачок, цукини)',sec:'veg',n:'Кабачки (цукини)',s:'кабачки',u:'г',k:17,p:1.2,f:0.3,c:3.1,cat:'Овощи и фрукты',shop:100},
 jackfruit:{vi:'Mít ruột đỏ cắt miếng (джекфрут, нарезанный)',sec:'fruit',pk:'Лоток нарезанного, хранится 3–4 дня — лишнее в морозилку',n:'Джекфрут',s:'джекфрут',u:'г',k:95,p:1.7,f:0.6,c:23,cat:'Овощи и фрукты',shop:100},
 roseapple:{vi:'Mận An Phước (розовое яблоко)',sec:'fruit',n:'Розовое яблоко (мận)',s:'розовое яблоко',u:'г',k:25,p:0.6,f:0.1,c:5.7,cat:'Овощи и фрукты',shop:100},
 orange:{vi:'Cam (апельсины)',sec:'fruit',n:'Апельсины',s:'апельсин',u:'шт',pg:180,k:47,p:0.9,f:0.1,c:12,cat:'Овощи и фрукты',shop:1},
 kimchi:{vi:'Kim chi cải thảo (кимчи из пекинской капусты)',sec:'egg',pk:'Банка или пакет 300–500 г в холодильнике у тофу. Смотри состав: сахар (đường) не в начале списка',n:'Кимчи',s:'кимчи',u:'г',k:15,p:1.1,f:0.5,c:2.4,cat:'Овощи и фрукты',shop:500,keep:1},
 pbutter:{vi:'Bơ đậu phộng không đường (арахисовая паста без сахара)',sec:'dry',pk:'Банка ≈ 340 г',n:'Арахисовая паста без сахара',s:'арахисовая паста',u:'г',k:590,p:25,f:50,c:20,cat:'Прочее',shop:340,keep:1},
 creatine:{vi:'Creatine monohydrate (креатин моногидрат) — в магазине спортпита',n:'Креатин моногидрат',s:'креатин',u:'г',k:0,p:0,f:0,c:0,bulk:'банка 300–500 г'},
 protein:{vi:'Whey protein (сывороточный протеин)',pk:'В GO! обычно нет, бери в магазине спортпита',n:'Протеин',s:'протеин',u:'г',m:'scoop',mg:30,k:390,p:78,f:6,c:8,bulk:'банка 900 г'},
 rice:{vi:'Gạo (рис)',n:'Рис',s:'рис',u:'г',m:'ccup',mg:60,k:350,p:7,f:0.7,c:77,bulk:'мешок 5 кг'},
 oats:{vi:'Yến mạch (овсянка)',n:'Овсянка',s:'овсянка',u:'г',m:'cup',mg:80,k:366,p:12.5,f:6.2,c:60,bulk:'пачка 500 г'},
 nuts:{nobuy:1,vi:'Hạt điều (кешью) или đậu phộng rang (жареный арахис), không muối (без соли)',n:'Орехи',s:'орехи',u:'г',m:'handful',mg:20,k:600,p:18,f:53,c:16,bulk:'пачка 200–300 г'},
 oil:{vi:'Dầu ô liu (оливковое масло)',n:'Масло оливковое',s:'масло',u:'г',m:'tsp',mg:5,k:884,p:0,f:100,c:0,bulk:'бутылка 500 мл'},
 oilveg:{vi:'Dầu ăn / dầu đậu nành (растительное масло)',n:'Масло растительное (для жарки)',bulk:'бутылка 1 л'},
 salt:{vi:'Muối (соль)',n:'Соль',bulk:'пачка'},
 spice:{vi:'Tiêu (перец), ớt bột (молотый чили), bột nghệ (куркума)',n:'Специи: перец, паприка, куркума, чили',bulk:'по пакетику'},
 garlic:{vi:'Tỏi (чеснок), chanh (лайм)',n:'Чеснок и лимоны',bulk:'на неделю'}
};
const SECS=[['veg','Овощи (rau củ)'],['fruit','Фрукты (trái cây)'],['meat','Мясо (thịt)'],['sea','Рыба и морепродукты (hải sản)'],['egg','Яйца, тофу, кимчи'],['milk','Молочное (sữa)'],['can','Консервы (đồ hộp)'],['dry','Лапша и сухое (đồ khô)'],['bak','Хлеб (bánh mì)']];
// примерные цены GO! Nha Trang, ₫: [цена, за сколько единиц (г или шт)]; для запасов — [цена упаковки]. Андрей правит по чеку → S.price
// часть цен — с sieuthi-go.vn (курица, яйца, креветки, свинина, говядина, рис ST25, тофу, соевое масло), остальное оценка
// цены: примерные; по чеку GO! 5 окт 2026 — филе, рыба, овощи, фрукты, кимчи, йогурт
const PRICES={egg:[26300,10],chicken:[105000,1000],thigh:[95000,1000],fish:[57000,1000],shrimp:[517000,1000],squid:[258000,1000],pork:[129000,1000],tofu:[33000,1000],
 sweet:[39900,1000],veg:[35000,1000],banana:[4800,1],apple:[12000,1],cucumber:[3300,1],tomato:[39900,1000],mushroom:[127600,1000],ricenoodle:[60000,1000],
 beef:[330000,1000],mince:[139000,1000],tunaw:[35000,1],tunao:[40900,1],sardine:[25000,1],yogurt:[6400,1],milk:[32000,1000],potato:[40700,1000],pumpkin:[26300,1000],
 corn:[8000,1],corncan:[25000,250],glassnoodle:[80000,1000],eggnoodle:[70000,1000],bread:[3800,1],broccoli:[59000,1000],cabbage:[16000,1000],carrot:[40000,1000],
 greens:[39900,1000],beans:[40000,1000],bokchoy:[35000,1000],onion:[30000,1000],bellpep:[70000,1000],mango:[19500,1],papaya:[25000,1000],pineapple:[25000,1000],
 dragon:[21000,1000],kimchi:[69000,1000],watermelon:[18000,1000],orange:[11100,1],zucchini:[59900,1000],jackfruit:[42000,1000],roseapple:[52900,1000],pbutter:[90000,340],
 rice:[189000],oats:[65000],nuts:[120000],oil:[160000],oilveg:[43000],salt:[6000],spice:[30000],garlic:[25000],protein:[1200000],creatine:[450000]};
const SPORT=['protein','creatine']; // покупаются не в GO!
const VEGMIX=[['Rau muống','водяной шпинат'],['Bắp cải','капуста'],['Bông cải xanh','брокколи'],['Đậu que','стручковая фасоль'],['Cà rốt','морковь']];
const BULK=['rice','oats','protein','creatine','nuts','oil','oilveg','salt','spice','garlic'];
// 4 недельных меню, дни со вторника по понедельник
const WEEKS=__WEEKS__;
const OLD_WEEKS=__OLDWEEKS__; // меню до 4.9 — только для недель до EPOCH, где Андрей выбрал «Меню N» вручную
const TIMES={pre:'09:30',bf_S:'11:30',bf_W:'10:00',bf_R:'10:00',lunch:'16:00',snack:'19:30',dinner:'22:30',late:'00:30'};
// 5.22: с 11 окт 2026 день ровнее: обед 15:00 (силовые) / 14:30, перекус 18:30; завтрак и ужин как были
function mealTime(slot,type,dk){if(slot==='bf')return TIMES['bf_'+type];if(dk>='2026-10-11'){if(slot==='lunch')return type==='S'?'15:00':'14:30';if(slot==='snack')return '18:30'}return TIMES[slot]}
const NORM={k:[1900,2000],p:[190,205],f:[55,60],c:[120,145]}; // с 6 окт 2026: больше белка — набор мышц на дефиците
const LEGACY=[["S",[["pre",[["protein",30],["creatine",5]]],["bf",[["egg",4],["oats",40],["banana",1]]],["lunch",[["thigh",200],["rice",40],["veg",200]]],["snack",[["protein",30],["cucumber",1],["apple",1]]],["dinner",[["shrimp",200],["veg",200],["oil",5]]],["late",[["egg",3]]]]],["W",[["bf",[["egg",4],["oats",60],["apple",1],["creatine",5]]],["lunch",[["chicken",200],["rice",40],["veg",200]]],["snack",[["protein",30],["banana",1],["nuts",20]]],["dinner",[["fish",200],["veg",200],["oil",5]]],["late",[["tofu",200]]]]],["S",[["pre",[["protein",30],["creatine",5]]],["bf",[["egg",4],["oats",40],["banana",1]]],["lunch",[["chicken",200],["rice",40],["veg",200]]],["snack",[["protein",30],["apple",1],["nuts",20]]],["dinner",[["squid",200],["veg",200],["oil",5]]],["late",[["egg",3]]]]],["S",[["pre",[["protein",30],["creatine",5]]],["bf",[["egg",4],["oats",40],["banana",1]]],["lunch",[["fish",200],["rice",40],["veg",200]]],["snack",[["protein",30],["apple",1],["nuts",20]]],["dinner",[["chicken",200],["veg",200],["oil",5]]],["late",[["tofu",150]]]]],["W",[["bf",[["egg",4],["oats",60],["apple",1],["creatine",5]]],["lunch",[["shrimp",200],["rice",40],["veg",200]]],["snack",[["protein",30],["cucumber",1],["banana",1],["nuts",20]]],["dinner",[["fish",200],["veg",200],["oil",5]]],["late",[["egg",3]]]]],["R",[["bf",[["egg",4],["oats",60],["banana",1],["creatine",5]]],["lunch",[["chicken",200],["rice",40],["veg",200]]],["snack",[["protein",30],["apple",1],["nuts",20]]],["dinner",[["fish",200],["veg",200],["oil",5]]],["late",[["tofu",200]]]]],["S",[["pre",[["protein",30],["creatine",5]]],["bf",[["egg",4],["oats",40],["banana",1]]],["lunch",[["chicken",200],["rice",40],["veg",200]]],["snack",[["protein",30],["apple",1],["nuts",20]]],["dinner",[["fish",200],["veg",200],["oil",5]]],["late",[["tofu",150]]]]]]; // базовое меню, по которому была закупка до 6 окт
// разовые замены приёмов по датам: {дата:{приём:[[продукт,кол-во],...,'id блюда'?]}}
const OVERRIDES={
 '2026-09-30':{dinner:[['squid',200],['veg',200],['oil',5]]},
 '2026-10-01':{dinner:[['fish',200],['veg',200],['oil',5]]},
 // неделя 6–12 окт пересобрана по чеку GO! 5 окт и тому, что было дома: овощи без масла, лишнее филе — в морозилку. Последний элемент — id блюда
 '2026-10-06':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',30],['jackfruit',100],'oatjack'],lunch:[['chicken',170],['zucchini',200],['rice',30],['cucumber',1],['tomato',100],['kimchi',150],'chickzuc'],snack:[['protein',30],['jackfruit',90],['nuts',25]],dinner:[['shrimp',170],['squid',100],['broccoli',200],['kimchi',100]],late:[['egg',3],['cucumber',1],['tomato',100],'eggcuke']},
 '2026-10-07':{bf:[['oats',30],['mango',1],['yogurt',1],['egg',2],['creatine',5],'oatmango'],lunch:[['chicken',220],['cucumber',1],['tomato',150],['cabbage',100],['kimchi',150],'leanlunch'],snack:[['burger',2]],dinner:[['chicken',100],['mushroom',150],['zucchini',150],['kimchi',100],'chickmush'],late:[['cucumber',1],['tomato',150]]},
 '2026-10-08':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',30],['banana',1],'oatban'],lunch:[['shrimp',170],['rice',30],['carrot',80],['cabbage',150],['cucumber',1],['kimchi',150],'shrimpcab2'],snack:[['protein',35],['roseapple',240],['nuts',25]],dinner:[['thigh',130],['tofu',150],['greens',300],['kimchi',100],'thighgreenstofu'],late:[['tunaw',1],['cucumber',1],['tomato',100],'tunaveg']},
 '2026-10-09':{pre:[['protein',30],['creatine',5],['banana',1]],bf:[['sweet',120],['egg',3],['cucumber',1],'sweeteggs'],lunch:[['chicken',190],['pumpkin',150],['onion',50],['rice',30],['oil',5],['kimchi',150],'chickpump'],snack:[['protein',30],['dragon',150],['nuts',10]],dinner:[['fish',280],['tomato',200],['zucchini',150],'fishtomz'],late:[['egg',3],['cucumber',1],['tomato',100],'eggcuke']},
 '2026-10-10':{bf:[['egg',3],['tomato',100],['bread',1],['creatine',5],'omtom'],lunch:[['thigh',220],['potato',150],['cabbage',150],['tomato',100],['kimchi',150],'thighpot'],snack:[['protein',30],['pineapple',120],['nuts',10]],dinner:[['chicken',210],['tofu',150],['cabbage',200],['carrot',100],['kimchi',100],'chickcabtofu'],late:[['tunaw',1],['cucumber',1],['tomato',100],'tunaveg']},
 '2026-10-11':{bf:[['sweet',210],['egg',3],['cucumber',1],['creatine',5],'sweeteggs'],lunch:[['chicken',280],['broccoli',250],['rice',45],['tomato',100],['kimchi',150],'chickbroc'],snack:[['protein',40],['roseapple',200],['nuts',15]],dinner:[['thigh',220],['tofu',130],['tomato',200],['zucchini',150],['onion',50],['kimchi',100],'thightomtofu']},
 '2026-10-12':{pre:[['protein',35],['creatine',5]],bf:[['oats',20],['mango',1],['yogurt',1],['egg',3],'oatmango'],lunch:[['fish',280],['pumpkin',200],['broccoli',200],['kimchi',150],['egg',1],'fishpump'],snack:[['protein',40],['jackfruit',100],['apple',1],['nuts',25]],dinner:[['shrimp',120],['tofu',100],['tomato',200],['kimchi',100],'shrimptofu']},
 // 5.26: джекфрут 500 г и 2 яблока с прошлой недели — в перекусы 12–15 окт (папайя убрана), остальное подогнано под норму
 '2026-10-13':{pre:[['protein',30],['creatine',5]],bf:[['egg',2],['oats',40],['banana',1],'oatban'],lunch:[['beef',280],['broccoli',200],['oil',5],['kimchi',150],'beefbroc'],snack:[['protein',40],['jackfruit',150],['apple',1],['nuts',20]],dinner:[['chicken',230],['bokchoy',200],['kimchi',100],'gingchick']},
 // 5.24: дни с лапшой (по пачке целиком в обед): Jjajang, Cheesy, Buldak, ещё раз Jjajang — остальные приёмы подогнаны под норму
 '2026-10-14':{bf:[['sweet',120],['egg',3],['cucumber',1],['creatine',5],'sweeteggs'],lunch:[['ramen_j',1],['chicken',250],['broccoli',200],['kimchi',150]],snack:[['protein',30],['jackfruit',125],['nuts',15]],dinner:[['tunaw',2],['egg',1],['cucumber',1],['tomato',150],['oil',5],'tunasalad']},
 '2026-10-15':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['tomato',100],['bread',1],'omtom'],lunch:[['mince',230],['beans',200],['rice',30],['kimchi',150],'mincebeans'],snack:[['protein',40],['jackfruit',125],['nuts',20]],dinner:[['shrimp',280],['broccoli',200],['kimchi',100],'shrimpbroc']},
 '2026-10-17':{bf:[['mango',1],['yogurt',1],['egg',3],['creatine',5],['tunaw',1],'oatmango'],lunch:[['ramen_c',1],['chicken',220],['broccoli',200],['kimchi',150]],snack:[['protein',35]],dinner:[['squid',280],['cucumber',1],['tomato',100],['oil',5],'squidsalad']},
 '2026-10-18':{bf:[['tunaw',1],['egg',2],['cucumber',1],['creatine',5],'tunabm'],lunch:[['ramen_b',1],['chicken',210],['broccoli',200],['kimchi',150]],snack:[['protein',30],['nuts',10],['apple',1]],dinner:[['pork',260],['greens',250],['oil',10],['kimchi',100],'porkgreens']},
 // 5.29: тунец доедаем (дома 4 в соку + 4 в масле), с 27 окт его в меню нет: 19 окт — 2 банки в масле, 24 и 25 окт — по одной
 '2026-10-19':{pre:[['protein',40],['creatine',5]],bf:[['egg',1],['oats',40],['banana',1],'oatban'],lunch:[['tunao',2],['rice',30],['egg',1],['cucumber',1],['tomato',100],['kimchi',150],'tunarice'],snack:[['protein',35],['mango',1]],dinner:[['beef',190],['bellpep',150],['onion',50],['oil',5],['kimchi',100],'beefpep']},
 '2026-10-21':{bf:[['egg',3],['oats',40],['banana',1],['creatine',5],'oatban'],lunch:[['ramen_j',1],['chicken',260],['broccoli',200],['kimchi',150]],snack:[['protein',40],['nuts',25]],dinner:[['fish',280],['tomato',200],['beans',100],'fishtom']},
 '2026-10-24':{bf:[['egg',3],['oats',45],['yogurt',1],['mango',1],['creatine',5],'oatfruit'],lunch:[['beef',250],['rice',30],['greens',150],['cucumber',1],['kimchi',150],'beefgreens'],snack:[['protein',40],['orange',1],['nuts',10]],dinner:[['fish',300],['broccoli',200],['oil',10],'fishpan']},
 '2026-10-25':{bf:[['egg',3],['oats',40],['yogurt',1],['banana',1],['creatine',5],'oatfruit'],lunch:[['chicken',230],['rice',40],['cucumber',1],['carrot',50],['kimchi',150],['tunao',1]],snack:[['protein',30],['pineapple',120],['nuts',20]],dinner:[['chicken',230],['broccoli',200],['oil',5],['kimchi',100],'chickbrocg']},
 // 5.30: креветок и кальмара в меню больше нет; 26 окт — доедаем остаток кальмара (куплено 500 г)
 '2026-10-26':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',50],['yogurt',1],['banana',1],'oatfruit'],lunch:[['chicken',280],['rice',30],['cucumber',1],['kimchi',150],'thighrice'],snack:[['protein',35],['dragon',180],['nuts',30]],dinner:[['squid',210],['bellpep',150],['onion',50],['oil',10],['kimchi',100],'squidpep']},
// меню 27 окт – 2 ноя: заменяет базовое меню на эту неделю; сковорода сухая антипригарная, овощи без масла
 '2026-10-27':{pre:[['protein',30],['creatine',5]],bf:[['oats',35],['egg',3],['banana',1],'oatban'],lunch:[['pork',200],['rice',55],['zucchini',180],['kimchi',130],['oil',5],'w1porkzuc'],snack:[['protein',40],['apple',1]],dinner:[['shrimp',175],['tunao',1],['cabbage',180],['oil',10],['kimchi',100],'w1shrtuna']},
 '2026-10-28':{bf:[['oats',45],['egg',3],['banana',1],['creatine',5],'oatban'],lunch:[['pork',210],['pumpkin',140],['rice',50],['kimchi',120],['oil',15],'w1porkpump'],snack:[['protein',40],['orange',1]],dinner:[['shrimp',175],['chicken',220],['zucchini',100],['pumpkin',120],['oil',10],['kimchi',110],'w1shrchickzp']},
 '2026-10-29':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['tomato',60],['bread',1],'omtom'],lunch:[['thigh',200],['rice',55],['cabbage',130],['kimchi',80],'w1thigh'],snack:[['protein',30],['banana',1]],dinner:[['chicken',260],['mince',100],['tomato',60],['cucumber',2],['kimchi',80],['oil',5],'w1chickmince']},
 '2026-10-30':{pre:[['protein',30],['creatine',5]],bf:[['oats',50],['egg',3],['apple',1],['yogurt',1],'oatfruit'],lunch:[['rice',30],['tunaw',1],['egg',1],['cucumber',1],['kimchi',140],['oil',10],'tunarice'],snack:[['protein',35],['banana',1]],dinner:[['chicken',300],['broccoli',200],['oil',10],['kimchi',100],'w1chickbroc']},
 '2026-10-31':{bf:[['oats',50],['egg',3],['pineapple',100],['yogurt',1],['creatine',5],'oatfruit'],lunch:[['chicken',180],['egg',1],['rice',65],['zucchini',140],['oil',10],['kimchi',150],['tunaw',1],'w1friedtuna'],snack:[['protein',30],['pineapple',100]],dinner:[['chicken',230],['broccoli',190],['oil',10],['kimchi',110],'w1chickbroc']},
 '2026-11-01':{bf:[['oats',50],['egg',3],['mango',1],['yogurt',1],['creatine',5],'oatfruit'],lunch:[['chicken',260],['rice',30],['broccoli',90],['oil',15],['kimchi',90],'w1chickturm'],snack:[['protein',30],['apple',1]],dinner:[['chicken',190],['zucchini',130],['cabbage',200],['oil',10],['kimchi',110],['tunaw',1],'w1chicktunazc']},
 '2026-11-02':{pre:[['protein',30],['creatine',5]],bf:[['oats',55],['egg',3],['banana',1],['yogurt',1],'oatfruit'],lunch:[['chicken',100],['rice',30],['cucumber',1],['tomato',80],['kimchi',90],['oil',15],['tunaw',1],'w1chicktunacuke'],snack:[['protein',35],['orange',1]],dinner:[['chicken',230],['bellpep',100],['cabbage',130],['oil',10],['kimchi',90],'w1chickpep']},
// меню 3–9 ноя (под пакеты курицы, свинину 180 г и 3 банки тунца в соку): заменяет базовое меню на эту неделю
 '2026-11-03':{pre:[['protein',30],['creatine',5]],bf:[['oats',30],['egg',3],['banana',1],['yogurt',1],'oatfruit'],lunch:[['pork',180],['zucchini',200],['rice',40],['kimchi',120],['oil',10],'w2_11-03_l'],snack:[['protein',40],['mango',1]],dinner:[['chicken',300],['cabbage',160],['zucchini',185],['kimchi',100],['oil',10],'w2_11-03_d']},
 '2026-11-04':{bf:[['oats',40],['egg',3],['mango',1],['yogurt',1],['creatine',5],'oatfruit'],lunch:[['chicken',260],['broccoli',130],['rice',45],['kimchi',120],['oil',10],'w2_11-04_l'],snack:[['protein',35],['orange',1]],dinner:[['chicken',170],['tunaw',1],['cabbage',130],['tomato',90],['kimchi',100],['oil',15],'w2_11-04_d']},
 '2026-11-05':{pre:[['protein',30],['creatine',5]],bf:[['oats',30],['egg',3],['mango',1],['yogurt',1],'oatfruit'],lunch:[['chicken',210],['cucumber',1],['tomato',80],['rice',45],['kimchi',100],['oil',10],'w2_11-05_l'],snack:[['protein',35],['banana',1],['oil',5]],dinner:[['chicken',266],['broccoli',80],['bellpep',70],['kimchi',100],['oil',10],'w2_11-05_d']},
 '2026-11-06':{pre:[['protein',30],['creatine',5]],bf:[['oats',50],['egg',3],['banana',1],['yogurt',1],'oatfruit'],lunch:[['chicken',140],['tunaw',1],['egg',1],['cucumber',1],['rice',20],['kimchi',100],['oil',10],'w2_11-06_l'],snack:[['protein',35],['mango',1]],dinner:[['chicken',170],['zucchini',150],['pumpkin',180],['kimchi',100],['oil',10],'w2_11-06_d']},
 '2026-11-07':{bf:[['oats',40],['egg',3],['mango',1],['yogurt',1],['creatine',5],'oatfruit'],lunch:[['chicken',243],['egg',1],['bellpep',80],['rice',45],['kimchi',110],['oil',10],'w2_11-07_l'],snack:[['protein',35],['banana',1]],dinner:[['chicken',300],['broccoli',70],['tomato',100],['kimchi',80],['oil',10],'w2_11-07_d']},
 '2026-11-08':{bf:[['oats',45],['egg',3],['mango',1],['yogurt',1],['creatine',5],'oatfruit'],lunch:[['chicken',240],['broccoli',110],['rice',40],['kimchi',120],['oil',15],'w2_11-08_l'],snack:[['protein',35],['dragon',170]],dinner:[['chicken',190],['tunaw',1],['pumpkin',120],['bellpep',60],['kimchi',100],['oil',10],'w2_11-08_d']},
 '2026-11-09':{pre:[['protein',30],['creatine',5]],bf:[['oats',35],['egg',3],['pineapple',200],['yogurt',1],'oatfruit'],lunch:[['chicken',270],['cucumber',1],['tomato',80],['rice',45],['kimchi',110],['oil',15],'w2_11-09_l'],snack:[['protein',30],['mango',1]],dinner:[['chicken',230],['bellpep',60],['broccoli',60],['kimchi',80],['oil',10],'w2_11-09_d']},
 '2026-11-10':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',65],['yogurt',1],['dragon',160],'oatfruit'],lunch:[['chicken',210],['broccoli',80],['rice',40],['oil',15],['kimchi',80]],snack:[['protein',30],['mango',1]],dinner:[['chicken',240],['zucchini',200],['kimchi',80],['oil',5]]},
 '2026-11-11':{bf:[['egg',3],['oats',40],['yogurt',1],['mango',1],['creatine',5],'oatfruit'],lunch:[['chicken',170],['rice',40],['cucumber',1],['kimchi',150],['egg',1],['oil',15],['tunaw',1]],snack:[['protein',40],['pineapple',200]],dinner:[['chicken',220],['broccoli',150],['zucchini',100],['oil',5]]},
 '2026-11-12':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',35],['yogurt',1],['mango',1],'oatfruit'],lunch:[['chicken',250],['beans',150],['rice',60],['kimchi',80]],snack:[['protein',30],['dragon',120],['oil',15]],dinner:[['chicken',220],['broccoli',130],['kimchi',80],['oil',10]]},
 '2026-11-13':{pre:[['protein',35],['creatine',5]],bf:[['egg',3],['oats',45],['yogurt',1],['mango',1],'oatfruit'],lunch:[['chicken',120],['rice',45],['broccoli',150],['kimchi',150],['egg',1],['oil',10]],snack:[['protein',40],['dragon',110]],dinner:[['egg',2],['tunaw',1],['chicken',70],['bellpep',190],['kimchi',100]]},
 '2026-11-14':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',40],['yogurt',1],['mango',1],'oatfruit'],lunch:[['phobo',1]],snack:[['protein',40]],dinner:[['chicken',100],['cucumber',1],['tomato',100],['oil',5],['egg',2],['tunaw',1]]},
 '2026-11-15':{bf:[['egg',3],['oats',30],['yogurt',1],['mango',1],['creatine',5],'oatfruit'],lunch:[['phobo',1]],snack:[['protein',30],['dragon',120],['oil',5]],dinner:[['chicken',180],['tunaw',1],['broccoli',90],['kimchi',130],['egg',2]]},
 '2026-11-16':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',45],['yogurt',1],['pineapple',210],'oatfruit'],lunch:[['chicken',250],['rice',35],['cucumber',1],['oil',10]],snack:[['protein',30],['mango',1]],dinner:[['tunaw',1],['chicken',70],['bellpep',120],['onion',70],['oil',10]]},
 '2026-11-17':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',30],['yogurt',1],['dragon',60],'oatfruit'],lunch:[['ramen_b',1],['chicken',280],['zucchini',150]],snack:[['protein',10]],dinner:[['chicken',280],['pumpkin',260],['oil',10]]},
 '2026-11-18':{bf:[['egg',3],['oats',30],['yogurt',1],['mango',1],['creatine',5],'oatfruit'],lunch:[['phobo',1]],snack:[['protein',40],['dragon',60]],dinner:[['chicken',160],['tomato',180],['beans',90],['oil',5],['egg',2],['tunaw',1]]},
 '2026-11-19':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',35],['yogurt',1],['dragon',100],'oatfruit'],lunch:[['ramen_ch',1],['chicken',210],['zucchini',150],['oil',5]],snack:[['protein',35]],dinner:[['chicken',210],['cabbage',190]]},
 '2026-11-20':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',50],['yogurt',1],['dragon',110],'oatfruit'],lunch:[['chicken',300],['pumpkin',120],['onion',50],['rice',30],['oil',10]],snack:[['protein',45],['mango',1]],dinner:[['chicken',120],['bellpep',80],['onion',50],['beans',150],['zucchini',100],['oil',10]]},
 '2026-11-21':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',35],['yogurt',1],['dragon',110],'oatfruit'],lunch:[['ramen_o',1],['chicken',250],['zucchini',140],['oil',5]],snack:[['protein',30]],dinner:[['tunaw',1],['chicken',80],['pumpkin',150]]},
 '2026-11-22':{bf:[['egg',3],['oats',40],['yogurt',1],['dragon',100],['creatine',5],'oatfruit'],lunch:[['phobo',1]],snack:[['protein',40],['pineapple',50]],dinner:[['tunaw',1],['chicken',160],['zucchini',100],['rice',30],['oil',5],['egg',2]]},
 '2026-11-23':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',50],['yogurt',1],['mango',1],'oatfruit'],lunch:[['chicken',280],['rice',30],['pumpkin',150],['cucumber',1],['oil',10]],snack:[['protein',30],['dragon',100]],dinner:[['chicken',170],['bellpep',150],['onion',50],['pumpkin',130],['oil',10]]},
 '2026-11-24':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',60],['yogurt',1],['dragon',150],'oatfruit'],lunch:[['chicken',280],['rice',35],['pumpkin',150],['oil',15]],snack:[['protein',30],['mango',1]],dinner:[['chicken',170],['bellpep',120],['oil',10]]},
 '2026-11-25':{bf:[['egg',3],['oats',55],['yogurt',1],['mango',1],['creatine',5],'oatfruit'],lunch:[['chicken',240],['rice',30],['zucchini',100],['oil',15],['egg',1]],snack:[['protein',45],['pineapple',200]],dinner:[['tunaw',1],['chicken',150],['tomato',200],['onion',50],['oil',5]]},
 '2026-11-26':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',60],['yogurt',1],['dragon',150],'oatfruit'],lunch:[['chicken',220],['rice',30],['broccoli',150],['oil',10]],snack:[['protein',20],['pineapple',200]],dinner:[['chicken',270],['broccoli',150],['oil',15]]},
 '2026-11-27':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',45],['yogurt',1],['mango',1],'oatfruit'],lunch:[['chicken',220],['egg',1],['rice',30],['pumpkin',120],['oil',5]],snack:[['protein',10],['dragon',150]],dinner:[['tunaw',1],['chicken',140],['broccoli',250],['oil',15]]},
 '2026-11-28':{pre:[['protein',30],['creatine',5]],bf:[['egg',3],['oats',55],['yogurt',1],['mango',1],'oatfruit'],lunch:[['chicken',250],['rice',30],['bellpep',130],['egg',2],['oil',10]],snack:[['protein',25],['dragon',150]],dinner:[['chicken',200],['broccoli',170],['oil',5]]},
 '2026-11-29':{bf:[['egg',3],['oats',35],['yogurt',1],['mango',1],['creatine',5],'oatfruit'],lunch:[['chicken',130],['rice',30],['cucumber',1],['oil',10],['tunaw',1]],snack:[['protein',45],['dragon',150]],dinner:[['chicken',280],['rice',30],['cucumber',1],['tomato',90],['oil',15]]},
 '2026-11-30':{pre:[['protein',40],['creatine',5]],bf:[['egg',3],['oats',50],['yogurt',1],['mango',1],'oatfruit'],lunch:[['chicken',280],['rice',30],['onion',50],['cucumber',1],['oil',10]],snack:[['protein',35],['pineapple',150]],dinner:[['chicken',170],['tomato',200],['beans',100],['oil',15]]},
};
// разовые задачи «Заготовок» по неделям: [id, что, подробно]
const PREP_EXTRA={}; // разовые задачи «Заготовок» по неделям: {ГГГГ-ММ-ДД: [[id, что, подробно], ...]}
// чек GO! 5 окт 15:13 (≈ 982 тыс ₫ продукты, ≈ 328 тыс ₫ не продукты): что реально куплено, г или шт. Заносим один раз (S.seed2)
const RECEIPT={ck:'2026-10-06',at:new Date(2026,9,5,15,13).getTime(),q:{orange:2,bread:1,jackfruit:1270,pumpkin:622,mango:3,chicken:1700,broccoli:1000,dragon:484,kimchi:1000,tomato:1832,cucumber:13,potato:344,mushroom:250,yogurt:4,banana:7,zucchini:908,greens:544,carrot:198,cabbage:1020,tunao:1,sweet:340,roseapple:708,fish:540,rongbien:6}};
// что было дома 4 окт — заносим один раз, чтобы список покупок на 6–12 окт сразу был верным
const HOME_SEED={ck:'2026-10-06',at:new Date(2026,9,4,21).getTime(),line:'ДОМА: орехи 234 г; протеин много; креатин есть; специи есть; овсянка много; тунец в соку 4 банки; тунец в масле 4 банки; чеснок 427 г; помидоры 520 г; оливковое масло есть; растительное масло есть; соль есть; яблоки 2; огурцы 3; лук 1,2 кг; вареных яиц 13; кимчи 1 кг; тофу 900 г; креветки 520 г; кальмар 100 г; рыба 133 г; куриное филе 1340 г; бедра 1035 г; вареного риса 600 г'};
const SWAPP=['chicken','thigh','fish','pork','beef','mince','tunaw','tunao','sardine','tofu'];
// Блюда: [id, название, приёмы, продукты, шаги]. В menus.json приём может ссылаться на блюдо третьим элементом
const RECIPES=[
 ['w2_11-03_l','Свинина с кабачком и рисом',['lunch'],[['pork',180],['zucchini',200],['rice',40]],['Свинину тонкими ломтиками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Кабачок добавить на 5–8 мин под крышкой, без масла', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-03_d','Курица с капустой и кабачком',['dinner'],[['chicken',300],['cabbage',160],['zucchini',195]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Капусту, кабачок добавить на 5–8 мин под крышкой, без масла', 'Кимчи рядом']],
 ['w2_11-04_l','Курица с брокколи и рисом',['lunch'],[['chicken',260],['broccoli',130],['rice',45]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Брокколи добавить на 5–8 мин под крышкой, без масла', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-04_d','Курица и тунец с капустой и помидорами',['dinner'],[['chicken',170],['tunaw',1],['cabbage',130],['tomato',90]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Капусту добавить на 5–8 мин под крышкой, без масла', 'Помидоры и огурец нарезать свежими', 'Тунец без жидкости разломать вилкой и добавить в конце', 'Кимчи рядом']],
 ['w2_11-05_l','Курица с огурцом, помидорами и рисом',['lunch'],[['chicken',230],['cucumber',1],['tomato',90],['rice',45]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Помидоры и огурец нарезать свежими', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-05_d','Курица с брокколи и перцем',['dinner'],[['chicken',256],['broccoli',110],['bellpep',100]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Брокколи, болгарский перец добавить на 5–8 мин под крышкой, без масла', 'Кимчи рядом']],
 ['w2_11-06_l','Курица и тунец с огурцом и рисом',['lunch'],[['chicken',140],['tunaw',1],['egg',1],['cucumber',1],['rice',20]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Помидоры и огурец нарезать свежими', 'Тунец без жидкости разломать вилкой и добавить в конце', 'Варёное яйцо нарезать сверху', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-06_d','Курица с кабачком и тыквой',['dinner'],[['chicken',170],['zucchini',150],['pumpkin',180]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Кабачок, тыкву добавить на 5–8 мин под крышкой, без масла', 'Кимчи рядом']],
 ['w2_11-07_l','Курица с перцем и рисом',['lunch'],[['chicken',243],['egg',1],['bellpep',80],['rice',45]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Болгарский перец добавить на 5–8 мин под крышкой, без масла', 'Варёное яйцо нарезать сверху', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-07_d','Курица с брокколи и помидорами',['dinner'],[['chicken',280],['broccoli',110],['tomato',100]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Брокколи добавить на 5–8 мин под крышкой, без масла', 'Помидоры и огурец нарезать свежими', 'Кимчи рядом']],
 ['w2_11-08_l','Курица с брокколи и рисом',['lunch'],[['chicken',240],['broccoli',140],['rice',35]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Брокколи добавить на 5–8 мин под крышкой, без масла', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-08_d','Курица и тунец с тыквой и перцем',['dinner'],[['chicken',190],['tunaw',1],['pumpkin',120],['bellpep',80]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Тыкву, болгарский перец добавить на 5–8 мин под крышкой, без масла', 'Тунец без жидкости разломать вилкой и добавить в конце', 'Кимчи рядом']],
 ['w2_11-09_l','Курица с огурцом, помидорами и рисом',['lunch'],[['chicken',260],['cucumber',1],['tomato',100],['rice',45]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Помидоры и огурец нарезать свежими', 'Готовый рис разогреть', 'Кимчи рядом']],
 ['w2_11-09_d','Курица с перцем и брокколи',['dinner'],[['chicken',220],['bellpep',80],['broccoli',90]],['Курицу кубиками или полосками на сухую антипригарную сковороду 8–10 мин, соль, перец', 'Болгарский перец, брокколи добавить на 5–8 мин под крышкой, без масла', 'Кимчи рядом']],
 ['w1shrtuna','Креветки с тунцом и капустой',['dinner'],[['shrimp',175],['tunao',1],['cabbage',180],['oil',10]],['Креветки на сухую сковороду 3–4 мин, вынуть','Капусту соломкой на 5 мин под крышкой','Тунец из банки (масло слить) и креветки вернуть на 1–2 мин, полить оливковым маслом']],
 ['w1friedtuna','Жареный рис с курицей, тунцом и яйцом',['lunch'],[['chicken',150],['tunaw',1],['egg',1],['rice',105],['zucchini',140],['oil',10]],['Курицу кубиками на сухую сковороду 6 мин, кабачок на 4 мин','Рис готовый и яйцо добавить, перемешать 3 мин','Тунец без жидкости разломать вилкой, добавить в конце, полить оливковым маслом']],
 ['w1chicktunazc','Курица и тунец с кабачком и капустой',['dinner'],[['chicken',190],['tunaw',1],['zucchini',100],['cabbage',120],['oil',5]],['Курицу полосками на сухую сковороду 8 мин','Капусту и кабачок добавить на 5–7 мин под крышкой','Тунец без жидкости в конце на 1 мин, полить оливковым маслом']],
 ['w1chicktunacuke','Курица с тунцом, рисом, огурцом и помидорами',['lunch'],[['chicken',150],['tunaw',1],['rice',40],['cucumber',1],['tomato',60],['oil',15]],['Курицу полосками на сухую сковороду 8–10 мин','Рис разогреть, тунец без жидкости разломать вилкой','Огурец и помидоры нарезать, заправить оливковым маслом']],
 ['w1oatapple','Овсянка с яблоком и варёные яйца',['bf'],[['oats',40],['egg',3],['apple',1]],['Овсянку залить кипятком на 5 мин','Яблоко нарезать сверху','Яйца из запаса']],
 ['w1oatmango','Овсянка с манго и варёные яйца',['bf'],[['oats',50],['mango',1],['egg',3]],['Овсянку залить кипятком на 5 мин','Манго кубиками сверху','Яйца из запаса']],
 ['w1porkzuc','Свинина с кабачком и рисом',['lunch'],[['pork',200],['rice',40],['zucchini',220],['kimchi',150]],['Свинину тонкими ломтиками на сухую антипригарную сковороду, 8–10 мин, соль, перец','Кабачок полукольцами добавить на 5 мин','Готовый рис разогреть, кимчи рядом']],
 ['w1shrchick','Креветки с курицей и капустой',['dinner'],[['shrimp',175],['chicken',140],['cabbage',210],['oil',5]],['Курицу полосками на сухую сковороду, 8 мин','Креветки добавить на 3–4 мин','Капусту соломкой на 5 мин под крышкой, в конце полить оливковым маслом (сколько — в составе блюда), соль, перец']],
 ['w1porkpump','Свинина с тыквой и рисом',['lunch'],[['pork',210],['pumpkin',190],['rice',35],['kimchi',150]],['Свинину ломтиками на сухую сковороду, 8–10 мин','Тыкву кубиками добавить, ½ стакана воды, под крышкой 12–15 мин','Готовый рис разогреть, кимчи рядом']],
 ['w1shrchickzp','Креветки с курицей, кабачком и тыквой',['dinner'],[['shrimp',175],['chicken',210],['zucchini',100],['pumpkin',150],['oil',5]],['Курицу кубиками на сухую сковороду, 8 мин','Тыкву кубиками с водой под крышкой 10 мин','Кабачок и креветки на 4 мин, в конце полить оливковым маслом (сколько — в составе блюда)']],
 ['w1thigh','Бёдра с рисом и капустой',['lunch'],[['thigh',210],['rice',40],['cabbage',210],['kimchi',100]],['Бёдра (с костью) на сухую сковороду под крышкой 20–25 мин, перевернуть, кожу потом снять','Капусту соломкой на 5 мин в том же жире','Готовый рис разогреть']],
 ['w1chickmince','Курица и свиной фарш на одной сковороде',['dinner'],[['chicken',200],['mince',100],['tomato',100],['cucumber',2]],['Курицу кубиками на сухую сковороду, 6 мин','Свиной фарш крошкой добавить на 5 мин, помидоры на 3 мин','Огурцы сырыми рядом, кимчи']],
 ['w1chickmush','Курица с грибами и брокколи',['dinner'],[['chicken',270],['mushroom',190],['broccoli',180],['oil',5]],['Курицу полосками на сухой сковороде 8 мин','Грибы 5 мин, потом брокколи ½ стакана воды под крышкой 5 мин','В конце масло 5 г, соль, перец']],
 ['w1chickbroc','Курица с брокколи',['dinner'],[['chicken',180],['broccoli',230],['oil',5]],['Курицу полосками на сухую сковороду 8 мин','Брокколи с водой под крышкой 5 мин','В конце масло 5 г, соль, перец']],
 ['w1chickturm','Курица с рисом и брокколи, куркума',['lunch'],[['chicken',280],['rice',30],['broccoli',130],['oil',10]],['Курицу кубиками с куркумой на сухой сковороде 8–10 мин','Брокколи с водой под крышкой 5 мин, в конце полить оливковым маслом (сколько — в составе блюда)','Готовый рис разогреть, кимчи рядом']],
 ['w1chickzc','Курица с кабачком и капустой',['dinner'],[['chicken',280],['zucchini',100],['cabbage',190],['oil',5]],['Курицу полосками на сухой сковороде 8 мин','Капусту и кабачок добавить на 5–7 мин под крышкой','В конце масло 5 г, соль, перец']],
 ['w1chickcuke','Курица с рисом, огурцом и помидорами',['lunch'],[['chicken',240],['rice',35],['cucumber',1],['tomato',100]],['Курицу полосками на сухую сковороду 8–10 мин','Рис разогреть','Огурец и помидоры нарезать свежими']],
 ['w1chickpep','Курица с болгарским перцем и капустой',['dinner'],[['chicken',240],['bellpep',100],['cabbage',210],['oil',10]],['Курицу кубиками на сухой сковороде 8 мин','Перец и капусту добавить на 6 мин под крышкой','В конце масло 10 г, соль, перец']],
 ['oatban','Овсянка с бананом и варёные яйца',['bf'],[['egg',3],['oats',50],['banana',1]],['Овсянку залить кипятком на 5 мин','Банан нарезать сверху','Яйца из запаса']],
 ['omtom','Омлет с помидорами и багет',['bf'],[['egg',3],['tomato',100],['bread',1]],['Помидоры кубиками 2 мин на сковороде','Влить взбитые яйца, под крышкой 3–4 мин','С багетом']],
 ['sweeteggs','Рис с яйцами и огурцом',['bf'],[['rice',50],['egg',3],['cucumber',1]],['Рис сварить заранее или взять готовый из морозилки, разогреть','Яйца из запаса, огурец нарезать']],
 ['tunabm','Бань ми с тунцом и яйцом',['bf','lunch'],[['bread',1],['tunaw',1],['egg',1],['cucumber',1]],['Багет 1 мин на сухой сковороде','Тунец без жидкости размять с перцем и лаймом','В багет — тунец, яйцо кружками, огурец']],
 ['oatfruit','Овсянка или овсяные блинчики, фрукт, йогурт и яйца',['bf'],[['oats',50],['egg',3],['yogurt',1],['banana',1]],['Овсянку залить кипятком на 5 мин — или блинчики: измельчить овсянку, смешать с 1–2 яйцами, по 2–3 мин с каждой стороны на сухой сковороде','Фрукт нарезать сверху, йогурт — баночка 100 г','Остальные яйца варёные из запаса']],
 ['oatmango','Овсянка с манго, йогурт и яйца',['bf'],[['oats',50],['mango',1],['yogurt',1],['egg',2]],['Овсянку залить кипятком на 5 мин','Манго кубиками, йогурт сверху','Яйца из запаса']],
 ['friedrice','Жареный рис с курицей и яйцом',['lunch'],[['chicken',120],['egg',1],['rice',40],['zucchini',150],['oil',5]],['Рис лучше вчерашний, из холодильника','Курицу кубиками 5 мин на сковороде','Сдвинуть, вбить яйцо, перемешать','Кабачки кубиком жарить на сухой сковороде 3 мин, без масла; добавить рис, 3–4 мин на сильном огне, соль, перец']],
 ['shrimprice','Жареный рис с креветками',['lunch'],[['shrimp',150],['egg',1],['rice',40],['bellpep',150],['oil',5]],['Креветки 2 мин на сковороде, отложить','Яйцо на сковороду, перемешать','Перец соломкой и рис 3–4 мин (перец на сухой сковороде, без масла), вернуть креветки, лайм']],
 ['curry','Курица с рисом, тушёная с куркумой',['lunch'],[['chicken',150],['rice',50],['zucchini',150],['oil',5]],['Курицу кубиками обжарить 3 мин','Рис готовый добавить в конец, ½ стакана воды, куркума, перец','Под крышкой 15 мин, в конце кабачки на 3 мин']],
 ['porkstir','Свинина с овощами и рисом',['lunch'],[['pork',150],['rice',40],['cabbage',200],['oil',5]],['Свинину тонкими полосками 5 мин на сильном огне','Капусту туда же на 3–4 мин, без масла, чеснок, перец','С рисом из рисоварки']],
 ['tofutom','Тофу в помидорах с яйцом и рисом',[],[['tofu',200],['tomato',150],['egg',2],['rice',30]],['Помидоры кубиками 3 мин на сковороде без масла','Тофу кубиками туда же, 5 мин','Влить взбитые яйца, помешать 1 мин','С рисом']],
 ['beefbroc','Говядина с брокколи и рисом',['lunch','dinner'],[['beef',150],['broccoli',200],['rice',50],['oil',5]],['Брокколи соцветиями 3 мин в кипятке или на пару','Говядину тонко, 2 мин на сильном огне с чесноком','Брокколи туда же на 1 мин, перец','С рисом из рисоварки']],
 ['tunarice','Рис с тунцом, яйцом и огурцом',['lunch'],[['tunaw',2],['rice',50],['egg',1],['cucumber',1],['tomato',100]],['Рис из рисоварки','Тунец без жидкости, яйцо из запаса','Огурец и помидоры нарезать, сырыми, лайм, перец — готовить не нужно']],
 ['porkpot','Свинина с картофелем и капустой',['lunch'],[['pork',150],['potato',250],['cabbage',150],['oil',5]],['Картофель кубиками на пару в рисоварке 15 мин','Свинину полосками 5 мин на сковороде','Капусту туда же на 4 мин, затем картофель, перец, чеснок']],
 ['mincebeans','Фарш со стручковой фасолью и рисом',['lunch'],[['mince',120],['beans',200],['rice',50]],['Фарш на сухую сковороду 5 мин, разбивая лопаткой','Фасоль кусочками туда же, ¼ стакана воды, под крышкой 5 мин','Чеснок, перец, с рисом']],
 ['chickpump','Курица, тушённая с тыквой, и рис',['lunch'],[['chicken',180],['pumpkin',250],['onion',50],['rice',30],['oil',5]],['Лук и курицу кубиками обжарить 3 мин','Тыкву кубиками, ½ стакана воды, куркума','Под крышкой 12 мин, с рисом']],
 ['fishsweet','Рыба на пару с рисом и зеленью',['lunch'],[['fish',200],['rice',65],['greens',150]],['Рис сварить заранее или взять готовый из морозилки','Рыбу на пару 10 мин, лимон, имбирь','Водяной шпинат 2 мин в кипятке, чеснок']],
 ['thighrice','Курица с куркумой, рис и огурец',['lunch'],[['chicken',180],['rice',50],['cucumber',1]],['Филе натереть куркумой, солью, перцем','Полосками на сковороду 8–10 мин, средний огонь','С рисом и огурцом']],
 ['banhmichick','Бань ми с курицей и овощами',['lunch'],[['bread',2],['chicken',150],['cucumber',1],['carrot',50]],['Курицу полосками 6 мин на сковороде, перец, чеснок','Морковь соломкой, огурец полосками','Багеты подогреть 1 мин, начинить курицей и овощами']],
 ['beefgreens','Говядина с водяным шпинатом и рисом',['lunch'],[['beef',150],['rice',50],['greens',150],['cucumber',1]],['Рис из рисоварки','Говядину тонко, 2 мин на сильном огне с чесноком','Водяной шпинат кусками туда же на 2 мин, перец, лайм','С рисом и огурцом']],
 ['shrimpcab','Креветки с капустой, морковью и рисом',['lunch'],[['shrimp',180],['rice',40],['carrot',80],['cabbage',100],['oil',5]],['Морковь и капусту соломкой 3 мин на сковороде','Креветки туда же на 2 мин, чеснок, перец','С рисом из рисоварки, лайм']],
 ['omelet','Омлет с курицей и овощами',['dinner'],[['egg',2],['chicken',100],['bellpep',200]],['Курицу мелко и обжарить 5 мин без масла','Перец кубиками на 3 мин','Залить взбитыми яйцами, под крышкой 4 мин']],
 ['squidsalad','Тёплый салат с кальмаром',['dinner'],[['squid',200],['cucumber',1],['tomato',100],['oil',5]],['Кальмар кольцами в кипяток на 1 мин','Огурец и помидоры нарезать','Смешать, масло, лайм, соль, чили']],
 ['chickmush','Курица с грибами',['dinner'],[['chicken',200],['mushroom',150],['zucchini',100],['oil',5]],['Курицу полосками 6 мин на сковороде','Грибы и кабачки туда же на 5 мин','Соль, перец, чеснок']],
 ['fishtom','Рыба в помидорах',['dinner'],[['fish',200],['tomato',200],['beans',100],['oil',5]],['Помидоры кубиками 3 мин на сковороде','Рыбу сверху, под крышку на 8 мин','Фасоль сбоку на пару минут, перец, лайм']],
 ['beefpep','Говядина с болгарским перцем и луком',['dinner'],[['beef',150],['bellpep',150],['onion',50],['oil',5]],['Перец и лук полосками 3 мин на сильном огне','Говядину тонко туда же на 2 мин','Чеснок, чёрный перец, соль']],
 ['gingchick','Курица с имбирём и бок-чоем',['dinner'],[['chicken',200],['bokchoy',200],['oil',5]],['Курицу полосками 6 мин с тёртым имбирём и чесноком','Бок-чой разрезать вдоль, туда же на 2–3 мин','Соль, перец']],
 ['chickbrocg', 'Курица с брокколи и чесноком', ['dinner'], [['chicken', 220], ['broccoli', 200], ['oil', 5]], ['Брокколи (или цветная капуста) 3 мин в кипятке', 'Курицу полосками 6 мин на сильном огне с чесноком', 'Овощи туда же на 1–2 мин, перец, лайм']],
 ['chickcab', 'Курица с капустой, морковью и рисом', ['lunch'], [['chicken', 180], ['rice', 40], ['carrot', 80], ['cabbage', 100], ['oil', 5]], ['Морковь и капусту соломкой 3 мин на сковороде', 'Курицу полосками туда же на 6 мин, чеснок, перец', 'С рисом из рисоварки, лайм']],
 ['chickpumpd', 'Курица с тыквой на ужин', ['dinner'], [['chicken', 200], ['pumpkin', 250], ['onion', 50]], ['Тыкву кусками на пару в рисоварке 15 мин', 'Лук полукольцами 3 мин, курицу полосками туда же на 6 мин', 'Тыкву к курице, перец, соль']],
 ['chickpep', 'Курица с перцем и луком', ['dinner'], [['chicken', 200], ['bellpep', 150], ['onion', 50], ['oil', 5]], ['Перец и лук 3 мин на сильном огне', 'Курицу полосками туда же на 6 мин', 'Чеснок, перец, лайм']],
 ['chicksalad', 'Тёплый салат с курицей', ['dinner'], [['chicken', 200], ['cucumber', 1], ['tomato', 100], ['oil', 5]], ['Курицу полосками 6 мин на сковороде, остудить 3 мин', 'Огурец и помидоры нарезать', 'Смешать, масло, лайм, соль, чили']],
 ['tunasalad','Салат с тунцом, яйцом и овощами',['dinner','late'],[['tunaw',2],['egg',1],['cucumber',1],['tomato',150],['oil',5]],['Тунец без жидкости, яйцо из запаса','Огурец и помидоры нарезать','Смешать, масло, лайм, перец — готовить не нужно']],
 ['shrimpbroc','Креветки с брокколи и чесноком',['dinner'],[['shrimp',200],['broccoli',200],['oil',5]],['Брокколи 3 мин в кипятке','Креветки 2–3 мин на сильном огне с чесноком','Брокколи туда же на 1 мин, перец, лайм']],
 ['porkgreens','Свинина с водяным шпинатом и чесноком',['dinner'],[['pork',180],['greens',250],['oil',5]],['Свинину тонко 5 мин на сковороде','Водяной шпинат с чесноком туда же на 2–3 мин на сильном огне','Соль, перец']],
 ['meatballs','Тефтели из фарша в томате',['dinner'],[['mince',150],['tomato',200],['onion',50]],['Фарш с солью и перцем скатать в шарики','Помидоры и лук 3 мин на сковороде','Тефтели туда же, под крышку на 10 мин']],
 ['tofumince','Тофу с фаршем в томате',[],[['tofu',200],['mince',80],['tomato',150]],['Фарш на сухую сковороду 4 мин','Помидоры кубиками туда же на 3 мин','Тофу кубиками, под крышку на 5 мин, перец, зелёный лук']],
 ['squidpep','Кальмар с перцем и луком',['dinner'],[['squid',200],['bellpep',150],['onion',50],['oil',5]],['Перец и лук 3 мин на сильном огне','Кальмар кольцами туда же ровно на 2 мин','Чеснок, перец, лайм']],
 ['fishpan','Рыба на сковороде с овощами',['dinner'],[['fish',200],['broccoli',200],['oil',5]],['Рыбу посолить, поперчить, 3–4 мин с каждой стороны','Брокколи туда же или рядом на 4 мин','Лайм, чеснок']],
 ['shrimppump','Креветки с тыквой',['dinner'],[['shrimp',150],['pumpkin',250],['onion',50]],['Тыкву кусками на пару в рисоварке 15 мин','Лук полукольцами 3 мин на сковороде, креветки туда же на 2–3 мин','Тыкву к креветкам, перец, соль']],
 ['eggcuke','Яйца с огурцом и помидором',['late'],[['egg',3],['cucumber',1],['tomato',100]],['Яйца из запаса, овощи нарезать, соль и перец']],
 ['tofuveg','Тофу с овощами',[],[['tofu',150],['zucchini',100]],['Тофу и кабачки на сухую сковороду на 5 мин']],
 ['tunacuke','Тунец с огурцом',['late'],[['tunaw',1],['cucumber',1]],['Тунец без жидкости, огурец нарезать, перец и лайм']],
 ['sardveg','Сардины с помидором',['late'],[['sardine',1],['tomato',100]],['Сардины из банки, помидор нарезать — готовить не нужно']],
 // неделя 6–12 окт (по чеку): блюда без приёмов не предлагаются в выборе
 ['chickzuc','Курица с кабачками и рисом',['lunch'],[['chicken',180],['zucchini',200],['rice',40],['cucumber',1],['tomato',100]],['Кабачки кружками 4–5 мин на сухой антипригарной сковороде','Курицу полосками туда же 6 мин, чеснок, перец, соль','С рисом; огурец и помидор нарезать']],
 ['thighgreens','Бёдра с водяным шпинатом и рисом',[],[['thigh',220],['greens',200],['rice',40]],['С бёдер снять кожу, нарезать полосками','8–10 мин на сухой сковороде, чеснок','Водяной шпинат туда же на 2–3 мин на сильном огне','С рисом']],
 ['thighgreensd','Бёдра с водяным шпинатом',[],[['thigh',220],['greens',300]],['С бёдер снять кожу, нарезать полосками','8–10 мин на сухой сковороде, чеснок','Водяной шпинат туда же на 2–3 мин на сильном огне']],
 ['chickmushz','Курица с грибами и кабачками',['dinner'],[['chicken',220],['mushroom',250],['zucchini',150]],['Грибы и кабачки 5 мин на сухой сковороде','Курицу полосками туда же 6 мин','Соль, перец, чеснок']],
 ['shrimpcab2','Креветки с капустой, морковью и рисом',['lunch'],[['shrimp',180],['rice',40],['carrot',80],['cabbage',150],['cucumber',1]],['Капусту и морковь соломкой 4 мин на сухой сковороде, 2 ст. л. воды','Креветки туда же на 2–3 мин, чеснок, перец','С рисом, лайм']],
 ['fishtomz','Рыба баса в помидорах с кабачками',['dinner'],[['fish',270],['tomato',200],['zucchini',150]],['Помидоры и кабачки 4 мин на сковороде без масла','Рыбу кусками сверху, под крышку на 8 мин','Перец, лайм, зелень']],
 ['thighpot','Бёдра с картофелем и капустой',[],[['thigh',220],['potato',250],['cabbage',150],['tomato',100]],['Картофель кубиками на пару в рисоварке 15 мин','С бёдер снять кожу, полосками 8–10 мин на сухой сковороде','Капусту туда же на 4 мин, затем картофель, перец, чеснок']],
 ['chickcab','Курица с капустой и морковью',['dinner'],[['chicken',220],['cabbage',200],['carrot',100]],['Капусту и морковь соломкой 5 мин на сухой сковороде, 2 ст. л. воды','Курицу полосками туда же 6 мин','Соль, перец, чеснок']],
 ['chickbroc','Курица с брокколи и рисом',['lunch'],[['chicken',200],['broccoli',250],['rice',40],['tomato',100]],['Брокколи соцветиями 3 мин в кипятке или на пару','Курицу полосками 6 мин на сухой сковороде, чеснок','Брокколи туда же на 1 мин, с рисом и помидором']],
 ['thightom','Бёдра в помидорах с кабачками',[],[['thigh',220],['tomato',200],['zucchini',150],['onion',50]],['С бёдер снять кожу, кусочками 8 мин на сухой сковороде','Лук, помидоры и кабачки туда же','Под крышкой 8 мин, перец, соль']],
 ['fishpump','Рыба на пару с тыквой и брокколи',['lunch'],[['fish',270],['pumpkin',300],['broccoli',200]],['Тыкву кусками на пару в рисоварке 15 мин','Рыбу и брокколи туда же на последние 10 мин','Соль, перец, лайм']],
 ['shrimptofu','Креветки с тофу в помидорах',[],[['shrimp',140],['tofu',100],['tomato',200]],['Помидоры кубиками 3 мин на сковороде без масла','Тофу кубиками туда же на 4 мин','Креветки на 2–3 мин, перец, зелёный лук']],
 ['tofuzuc','Тофу с кабачками',[],[['tofu',150],['zucchini',150]],['Тофу и кабачки кубиками 5 мин на сухой сковороде, соль, перец']],
 ['tunaveg','Тунец с огурцом и помидором',['late'],[['tunaw',1],['cucumber',1],['tomato',100]],['Тунец без жидкости, огурец и помидор нарезать, перец и лайм']],
 ['chickmushtofu','Курица с тофу и грибами',[],[['chicken',150],['tofu',150],['mushroom',250],['zucchini',150]],['Тофу кубиками 4–5 мин на сухой антипригарной сковороде до корочки, отложить','Грибы и кабачки 5 мин на сухой сковороде','Курицу полосками туда же 6 мин, затем тофу, чеснок, перец']],
 ['thighgreenstofu','Бёдра с тофу и водяным шпинатом',[],[['thigh',150],['tofu',150],['greens',300]],['С бёдер снять кожу, полосками 8 мин на сухой сковороде','Тофу кубиками туда же на 4 мин','Водяной шпинат с чесноком на 2–3 мин на сильном огне, перец']],
 ['chickcabtofu','Курица с тофу, капустой и морковью',[],[['chicken',160],['tofu',150],['cabbage',200],['carrot',100]],['Капусту и морковь соломкой 5 мин на сухой сковороде, 2 ст. л. воды','Курицу полосками туда же 6 мин','Тофу кубиками на 4 мин, соль, перец, чеснок']],
 ['thightomtofu','Бёдра с тофу в помидорах с кабачками',[],[['thigh',160],['tofu',150],['tomato',200],['zucchini',150],['onion',50]],['С бёдер снять кожу, кусочками 8 мин на сухой сковороде','Лук, помидоры и кабачки туда же','Тофу кубиками, под крышкой 8 мин, перец, соль']],
 ['leanlunch','Куриное филе с большим овощным салатом',[],[['chicken',220],['cucumber',1],['tomato',150],['cabbage',100],['kimchi',150]],['Филе полосками 6–8 мин на сухой антипригарной сковороде, соль, перец, чеснок','Огурцы, помидоры, капусту нарезать, лайм, немного горчицы и яблочного уксуса','С кимчи. Без риса и масла: углеводы сегодня уйдут на бургер']],
 ['oatjack','Овсянка с джекфрутом и варёные яйца',['bf'],[['egg',3],['oats',50],['jackfruit',100]],['Овсянку залить кипятком на 5 мин','Джекфрут кусочками сверху','Яйца из запаса']]];
const RECBY=Object.fromEntries(RECIPES.map(r=>[r[0],r]));
// Способы приготовления основного белка: [id, название, текст]
const METHODS={
 chicken:[['pan','Сковорода',''],['steam','На пару','Курица на пару: кусочками на решётку рисоварки, 20–25 мин. Соль, перец, куркума'],['stew','Тушёная','Курица тушёная: обжарить 3 мин, овощи и ½ стакана воды, под крышкой 12–15 мин']],
 thigh:[['pan','Сковорода',''],['stew','Тушёная','Бёдра тушёные с овощами: под крышкой 20 мин, ½ стакана воды'],['steam','На пару','Бёдра на пару: решётка рисоварки, 30 мин']],
 fish:[['pan','Сковорода',''],['steam','На пару','Рыба на пару: решётка рисоварки 10–12 мин, лимон и имбирь']],
 shrimp:[['pan','Сковорода',''],['boil','Отварные','Креветки отварить 2–3 мин, лайм, перец']],
 squid:[['pan','Сковорода',''],['boil','Отварной, салат','Кальмар в кипяток на 1 мин, нарезать в салат с огурцом и лаймом']],
 pork:[['pan','Сковорода',''],['stew','Тушёная','Свинина тушёная с овощами: под крышкой 15 мин']],
 tofu:[['pan','Обжарить',''],['cold','Без жарки','Тофу кубиками, соль, перец, чили — без жарки']]};
const PRESETS=[['Чипсы, пачка 50 г','Snack khoai tây',270,3,17,26],['Печенье, 3 шт','Bánh quy',160,2,7,24],['Мороженое, рожок','Kem ốc quế',250,4,12,30],['Шоколадный батончик','Thanh socola',230,3,11,30],['Кофе со сгущёнкой и льдом','Cà phê sữa đá',150,2,4,26],['Чёрный кофе','Cà phê đen',5,0,0,1],['Кокосовая вода','Nước dừa',60,1,0,14],['Фруктовый смузи','Sinh tố',220,3,5,40],['Молочный чай с тапиокой','Trà sữa',350,3,8,65],['Сок сахарного тростника','Nước mía',180,0,0,45],['Багет с мясом','Bánh mì thịt',450,18,16,55],['Суп фо с говядиной','Phở bò',450,25,10,60],['Суп фо с курицей','Phở gà',400,24,8,58],['Свинина на гриле с лапшой','Bún chả',550,25,20,65],['Острый суп с говядиной','Bún bò Huế',500,28,14,60],['Рис со свининой на гриле','Cơm tấm',650,28,22,80],['Рис с курицей','Cơm gà',600,30,18,75],['Столовая: рис и 2–3 добавки','Cơm bình dân',650,25,22,85],['Свежие роллы с креветкой, 2 шт','Gỏi cuốn',180,10,3,28],['Жареные спринг-роллы, 3 шт','Chả giò',300,9,18,26],['Клейкий рис с добавками','Xôi',400,8,8,72],['Варёное яйцо, 1 шт','Trứng luộc',78,6,5,0],['Пиво, банка 330 мл','Bia',145,1,0,12],['Кола, банка 330 мл','Coca',140,0,0,35],['Круассан масляный, 1 шт','Bánh sừng bò',270,5,14,30],['Круассан с шоколадом, 1 шт','Bánh sừng bò socola',330,6,18,36],['Пирожное / торт, кусок','Bánh ngọt',350,4,18,42],['Пончик, 1 шт','Bánh donut',280,4,15,32],['Сладкая булочка, 1 шт','Bánh mì ngọt',250,6,6,42],['Паровая булочка с мясом','Bánh bao',250,9,7,38],['Хрустящий блинчик с креветкой и ростками','Bánh xèo',350,12,20,30],['Багет с яйцом','Bánh mì trứng',380,14,14,48],['Лапша со свининой на гриле','Bún thịt nướng',600,28,20,75],['Жареная лапша с курицей','Mì xào',550,20,20,70],['Жареный рис','Cơm chiên',600,18,20,85],['Лапша с рыбной пастой и свининой','Hủ tiếu',450,22,12,60],['Лапша Цао лау со свининой','Cao lầu',560,25,15,75],['Лапша Ми Куанг','Mì Quảng',550,28,20,65],['Рисовая каша с курицей','Cháo gà',300,15,6,45],['Колбаска на гриле, 1 шт','Xúc xích nướng',150,6,10,8],['Утиное яйцо с зародышем (бало)','Hột vịt lộn',190,14,14,1],['Жареная курица, кусок','Gà rán',250,20,18,5],['Варёная кукуруза, початок','Bắp luộc',130,4,2,27],['Печёный батат, 150 г','Khoai lang nướng',130,2,0,30],['Свежевыжатый сок, стакан','Nước ép',150,1,0,36],['Дуриан, 100 г','Sầu riêng',150,2,5,27],['Джекфрут, 100 г','Mít',95,2,0,23],['Йогурт, баночка 100 г','Sữa chua',100,4,3,14],['Персиковый чай со льдом','Trà đào',150,0,0,36],['Кофе с кокосовыми сливками','Cà phê cốt dừa',250,3,10,38],['Латте / капучино','Cà phê sữa',150,8,7,12],['Бургер','Hamburger',520,25,28,42],['Пицца, кусок','Pizza',280,12,11,33],['Картошка фри, средняя','Khoai tây chiên',380,4,18,48],['Куриные наггетсы, 6 шт','Gà viên',280,15,17,16],['Лапша быстрого приготовления, пачка','Mì gói',380,8,14,54],['Кальмар на гриле, 150 г','Mực nướng',180,28,3,4],['Рисовая бумага с добавками','Bánh tráng trộn',300,6,12,42],['Шашлычок свиной, 1 шпажка','Thịt nướng xiên',120,8,8,3],['Дим-самы / пельмени, 4 шт','Há cảo',220,10,9,24],['Мороженое, шарик','Kem',130,2,7,16],['Смузи из авокадо','Sinh tố bơ',300,4,16,36],['Флан (карамельный пудинг)','Bánh flan',150,4,5,22],['Чэ (десерт из бобов и желе)','Chè',300,3,6,58],['Протеиновый батончик','Protein bar',200,20,7,20]];
// замена белка — всегда по количеству белка (тофу вместо курицы — больше граммов), граммы ↔ банки тоже
function swapQ(from,q,to){const a=PR[from],b=PR[to];if(!a||!b||from===to)return q;if(a.u==='г'&&b.u==='г')return Math.min(q*2,Math.max(10,Math.round(q*a.p/b.p/10)*10));if(a.u===b.u)return q;const pr=a.p*(a.u==='шт'?q*a.pg:q)/100;
  return b.u==="шт"?Math.max(1,Math.round(pr/(b.p*b.pg/100)+0.2)):Math.max(10,Math.round(pr/b.p*100/10)*10)}
// «из дома в меню»: чем можно заменить продукт в приёме, чтобы съесть остатки
const UVEG=['broccoli','cabbage','carrot','greens','beans','bokchoy','bellpep','mushroom','tomato','pumpkin','zucchini'],UFRUIT=['apple','banana','orange','mango','papaya','pineapple','dragon','watermelon','jackfruit','roseapple'],UCARB=['rice','ricenoodle','glassnoodle','eggnoodle','potato','sweet','bread','corn','corncan'];
function useClass(id){return SWAPP.includes(id)?'prot':UVEG.includes(id)||id==='veg'?'veg':UFRUIT.includes(id)?'fruit':UCARB.includes(id)?'carb':null}
// белок — по белку, овощи — те же граммы, фрукты и гарниры — по калориям
function convQ(from,q,to){const c=useClass(from),a=PR[from],b=PR[to];if(c==='prot')return swapQ(from,q,to);if(c==='veg'&&a.u==='г'&&b.u==='г')return q;
  const kc=a.k*(a.u==='шт'?q*a.pg:q)/100;return b.u==='шт'?Math.max(1,Math.round(kc/(b.k*b.pg/100))):Math.max(10,Math.round(kc/b.k*100/10)*10)}
const EPOCH=new Date(2026,9,6); // вторник, 6 окт 2026 — меню 1

/* ===== Состояние ===== */
const LS='racion-v3';
// 5.14: поиск еды вне плана по названию (голос/текст): «Мои блюда» + справочник PRESETS
// 5.21 «Мои продукты»: запись [название,'',ккал,Б,Ж,У,база,ед,посл.кол-во,раз,когда]; ед: 'г' (значения на 100 г), 'шт' или 'порц' (на 1 шт/порцию; у старых записей полей нет)
const fd=e=>({n:e[0],k:e[2],p:e[3],f:e[4],c:e[5],u:e[7]||'порц',q:e[8],cnt:e[9]||0,t:e[10]||0}),r1=v=>Math.round(v*10)/10;
const fdQ=e=>{const x=fd(e);return x.q||(x.u==='г'?100:1)};
const fdMac=(e,q)=>{const x=fd(e),m=x.u==='г'?q/100:q;return {k:x.k*m,p:x.p*m,f:x.f*m,c:x.c*m}};
const fdName=(e,q)=>{const x=fd(e);return x.u==='г'?x.n+' '+String(q).replace('.',',')+' г':x.u==='шт'?x.n+', '+String(q).replace('.',',')+' шт':q!==1?x.n+' ×'+String(q).replace('.',','):x.n};
const fdUnit=u=>u==='г'?'на 100 г':u==='шт'?'на 1 шт':'на порцию';
const xAll=()=>{const my=S.myfoods||[],have=new Set(my.map(x=>xnorm(x[0])));return my.concat(PRESETS.filter(x=>!have.has(xnorm(x[0]))))};
const xnorm=t=>String(t||'').toLowerCase().replace(/ё/g,'е');
function xFind(q){const toks=xnorm(q).split(/[^a-zа-я0-9]+/).filter(w=>w.length>=3).map(w=>w.slice(0,Math.max(3,w.length-2)));if(!toks.length)return [];
  const sc=xAll().map((p,i)=>{const h=xnorm(p[0]+' '+p[1]),n=toks.filter(t=>h.includes(t)).length;return {i,n}}).filter(x=>x.n>0).sort((a,b)=>b.n-a.n||a.i-b.i);
  const best=sc.length?sc[0].n:0;return sc.filter(x=>x.n===best).slice(0,5).map(x=>x.i)}
function xSugHtml(){if(X.fromList||String(X.n||'').trim().length<3)return '';const ids=xFind(X.n),all=xAll();
  return ids.length?`<div class="picks">${ids.map(i=>`<button class="pick" data-a="xsug" data-i="${i}">${esc(all[i][0])} <small>${all[i][2]} ккал</small></button>`).join('')}</div>`:''}
function xSugUpd(){const el=document.getElementById('xsug');if(el)el.innerHTML=xSugHtml()}
function xParse(n,k,p,f,c){let name=String(n||'').trim(),m;
  if(m=name.match(/[,;(]?\s*(\d+(?:[.,]\d+)?)\s*(?:г|гр|g|грамм\w*)(?![а-яa-z])\.?\)?/i)){const g=parseNum(m[1]);if(g>0){const t=name.replace(m[0],'').replace(/[\s,;()\-–—]+$/,'').trim(),z=100/g;return {n:t||name,k:k*z,p:p*z,f:f*z,c:c*z,u:'г',q:g}}}
  if(m=name.match(/[,;(]?\s*(\d+)\s*(?:шт|штук\w*)(?![а-я])\.?\)?/i)){const g=+m[1];if(g>0){const t=name.replace(m[0],'').replace(/[\s,;()\-–—]+$/,'').trim();return {n:t||name,k:k/g,p:p/g,f:f/g,c:c/g,u:'шт',q:g}}}
  return {n:name,k,p,f,c,u:'порц',q:1}}
// запоминает продукт «на 100 г» (если в названии есть «200 г») либо «на штуку / порцию»; уже известный — обновляет вес и счётчик
function xRemember(n,k,p,f,c){const e=xParse(n,k,p,f,c);if(!e.n||!(e.k>0))return;S.myfoods=S.myfoods||[];const key=xnorm(e.n),i=S.myfoods.findIndex(x=>xnorm(x[0])===key),row=[e.n.slice(0,80),'',r1(e.k),r1(e.p),r1(e.f),r1(e.c),e.u==='г'?100:1,e.u,e.q,1,Date.now()];
  if(i>=0){const x=S.myfoods[i];S.myfoods.splice(i,1);if(fd(x).u===e.u){x[8]=e.q;x[9]=(x[9]||0)+1;x[10]=Date.now();S.myfoods.unshift(x)}else S.myfoods.unshift(row);return}
  if(PRESETS.some(x=>xnorm(x[0])===key))return;S.myfoods.unshift(row);if(S.myfoods.length>200)S.myfoods.length=200}
// выбрал продукт из списка и внёс — запоминаем вес и поднимаем наверх
function xUse(i,q){const all=xAll(),e=all[i];if(!e)return;S.myfoods=S.myfoods||[];const k=S.myfoods.indexOf(e);let x=e;if(k>=0)S.myfoods.splice(k,1);else x=[e[0],'',e[2],e[3],e[4],e[5],1,'порц',1,0,0];x[8]=q;x[9]=(x[9]||0)+1;x[10]=Date.now();S.myfoods.unshift(x);if(S.myfoods.length>200)S.myfoods.length=200}
function def(){return {taste:{log:[],fav:{},off:0},pal:'forest',theme:'auto',rm:{},hc:{},rec:{},meth:{},dswap:{},wmenu:{},reviewed:{},v:3,done:{},skip:{},edits:{},w:[],left:{},bulk:{},chk:{},swaps:{},extra:{},excl:{},wswaps:{},treatBuy:{},grams:true,gv:2,cooked:false,stock:{},sv:0,pantry:{},price:{},homeAt:0,homeFor:'',huse:{},adaptOff:{},boiled:{q:0,at:0},riceBank:{q:0,at:0},prepDone:{},dismiss:{},shx:{},custom:{},eaten:[],place:{},myfoods:[],showMac:true,go:{},pkSkip:{},med:{},bags:{}}}
let S;try{S=Object.assign(def(),JSON.parse(localStorage.getItem(LS)||'null')||{})}catch(e){S=def()}
// 4.8: отметки запасов больше не сбрасываются каждую неделю — переносим «Купить» из S.bulk
function migrate(){if(!S.pk8){S.pkSkip=S.pkSkip||{};delete S.pkSkip.chicken;S.pk8=1}if(S.gv!==2){S.grams=true;S.gv=2}if(S.sv!==1){S.stock=S.stock||{};Object.values(S.bulk||{}).forEach(B=>Object.keys(B||{}).forEach(id=>{S.stock[id]=1}));S.sv=1}applyCustom()}
migrate();
// 5.8: свои продукты (S.custom) — те же поля, что у встроенных в PR, чтобы работали список, «Дома» и заготовки
function applyCustom(){try{Object.entries(S.custom||{}).forEach(([id,o])=>{if(!o||!o.n)return;const sh=o.u==='шт';
  PR[id]={vi:o.n,sec:o.sec||'veg',n:o.n,s:String(o.n).toLowerCase(),u:sh?'шт':'г',pg:sh?(o.pg||100):undefined,k:o.k||0,p:o.p||0,f:o.f||0,c:o.c||0,cat:'Свои',shop:sh?1:100,keep:o.keep?1:undefined,custom:1};
  if(o.price)PRICES[id]=[o.price,sh?1:1000]})}catch(_){}}
function customHit(ch){for(const [id,o] of Object.entries(S.custom||{})){const n=String(o.n||'').toLowerCase().replace(/ё/g,'е').trim();if(n.length>1&&ch.includes(n))return [id]}return null}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){toast('Не удалось сохранить')}try{nAfterSave()}catch(_){}}

/* ===== Даты ===== */
const pad=n=>String(n).padStart(2,'0');
// до 2:00 ещё идёт вчерашний день (поздний перекус в 00:30; с 11 окт 2026 позднего перекуса нет — новый день сразу после полуночи), но как только поздний перекус отмечен — уже новый день
function appNow(){const d=new Date();if(d.getHours()<2){const y=new Date(d);y.setDate(y.getDate()-1);if(dkey(y)>='2026-10-11')return d;let m=false;try{const k=dkey(y)+'|late';m=!!((S.done||{})[k]||(S.skip||{})[k])}catch(_){}if(!m)return y}return d}
function dkey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function pkey(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)}
function wd(d){return (d.getDay()+6)%7}
function addDays(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
function fmtDate(d){return d.getDate()+' '+MONTHS[d.getMonth()]}
function tmin(t){const [h,m]=t.split(':').map(Number);return (h<4?h+24:h)*60+m}
function nowMin(){const d=new Date();return (d.getHours()<2?d.getHours()+24:d.getHours())*60+d.getMinutes()}
function cycleStart(d){return addDays(d,-((wd(d)-1+7)%7))} // ближайший вторник назад
function menuName(cs){const i=menuIdxOf(cs);return i<0?'базовое меню':'меню '+(i+1)+' из 4'}
function cycleIdx(cs){const n=Math.round((cs-EPOCH)/864e5/7);return ((n%4)+4)%4}
function rawDay(date){const cs=cycleStart(date),ck=dkey(cs),di=Math.round((date-cs)/864e5),wm=(S.wmenu||{})[ck];
  return (wm!=null?(cs<EPOCH?OLD_WEEKS:WEEKS)[wm]:cs<EPOCH?LEGACY:WEEKS[cycleIdx(cs)])[di]}
function menuIdxOf(cs){const wm=(S.wmenu||{})[dkey(cs)];return wm!=null?wm:cs<EPOCH?-1:cycleIdx(cs)}
const ovItems=a=>a.filter(Array.isArray),ovDish=a=>typeof a[a.length-1]==='string'?a[a.length-1]:null;
function dayPlan(date){
  const cs=cycleStart(date),raw=rawDay(date),type=raw[0];
  const ov=OVERRIDES[dkey(date)]||{},dk=dkey(date),ww=(S.wswaps||{})[dkey(cs)]||{};
  return {type,meals:raw[1].map(([slot,items,dsh])=>{const k=dk+'|'+slot,sw=(S.swaps||{})[k],ds=(S.dswap||{})[k];
    let src=ov[slot]?ovItems(ov[slot]):items,dish=ov[slot]?ovDish(ov[slot]):dsh;if(ds){const r2=rawDay(pkey(ds)),m2=r2&&r2[1].find(x=>x[0]===slot),o2=(OVERRIDES[ds]||{})[slot];if(m2){src=o2?ovItems(o2):m2[1];dish=o2?ovDish(o2):m2[2]}}
    let its=src.filter(([p,q])=>q>0).map(([p,q])=>({p,q}));
    let wsw=null;
    its=its.map(i=>{const to=ww[i.p];if(to){wsw={from:i.p,to};return {p:to,q:convQ(i.p,i.q,to)}}return i});
    if(sw&&its.some(i=>i.p===sw.from))its=its.map(i=>i.p===sw.from?{p:sw.to,q:swapQ(i.p,i.q,sw.to)}:i);
    const hu=(S.huse||{})[k];let huc=false;if(hu)its=its.map(i=>{const to=hu[i.p];if(!to||!PR[to])return i;if(['prot','carb'].includes(useClass(i.p)))huc=true;return {p:to,q:convQ(i.p,i.q,to)}});
    const rc=(S.rec||{})[k];if(rc&&RECBY[rc])its=RECBY[rc][3].map(([p,q])=>({p,q}));
    const ed=(S.edits||{})[k];if(ed)its=ed.map(([p,q])=>({p,q}));
    if(dk>='2026-10-22'&&its.some(i=>i.p==='sweet'||i.p==='potato')){const o=[];its.forEach(i=>{let p=i.p,q=i.q;if(p==='sweet'||p==='potato'){q=Math.max(5,Math.round(q*(p==='sweet'?20:17)/77/5)*5);p='rice'}const e=o.find(x=>x.p===p);if(e&&p==='rice')e.q+=q;else o.push({p,q})});its=o} // батата и картофеля в рационе нет → рис с теми же углеводами
    if(dk>=dkey(appNow())){const dz=tasteDisSet();if(dz&&its.some(i=>dz.includes(i.p))){const has=new Set(its.map(i=>i.p));its=its.map(i=>{if(!dz.includes(i.p))return i;const to=(useClass(i.p)==='fruit'?['mango','dragon']:['zucchini','broccoli','bellpep','tomato']).find(c=>!dz.includes(c)&&!has.has(c)&&PR[c]);if(!to)return i;has.add(to);return {p:to,q:i.q}})}} // овощ, помеченный 😖, → другой овощ
    const swp=sw&&its.some(i=>i.p===sw.to)?sw:null;if(swp||wsw||huc||!RECBY[dish])dish=null; // при замене белка шаги блюда уже не подходят
    return {slot,time:mealTime(slot,type,dk),items:its,swap:swp,wswap:wsw,edited:!!ed,rec:rc&&RECBY[rc]?rc:null,dish,huse:!!hu,meth:(S.meth||{})[k]||null,dswap:ds||null}})};
}
function mealAt(date,m){const t=tmin(m.time);return new Date(date.getFullYear(),date.getMonth(),date.getDate(),Math.floor(t/60),t%60)}

/* ===== КБЖУ и меры ===== */
function grams(i){const p=PR[i.p];return p.u==='шт'?i.q*p.pg:i.q}
function macros(items){const t={k:0,p:0,f:0,c:0};items.forEach(i=>{const p=PR[i.p],r=grams(i)/100;t.k+=p.k*r;t.p+=p.p*r;t.f+=p.f*r;t.c+=p.c*r});return t}
const r0=Math.round;
const FR=[[0,''],[0.25,'¼'],[1/3,'⅓'],[0.5,'½'],[2/3,'⅔'],[0.75,'¾'],[1,'']];
function niceNum(x){let w=Math.floor(x+1e-9),r=x-w,best=FR[0],bd=9;FR.forEach(f=>{const d=Math.abs(r-f[0]);if(d<bd){bd=d;best=f}});
  if(bd>0.06)return {s:String(Math.round(x*10)/10).replace('.',','),int:false,n:x};
  if(best[0]===1){w++;best=FR[0]}
  if(!best[1])return {s:String(w),int:true,n:w};
  return {s:(w?w:'')+best[1],int:false,n:x}}
function plural(n,f){const a=n%10,b=n%100;if(a===1&&b!==11)return f[0];if(a>=2&&a<=4&&(b<10||b>=20))return f[1];return f[2]}
function fmtMeasure(units,key){const f=MEASURES[key],nn=niceNum(units);return nn.s+' '+(nn.int?plural(nn.n,f):f[3])}
function fq(q,u){const v=Math.round(q*10)/10;return (u==='г'&&v>=1000?String(Math.round(v/100)/10)+' кг':v+' '+u).replace('.',',')}
function qtyText(i){const p=PR[i.p];if(S.grams||!p.m){if(i.p==='rice')return i.q+' г сухого';return fq(i.q,p.u)}return fmtMeasure(i.q/p.mg,p.m)}
function cap(t){return t.charAt(0).toUpperCase()+t.slice(1)}
// примерный вес в готовом виде: рис, лапша и овсянка набирают воду, мясо и рыба при жарке теряют
const COOKED={rice:2.8,ricenoodle:2.5,oats:2.5,chicken:.75,thigh:.7,pork:.75,fish:.8,shrimp:.8,squid:.7,tofu:.9};
function cookedTxt(i){const f=S.cooked&&S.grams&&COOKED[i.p];return f?` <small class="ckd">(≈ ${Math.round(i.q*f/5)*5} г)</small>`:''}
function itemMac(i){if(S.showMac===false)return '';const m=macros([i]);if(m.k<15)return '';return `<small class="im">${r0(m.k)} ккал · Б ${r0(m.p)} · Ж ${r0(m.f)} · У ${r0(m.c)}</small>`}
function phoBox(m){if(!m.items.some(i=>i.p==='phobo'))return '';
  return `<details class="phrase"><summary><span>Показать продавцу</span></summary><div class="phb"><small>Покажите экран продавцу</small><div class="vi1">Cho tôi một tô phở bò, thịt gấp đôi ạ.</div><div class="vi2">Thịt nạc, ít mỡ. Cảm ơn!</div><div class="ru">Одна миска фо-бо, двойная порция мяса. Мясо нежирное, без лишнего жира. Спасибо!</div></div></details>`}
function itemsList(items,nomac){return `<ul class="il">${items.map(i=>`<li><span class="grow">${esc(cap(PR[i.p].s))}${nomac?'':itemMac(i)}</span><b>${esc(qtyText(i))}${cookedTxt(i)}</b></li>`).join('')}</ul>`}
// 5.28: на жёлтой карточке КБЖУ продуктов — под спойлером «КБЖУ»
function kbjuBox(items){const row=(n,m)=>`<li><span class="grow">${n}</span><b>${r0(m.k)} ккал · Б ${r0(m.p)} · Ж ${r0(m.f)} · У ${r0(m.c)}</b></li>`,
  its=items.filter(i=>macros([i]).k>=1);if(!its.length)return '';
  return `<details class="howd kbd"><summary>КБЖУ</summary><ul class="il kbl">${its.map(i=>row(esc(cap(PR[i.p].s)),macros([i]))).join('')}${row('<b>Всего</b>',macros(items))}</ul></details>`}
function itemsText(items){return items.map(i=>PR[i.p].s+' '+qtyText(i)).join(', ')}
function chips(m){return `<div class="chips"><span>${r0(m.k)} ккал</span><span class="p">Б ${r0(m.p)}</span><span class="f">Ж ${r0(m.f)}</span><span class="c">У ${r0(m.c)}</span></div>`}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== Подсказки по готовке ===== */
function howTo(m){const a=howTo0(m),o=m.items.find(i=>i.p==='oil');if(o&&o.q>0&&!a.some(t=>/масл/i.test(t.replace(/без масла/gi,''))))a.push('Оливковое масло '+o.q+' г (≈ '+Math.max(1,Math.round(o.q/5))+' ч. л.) — '+(['bf','snack','pre'].includes(m.slot)?'выпить ложкой':'полить готовое блюдо или салат'));return a}
function howTo0(m){
  {const r=m.rec||m.dish;if(r)return RECBY[r][4].concat(m.items.some(i=>i.p==='creatine')&&m.slot!=='pre'?['Креатин 5 г размешать в стакане воды и выпить за завтраком']:[])}
  const has=id=>m.items.some(i=>i.p===id),main=m.items.find(i=>PR[i.p].how);
  const mt=main&&m.meth&&(METHODS[main.p]||[]).find(x=>x[0]===m.meth&&x[2]);
  if(m.slot==='pre')return m.items.some(i=>i.p==='creatine')?['Протеин и 5 г креатина в шейкере на воде','Креатин без вкуса — размешать до растворения']:['Протеин в шейкере на воде'];
  if(m.slot==='bf')return ['Яйца варёные из запаса','Овсянку залить кипятком на 5 мин'].concat(m.items.some(i=>i.p==='creatine')?['Креатин 5 г размешать в стакане воды и выпить за завтраком']:[]);
  if(m.slot==='snack')return ['Протеин на воде, фрукт и орехи — готовить ничего не нужно'];
  if(m.slot==='late')return has('egg')?['Яйца варёные из запаса']:main?[mt?mt[2]:PR[main.p].how]:[];
  const a=[];if(main)a.push(mt?mt[2]:PR[main.p].how);
  if(has('rice')){const r=m.items.find(x=>x.p==='rice').q;a.push(S.grams?'Рис из контейнера (варится раз в 3 дня): '+r+' г сухого ≈ '+Math.round(r*2.8/10)*10+' г готового, подогреть 1–2 мин':'Рис из контейнера, подогреть 1–2 мин')}
  if(has('veg'))a.push(m.slot==='dinner'?'Овощи на ту же сковороду на 4–5 мин'+(has('oil')?', масло в конце':''):'Овощи: на пару в рисоварке или 4–5 мин на сковороде');
  return a;
}
function stepsList(m){const a=howTo(m);return a.length?`<ul class="steps">${a.map(t=>`<li>${esc(t.replace(/\.$/,''))}${tmChips(t)}</li>`).join('')}</ul>`:''}
const nameOf=p=>p.n.replace(/\s*\(.*\)$/,'');
/* ===== Заготовки: большая — в понедельник вечером после GO!, дальше 1–3 дела каждый вечер ===== */
const cookedRice=a=>Math.round(a*2.8/10)*10; // сухой рис → готовый, г
const RICE_MIN=300,EGG_BOX=20; // рис — партия от 2 мерок; вареных яиц в холодильнике помещается 20
const RAWE=['omtom','friedrice','shrimprice','tofutom','omelet']; // в этих блюдах яйца сырые
function boiledIn(m){const r=m.rec||m.dish;if(r&&RAWE.includes(r))return 0;return m.items.reduce((a,x)=>a+(x.p==='egg'?x.q:0),0)}
function useBetween(ts,until,fn){let t=0,d=addDays(pkey(dkey(new Date(ts))),-1);for(let i=0;i<60&&d<until;i++,d=addDays(d,1))dayPlan(d).meals.forEach(m=>{const at=mealAt(d,m);if(at>ts&&at<until)t+=fn(m)});return t}
function prepCycle(){const t=appNow();return wd(t)===0?addDays(cycleStart(t),7):cycleStart(t)} // в понедельник — заготовки на новую неделю
// 5.8: что останется сверх меню недели cs = дома к вторнику + куплено (фактически) − нужно. Считаем по мясу, рыбе, тофу и зелени
const FRESHG=['greens','bokchoy','beans'];
const BAGID=id=>{const p=PR[id];return !!(p&&p.how&&!p.keep&&id!=='egg'&&id!=='tofu')}; // тофу — пачками по 300 г, не фасуем
// 5.9: фрукты показываем штуками: [граммов в штуке, [1, 2–4, 5+]] — упаковка джекфрута ≈ 420 г, драконий фрукт ≈ 450 г
const FRPIECE={jackfruit:[420,['упаковка','упаковки','упаковок']],dragon:[450,['шт','шт','шт']],roseapple:[65,['шт','шт','шт']],pineapple:[800,['шт','шт','шт']]};
function pieceText(id,q){const P=FRPIECE[id];if(!P)return fq(Math.round(q*10)/10,PR[id].u);const n=Math.round(q/P[0]*2)/2,w=Number.isInteger(n)?(n%10===1&&n%100!==11?P[1][0]:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?P[1][1]:P[1][2]):P[1][1];return '≈ '+String(n).replace('.',',')+' '+w+' ('+fq(Math.round(q/10)*10,'г')+')'}
// где лежит и что делать с лишним: [место, совет, чем заморозить лишнее ('' — не морозить)]
const STORE={potato:['shelf','на полке, сухо и темно, не мыть',''],sweet:['shelf','на полке, не в холодильнике',''],onion:['shelf','на полке, сухо',''],bread:['freezer','багет: завтра — на воздухе, остальное в морозилку, потом 1 мин на сухой сковороде','целиком'],
 banana:['shelf','на воздухе; что пожелтеет сверх меню — очистить и заморозить','кусками, очищенные'],mango:['shelf','дозревает на полке, спелый — в холодильник','кубиками'],
 pumpkin:['fridge','нарезанная — в холодильник','кубиками'],jackfruit:['fridge','упаковки не вскрывать заранее: свежий 3–4 дня','целыми упаковками'],roseapple:['fridge','в холодильнике, 5–7 дней',''],dragon:['fridge','целым в холодильнике 5–7 дней, нарезать перед едой',''],orange:['fridge','в холодильнике',''],pineapple:['fridge','в холодильнике','кубиками'],
 cucumber:['fridge','в овощном ящике',''],tomato:['fridge','в холодильнике, 5–7 дней',''],cabbage:['fridge','в плёнке, держится 2 недели','нарезать, в пакет'],carrot:['fridge','в овощном ящике, 2 недели','бланшировать 2 мин или тёртой, порциями'],broccoli:['fridge','в бумажном полотенце, 4–5 дней','бланшировать 2 мин, порциями'],zucchini:['fridge','в овощном ящике, неделя','кружками, без бланширования'],
 greens:['fridge','в бумажном полотенце и пакете, 3–4 дня','бланшировать 1 мин, порциями по 150 г'],bokchoy:['fridge','в бумажном полотенце, 3–4 дня','бланшировать 1 мин'],beans:['fridge','в пакете, 4–5 дней','бланшировать 2 мин'],mushroom:['fridge','в бумажном пакете, не в плёнке, 3–4 дня','обжарить на сухой сковороде 5 мин и остудить'],bellpep:['fridge','в овощном ящике','полосками, без бланширования'],
 kimchi:['fridge','в банке, плотно закрыть',''],yogurt:['fridge','в холодильнике',''],egg:['fridge','в холодильнике',''],tofu:['fridge','пачки по 300 г не вскрывать заранее; вскрытую — в воде, съесть за 1–2 дня',''],
 chicken:['freezer','порции в морозилку, Вт–Ср — в холодильник',''],thigh:['freezer','снять кожу, порции в морозилку',''],fish:['freezer','порции в морозилку, Вт–Ср — в холодильник',''],shrimp:['freezer','порции в морозилку',''],squid:['freezer','порции в морозилку',''],pork:['freezer','порции в морозилку',''],beef:['freezer','порции в морозилку',''],mince:['freezer','порции в морозилку',''],
 tunao:['shelf','на полку',''],tunaw:['shelf','на полку',''],sardine:['shelf','на полку','']};
// что есть к началу недели cs: дома к вторнику + куплено (фактически), сколько нужно по меню и что лишнее
function invFor(cs){const ck=dkey(cs),out=[];if(!(S.left||{})[ck]&&!(S.shx||{})[ck])return out;const need=needFor(cs),ua={},C=(S.chk||{})[ck]||{};
  Object.keys(PR).forEach(id=>{const p=PR[id];if(p.bulk||p.nobuy||p.daily)return;
    const l=homeEntry(id,ck);let home=0;if(l&&l.q>0){const u=(ua[l.at]=ua[l.at]||useAfter(l.at,cs))[id]||0;home=Math.max(0,l.q-u)}
    const n=need[id]||0,lack=n-home,buy=lack>0?Math.ceil(Math.round(lack*10)/10/p.shop)*p.shop:0,s=shxOf(ck,id),got=!C[id]||(s&&s.none)?0:s&&s.q!=null?s.q:buy;
    // съеденное сверх плана из продуктов (S.eaten): из «дома» оно уже вычтено в useAfter, остальное — из купленного
    const es=from=>(S.eaten||[]).filter(e=>e.p===id&&e.t>from&&e.t<cs.getTime()).reduce((a,e)=>a+e.q,0),notIn=Math.max(0,es(cs.getTime()-12*36e5)-(l?es(l.at):0)),
      rawHome=l&&l.q>0?l.q-((ua[l.at]||{})[id]||0):0,have=Math.max(0,rawHome+Math.max(0,got-notIn)),sp=have-n,sh=p.u==='шт';
    if(have>0||n>0)out.push({id,have,need:n,sur:sp>=(sh?1:30)?(sh?Math.round(sp):Math.round(sp/10)*10):0})});
  return out}
const PACKV=['pumpkin','broccoli','cabbage','carrot','zucchini','bellpep','beans','mushroom']; // овощи, которые делим на порции; фрукты не фасуем — считаем штуками (PIECE) // фрукты и овощи, которые тоже делим на порции и морозим
function surplusFor(cs){const o={};invFor(cs).forEach(x=>{if(x.sur&&placeOf(x.id)!=='near'&&(BAGID(x.id)||FRESHG.includes(x.id)||PACKV.includes(x.id)))o[x.id]=x.sur});return o}
// пакеты одного размера: не больше 3 размеров; размер пакета = среднее порций в группе (±10%), чтобы мяса хватило на все пакеты
function clusterBags(qs){const a=qs.map(q=>Math.max(10,Math.round(q/10)*10)).sort((x,y)=>x-y),n=a.length;if(!n)return [];
  const cost=(i,j)=>{const s=a.slice(i,j),m=s.reduce((x,y)=>x+y,0)/s.length;return s.reduce((x,y)=>x+(y-m)*(y-m),0)};let best=null;
  const tryCuts=cuts=>{const e=[0].concat(cuts,[n]);let c=400*(e.length-2);for(let k=0;k<e.length-1;k++)c+=cost(e[k],e[k+1]);if(!best||c<best.c)best={c,e}};
  tryCuts([]);for(let i=1;i<n;i++)tryCuts([i]); // не больше двух размеров пакета — проще фасовать
  const out=[];for(let k=best.e.length-2;k>=0;k--){const s=a.slice(best.e[k],best.e[k+1]),m=s.reduce((x,y)=>x+y,0)/s.length;out.push({size:Math.round(m/10)*10,n:s.length})}
  return out}
function chunkRest(rem,tg){const n=Math.max(1,Math.round(rem/tg));return {n,size:Math.round(rem/n/10)*10}}
// сводка по продуктам: холодильник (ближайшие дни), морозилка (позже и на следующие недели), запас (остаток сверх меню)
function packModel(days,bags,sur,nx,inv){const P={},get=id=>P[id]=P[id]||{id,fr:[],fz:[],rest:[],tot:0};
  const lim=id=>BAGID(id)?2:id==='jackfruit'?2:4;
  days.forEach(x=>x.pl.meals.forEach(m=>{m.items.forEach(it=>{const id=it.p,p=PR[id];if(!p||p.u!=='г'||p.keep||!(BAGID(id)||PACKV.includes(id))||placeOf(id)==='near')return;
    if(id==='chicken'&&(S.pkSkip||{}).chicken)return; // курицу Андрей фасует сам
    const g=get(id);g[x.i<lim(id)?'fr':'fz'].push(it.q);g.tot+=it.q})}));
  // 5.31: фасуем только то, что нужно на неделю; «лишнее» остаётся в «Раскладке покупок» с советом (в морозилку)
  const ord=Object.keys(PR);
  return Object.values(P).filter(g=>g.fr.length||g.fz.length||g.rest.length).sort((a,b)=>(BAGID(b.id)-BAGID(a.id))||ord.indexOf(a.id)-ord.indexOf(b.id)).map(g=>({id:g.id,tot:g.tot,short:(()=>{const x=(inv||[]).find(i=>i.id===g.id);return x&&x.need-x.have>=50?Math.round((x.need-x.have)/10)*10:0})(),how:PACKV.includes(g.id)?((STORE[g.id]||[])[2]||''):'',fr:clusterBags(g.fr),fz:clusterBags(g.fz),rest:g.rest}))}
// лишнее мясо и рыба → пакеты под приёмы следующей недели (по порядку), остаток — отдельно
function bagsNext(cs,sur){const cs2=addDays(cs,7),meals=[],rows=[],rest=[];
  for(let i=0;i<14;i++){const d=addDays(cs2,i);dayPlan(d).meals.forEach(m=>{if(m.slot==='pre'||m.slot==='snack')return;m.items.forEach(it=>meals.push({i,d,slot:m.slot,id:it.p,q:it.q}))})}
  Object.keys(sur).filter(BAGID).forEach(id=>{let rem=sur[id];
    meals.filter(x=>x.id===id).forEach(x=>{if(rem>=x.q*0.85){const q=Math.min(x.q,rem);rows.push({i:x.i,d:x.d,slot:x.slot,id,q,fz:true});rem-=q}});
    if(rem>=30){const tg=id==='tofu'?150:230,n=Math.max(1,Math.round(rem/tg));rest.push({id,n,q:Math.round(rem/n/10)*10,all:Math.round(rem/10)*10})}});
  rows.sort((a,b)=>a.i-b.i);return {rows,rest,cs2,cs3:addDays(cs2,13)}}
function prepModel(cs){const D0=prepDone(dkey(cs)),days=[0,1,2,3,4,5,6].map(i=>{const d=addDays(cs,i);return {i,d,pl:dayPlan(d)}}),mon=addDays(cs,-1),monEve=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate(),20);
  // мясо и рыба по пакетам: Вт и Ср — холодильник, дальше — морозилка
  const bags=[];days.forEach(x=>x.pl.meals.forEach(m=>{if(m.slot==='pre'||m.slot==='snack')return;m.items.forEach(it=>{const p=PR[it.p];if(p.how&&!p.keep&&it.p!=='tofu'&&it.p!=='egg')bags.push({i:x.i,d:x.d,slot:m.slot,id:it.p,q:it.q,fz:x.i>=2})})}));
  // рис: запас в морозилке (S.riceBank) минус съеденное, иначе варим партию
  const rice=days.map(x=>({i:x.i,d:x.d,a:x.pl.meals.reduce((t,m)=>t+m.items.reduce((s,it)=>s+(it.p==='rice'?it.q:0),0),0)})).filter(x=>x.a);
  const R=rice.reduce((t,x)=>t+x.a,0),RB=D0._rice?JSON.parse(D0._rice):(S.riceBank||{q:0,at:0}),bank=RB.q?Math.max(0,RB.q-useBetween(RB.at,monEve,m=>m.items.reduce((s,it)=>s+(it.p==='rice'?it.q:0),0))):0;
  const cook=R>bank?Math.max(RICE_MIN,Math.ceil((R-bank)/50)*50):0;rice.forEach(x=>x.fz=cook?x.i>=3:x.i>=1);
  // яйца: вареные в холодильнике (до 20), варим, когда кончаются
  const ce=days.map(x=>x.pl.meals.reduce((t,m)=>t+boiledIn(m),0)),BO=D0._bo?JSON.parse(D0._bo):(S.boiled||{q:0,at:0}); // считаем от того, что было до заготовок недели
  let st=BO.q?Math.max(0,BO.q-useBetween(BO.at,monEve,boiledIn)):0;const b0=st,boils=[];const rest=i=>ce.slice(i).reduce((a,b)=>a+b,0);
  {const k=Math.min(EGG_BOX-st,rest(0)-st);if(k>0){boils.push({e:-1,k});st+=k}}
  for(let i=0;i<7;i++){st-=ce[i];if(i<6&&st<ce[i+1]){const k=Math.min(EGG_BOX-Math.max(st,0),rest(i+1)-Math.max(st,0));if(k>0){boils.push({e:i,k});st=Math.max(st,0)+k}}}
  const has=id=>days.some(x=>x.pl.meals.some(m=>m.items.some(it=>it.p===id)));
  const cans={};days.forEach(x=>x.pl.meals.forEach(m=>m.items.forEach(it=>{if(PR[it.p].keep)cans[it.p]=(cans[it.p]||0)+it.q})));
  const vegs=days.some(x=>x.pl.meals.some(m=>m.items.some(it=>['veg','broccoli','cabbage','carrot','greens','beans','bokchoy','bellpep','tomato','cucumber','mushroom'].includes(it.p)&&placeOf(it.p)!=='near')));
  const big=[];const bt=(id,t,d,extra)=>big.push({id:'big:'+id,t,d,extra});
  const sur=surplusFor(cs),nx=bagsNext(cs,sur);
  const plan=prepPlan(cs); // фасовка с учётом готовых пакетов (prep.js)
  {const FR=[];days.forEach(x=>x.pl.meals.forEach(m=>m.items.forEach(it=>{if(FRESHG.includes(it.p)&&!PR[it.p].daily&&placeOf(it.p)!=='near')FR.push({i:x.i,d:x.d,slot:m.slot,id:it.p,q:it.q,fz:x.i>=4})})));
   const rest=Object.keys(sur).filter(id=>FRESHG.includes(id)&&!PR[id].daily&&placeOf(id)!=='near').map(id=>({id,q:sur[id]}));
   if(FR.length||rest.length)bt('greens','Зелень — вымыть, обсушить и разложить по порциям','Каждую порцию завернуть в бумажное полотенце и в пакет: так лежит 3–4 дня. Что не успеешь съесть к пятнице — бланшировать 1 мин, отжать и в морозилку.',{rows:FR,rest})}
  if(R)bt('rice',cook?`Рис — сварить ${cook} г сухого (≈ ${niceNum(cook/150).s} мерки)`:'Рис — варить не нужно',cook?`Готового ≈ ${cookedRice(cook)} г. Разложить по пакетам, подписать:`:`В морозилке ≈ ${cookedRice(bank)} г готового — хватит на неделю.${rice[0]&&rice[0].i===0?` Порцию на Вт (${cookedRice(rice[0].a)} г) — сейчас в холодильник.`:''}`,{rice,cook,bank,R});
  {const b=boils.find(x=>x.e===-1);if(b)bt('eggs',`Яйца — сварить ${b.k} шт`,`Вареных останется ${b0} — вместе будет ${b0+b.k} из ${EGG_BOX} мест. Вкрутую 9–10 мин, остудить в холодной воде, хранить в скорлупе.`)}
  {const tu=[];days.forEach(x=>x.pl.meals.forEach(m=>m.items.forEach(it=>{if(it.p==='tofu')tu.push({d:x.d,slot:m.slot,q:it.q})})));
   if(tu.length){const packs=[];let cur=null;tu.forEach(u=>{if(!cur){cur={uses:[],sum:0};packs.push(cur)}cur.uses.push(u);cur.sum+=u.q;if(cur.sum>=290)cur=null});
     bt('tofu','Тофу — пачки по 300 г, вскрывать по одной','Нераспечатанные пачки лежат в холодильнике. Вскрыл пачку — вторую половину в контейнер с водой (воду сменить) и съесть на следующий день.',packs)}}
  if(vegs)bt('veg','Остальные овощи — помыть, обсушить','Огурцы, помидоры, капусту, кабачки — помыть и обсушить. Огурцы и помидоры можно есть сырыми без ограничений.');
  (PREP_EXTRA[dkey(cs)]||[]).forEach(x=>bt(x[0],x[1],x[2]));
  if(Object.keys(cans).length)bt('can','Консервы и сухое — на полку',Object.entries(cans).map(([id,q])=>cap(PR[id].s)+' '+fq(q,PR[id].u)).join(', '));
  // каждый вечер: e = 0 (Вт) … 5 (Вс) — готовим следующий день
  const eve=[0,1,2,3,4,5].map(e=>{const t=days[e+1],T=[];const th=plan.rows.filter(b=>b.i===e+1&&b.fz).map(b=>({id:b.id,q:b.b||b.q,slot:b.slot})),rp=rice.find(x=>x.i===e+1&&x.fz);
    if(th.length||rp)T.push({id:`ev${e}:thaw`,t:`Из морозилки в холодильник — пакеты «${DAYS[wd(t.d)]}»`,d:th.map(b=>cap(PR[b.id].s)+' '+fq(b.q,PR[b.id].u)).concat(rp?['рис '+cookedRice(rp.a)+' г']:[]).join(', ')+(th.some(b=>b.id==='thigh')?'. С бёдер утром снять кожу — с ней почти вдвое больше жира':'')});
    const bo=boils.find(x=>x.e===e);if(bo)T.push({id:`ev${e}:eggs`,t:`Сварить яйца — ${bo.k} шт`,d:`Вареные кончаются — на ${DAYS[wd(t.d)]} и дальше`});
    t.pl.meals.forEach(m=>{if(m.slot==='bf')m.items.forEach(it=>{if(['sweet','potato','pumpkin'].includes(it.p))T.push({id:`ev${e}:bf`,t:`${cap(PR[it.p].s)} ${qtyText(it)} — на пару 20–25 мин`,d:'К завтраку'})})});
    if(e===5)T.push({id:'ev5:home',t:'Надиктовать «Что дома» → список на GO!',d:'Перед закупкой в понедельник'});
    return {e,d:days[e].d,T}});
  return {cs,big,eve,boils,cook,bank,b0,plan}}
// Лекарства по рецепту 13 окт 2026 (воспаление левого уха): после еды на завтраке и ужине, с ужина 13 окт по завтрак 18 окт
const MEDS={from:'2026-10-13|1',to:'2026-10-18|0',list:[['Цефдинир 300 мг','Cefdinir 300 mg (Dentimex)','1 таблетка'],['Парацетамол 500 мг','Paracetamol 500 mg (Efferalgan)','1 таблетка'],['Фексофенадин 120 мг','Fexofenadine 120 mg (Fatelmed)','1 таблетка'],['Метилпреднизолон 16 мг','Methylprednisolone 16 mg (Medrol)','½ таблетки']],drops:['Капли в левое ухо','Ciprofloxacin ear drops 0,3% (Ciprofloxacin BĐ)']};
function medsOn(dk,slot){const i=slot==='bf'?0:slot==='dinner'?1:-1;if(i<0)return false;const k=dk+'|'+i;return k>=MEDS.from&&k<=MEDS.to}
function medsBox(dk,slot){if(!medsOn(dk,slot))return '';const k=dk+'|'+slot,ok=!!(S.med||{})[k],pid='med'+k;
  return `<details class="howd meds ${ok?'medok':''}" data-pid="${pid}" ${PDET[pid]?'open':''}><summary>💊 Лекарства после еды${ok?' · выпито ✓':''}</summary><ul class="il">${MEDS.list.map(x=>`<li><span class="grow">${esc(x[0])}<small class="im">${esc(x[1])}</small></span><b>${esc(x[2])}</b></li>`).join('')}<li><span class="grow">${esc(MEDS.drops[0])}<small class="im">${esc(MEDS.drops[1])}</small></span><b>2 раза в день</b></li></ul><button class="btn sm ${ok?'ghost':''}" data-a="med" data-v="${dk}" data-s="${slot}">${ok?'Отменить отметку':'Выпил'}</button></details>`}
const PDET={}; // какие спойлеры в «Заготовках» открыты — не закрываются при отметке пакета
document.addEventListener('toggle',e=>{const el=e.target;if(el&&el.dataset&&el.dataset.pid)PDET[el.dataset.pid]=el.open},true);
function prepDone(ck){return (S.prepDone||{})[ck]||{}}
function packKeys(ex){const o=[];ex.forEach(g=>[['fr',g.fr],['fz',g.fz],['rest',g.rest]].forEach(([kind,cl])=>cl.forEach(c=>o.push([`pk|${g.id}|${kind}|${c.size}`,c.n]))));return o}
function prepTask(t,ck){const on=!!prepDone(ck)[t.id];let x='';
  if(t.id==='big:bags')x=`<table class="bags">${t.extra.map(b=>`<tr><td><b>${DAYS[wd(b.d)]} · ${SLOTS[b.slot].toLowerCase()}</b> ${esc(PR[b.id].s)}${b.id==='thigh'?' <small class="muted">(снять кожу)</small>':''}</td><td>${fq(b.q,PR[b.id].u)} <span class="tg ${b.fz?'fz':'fr'}">${b.fz?'мороз.':'холод.'}</span></td></tr>`).join('')}</table>`;
  if(t.id==='big:tofu')x=`<table class="bags">${t.extra.map((p,i)=>`<tr><td><b>Пачка ${i+1}</b><br><small class="muted">${p.uses.map(u=>DAYS[wd(u.d)]+' '+u.d.getDate()+' · '+SLOTS[u.slot].toLowerCase()+' '+u.q+' г').join(' → ')}</small></td><td>${p.sum>=290?'300 г':fq(p.sum,'г')}</td></tr>`).join('')}</table>`
  if(t.id==='big:store'){const G=[['freezer','В морозилку'],['fridge','В холодильник'],['shelf','На полку']],w=id=>(STORE[id]||[PR[id].sec==='veg'||PR[id].sec==='fruit'?'fridge':'shelf'])[0];
    x=G.map(([k,tt])=>{const rows=t.extra.filter(i=>w(i.id)===k).sort((a,b)=>PR[a.id].s.localeCompare(PR[b.id].s,'ru'));if(!rows.length)return '';
      return `<div class="ph">${tt}</div><table class="bags">${rows.map(i=>{const s=STORE[i.id]||['','',''];return `<tr><td><b>${esc(PR[i.id].custom?PR[i.id].n:cap(PR[i.id].s))}</b>${s[1]?`<br><small class="muted">${esc(s[1])}</small>`:''}${i.sur&&s[2]?`<br><small>лишнее ${esc(FRPIECE[i.id]?pieceText(i.id,i.sur):'≈ '+fq(i.sur,PR[i.id].u))} → в морозилку: ${esc(s[2])}</small>`:i.sur&&k==='fridge'&&!PR[i.id].keep?`<br><small class="muted">сверх меню ${esc(FRPIECE[i.id]?pieceText(i.id,i.sur):'≈ '+fq(i.sur,PR[i.id].u))} — пойдёт на следующую неделю</small>`:''}</td><td>${esc(FRPIECE[i.id]?pieceText(i.id,i.have):fq(Math.round(i.have*10)/10,PR[i.id].u))}</td></tr>`}).join('')}</table>`}).join('')}
  if(t.id==='big:pack'){const D=prepDone(ck),keys=packKeys(t.extra),all=keys.reduce((s,[,n])=>s+n,0),got=keys.reduce((s,[k,n])=>s+Math.min(n,+D[k]||0),0);
    const ln=(g,kind,lb,tg,cl)=>cl.map(c=>{const key=`pk|${g.id}|${kind}|${c.size}`,dn=Math.min(c.n,+D[key]||0);
      return `<div class="pkl ${dn>=c.n?'done':''}"><div class="pkh"><span class="tg ${tg}">${lb}</span><b>${c.n} × ${c.size} г</b><span class="small muted">${dn} из ${c.n}</span></div><div class="pkc">${Array.from({length:c.n},(_,i)=>`<button class="pkb ${i<dn?'on':''}" data-a="pkdone" data-d="${ck}" data-k="${key}" data-i="${i}" aria-pressed="${i<dn}" aria-label="${esc(PR[g.id].s)} ${c.size} г: пакет ${i+1} из ${c.n}">${i<dn?'✓':i+1}</button>`).join('')}</div></div>`}).join('');
    x=`<label class="small chkl"><input type="checkbox" data-in="pkchick" ${(S.pkSkip||{}).chicken?'checked':''}> Курица уже расфасована — не показывать</label><div class="small pksum">Сделано ${got} из ${all} пакетов</div>`+t.extra.map(g=>{const p=PR[g.id];return `<div class="ph">${esc(cap(p.s))}${g.id==='thigh'?' <small class="muted">(снять кожу)</small>':''} <small class="muted">всего ≈ ${esc(fq(g.tot,'г'))} · ${g.fr.concat(g.fz,g.rest).reduce((q,c)=>q+c.n,0)} пак.</small></div>${g.short?`<div class="small flag">Не хватает ≈ ${esc(fq(g.short,'г'))}: докупи или поменяй блюдо в меню</div>`:''}${g.how&&(g.fz.length||g.rest.length)?`<div class="small muted">В морозилку: ${esc(g.how)}</div>`:''}${ln(g,'fr','холод.','fr',g.fr)}${ln(g,'fz','мороз.','fz',g.fz)}${ln(g,'rest','запас','fz',g.rest)}`}).join('')+`<div class="hint">Нажимай номера пакетов по мере готовности. Вес пакета — средний по порциям в группе: в меню может быть на 10–30 г меньше или больше, это нормально (в плане дня граммы можно поправить кнопками ±). «Холод.» — в ближайшие дни (мясо — Вт–Ср, овощи — до пятницы); «мороз.» — дальше и на следующие недели; «запас» — сверх меню (на следующие недели): подписать «запас · вес · дата».</div>`}
  if(t.id==='big:bags2'){const n=t.extra,tot=n.rows.reduce((a,b)=>a+b.q,0)+n.rest.reduce((a,b)=>a+b.all,0);x=`<table class="bags">${n.rows.map(b=>`<tr><td><b>${DAYS[wd(b.d)]} ${b.d.getDate()} · ${SLOTS[b.slot].toLowerCase()}</b> ${esc(PR[b.id].s)}${b.id==='thigh'?' <small class="muted">(снять кожу)</small>':''}</td><td>${fq(b.q,PR[b.id].u)} <span class="tg fz">мороз.</span></td></tr>`).join('')}${n.rest.map(b=>`<tr><td><b>Запас · ${esc(PR[b.id].s)}</b>${b.id==='thigh'?' <small class="muted">(снять кожу)</small>':''}<br><small class="muted">${b.n>1?b.n+' пакета':'1 пакет'} по ≈ ${fq(b.q,PR[b.id].u)}, подписать «запас · вес»</small></td><td>${fq(b.all,PR[b.id].u)} <span class="tg fz">мороз.</span></td></tr>`).join('')}</table><div class="hint">Всего в морозилку ≈ ${fq(tot,'г')}. Вечером перед нужным днём — в холодильник один пакет.</div>`}
  if(t.id==='big:greens'){const g=t.extra;x=`<table class="bags">${g.rows.map(b=>`<tr><td><b>${DAYS[wd(b.d)]} · ${SLOTS[b.slot].toLowerCase()}</b> ${esc(PR[b.id].s)}</td><td>${fq(b.q,PR[b.id].u)} <span class="tg ${b.fz?'fz':'fr'}">${b.fz?'бланш. + мороз.':'холод.'}</span></td></tr>`).join('')}${g.rest.map(b=>`<tr><td><b>Лишнее</b> ${esc(PR[b.id].s)}<br><small class="muted">порциями по 150 г</small></td><td>${fq(b.q,PR[b.id].u)} <span class="tg fz">бланш. + мороз.</span></td></tr>`).join('')}</table>`}
  if(t.id==='big:rice'&&t.extra.cook){const r=t.extra,used=r.rice.reduce((a,x)=>a+x.a,0),spare=r.cook+r.bank-used;x=`<table class="bags">${r.rice.map(z=>`<tr><td><b>${DAYS[wd(z.d)]} ${z.d.getDate()}</b> · обед</td><td>${cookedRice(z.a)} г <span class="tg ${z.fz?'fz':'fr'}">${z.fz?'мороз.':'холод.'}</span></td></tr>`).join('')}${spare>20?`<tr><td>Остальное — «запас» на следующие недели</td><td>${cookedRice(spare)} г <span class="tg fz">мороз.</span></td></tr>`:''}</table><div class="hint">В холодильнике до 3 дней, в морозилке до месяца. Разогреть: на сковороду с ложкой воды под крышку 2–3 мин.</div>`}
  const det=x?`<details class="howd pdet" data-pid="${t.id}" ${PDET[t.id]?'open':''}><summary>Подробнее</summary>${x}</details>`:'';
  return `<div class="ptask ${on?'done':''}"><button class="pcb" data-a="ptask" data-v="${t.id}" data-d="${ck}" aria-pressed="${on}" aria-label="Готово: ${esc(t.t)}">${on?'✓':''}</button><div class="grow"><div class="tt">${esc(t.t)}</div>${t.d?`<div class="td">${esc(t.d)}</div>`:''}${det}</div></div>`}
/* ===== Покупки ===== */
function shopCycle(){return addDays(cycleStart(appNow()),7)} // следующая неделя меню
function needFor(cs){const n={};for(let i=0;i<7;i++)dayPlan(addDays(cs,i)).meals.forEach(m=>m.items.forEach(x=>{n[x.p]=(n[x.p]||0)+x.q}));return n}
function useAfter(ts,until){ // сколько уйдёт по плану с момента ts до начала следующего цикла
  const u={};let d=pkey(dkey(new Date(ts)));d=addDays(d,-1);const n=Math.min(120,Math.ceil((until-d)/864e5)+1);
  for(let i=0;i<n;i++){const day=addDays(d,i);if(day>=until)break;dayPlan(day).meals.forEach(m=>{const at=mealAt(day,m);if((S.skip||{})[dkey(day)+'|'+m.slot])return;if(at>ts&&at<until)m.items.forEach(x=>{u[x.p]=(u[x.p]||0)+x.q})})}
  (S.eaten||[]).forEach(e=>{if(e.t>ts&&e.t<until&&PR[e.p])u[e.p]=(u[e.p]||0)+e.q}); // съел сверх плана из продуктов дома
  return u}
// что лежит дома: консервы и сухое (keep) помнятся между неделями в S.pantry, свежее — в S.left на неделю закупки
function homeEntry(id,ck){return PR[id].keep?(S.pantry||{})[id]:(S.left[ck]||{})[id]}
function setHome(id,q){const ck=dkey(shopCycle()),B=PR[id].keep?(S.pantry=S.pantry||{}):(S.left[ck]=S.left[ck]||{});if(q>0)B[id]={q,at:Date.now()};else delete B[id]}
// 5.13: где покупать — в GO! (мясо, рыба, яйца, консервы, сухое) или рядом с домом по факту (овощи и фрукты); можно переключить у каждой строки
// 5.16: долго хранящееся (неделя и больше) — в GO! в понедельник; остальное свежее — у дома: чт на чт–пт, сб на сб–пн, а на вт–ср — из GO! в понедельник
const LONG=['potato','pumpkin','cabbage','carrot','onion','apple','orange','sweet'];
const NEARWIN=[['Вторник утром · лавка у дома','на вт–ср',0,2],['Четверг · лавка у дома','на чт–пт',2,4],['Суббота · лавка у дома','на сб–пн',4,7]];
function defPlace(id){const p=PR[id];return p&&!p.bulk&&(p.sec==='veg'||p.sec==='fruit')&&!LONG.includes(id)?'near':'go'}
function placeOf(id){const o=(S.place||{})[id];return o||defPlace(id)}
function nearWin(L,all){const out=NEARWIN.map(()=>[]); // all — после «Закончил в GO!»: в лавку уходит всё не купленное, а не только 🕓
  L.rows.filter(r=>r.buy>0&&(all||placeOf(r.id)==='near')).forEach(r=>{const wn=NEARWIN.map(([,,a,b])=>{let t=0;for(let i=a;i<b;i++)dayPlan(addDays(L.cs,i)).meals.forEach(m=>m.items.forEach(x=>{if(x.p===r.id)t+=x.q}));return t});
    const dn=NEARWIN.map(([,,a,b])=>{const o=[];for(let i=a;i<b;i++){let t=0;dayPlan(addDays(L.cs,i)).meals.forEach(m=>m.items.forEach(x=>{if(x.p===r.id)t+=x.q}));if(t>0)o.push([DAYS[wd(addDays(L.cs,i))].toLowerCase(),t])}return o});
    let h=r.home;wn.forEach((w,k)=>{const t=Math.min(h,w);h-=t;const b=w-t;if(b<=0)return;const buy=Math.ceil(Math.round(b*10)/10/r.p.shop)*r.p.shop;
      out[k].push({id:r.id,key:r.id+'@'+k,n:nameOf(r.p),q:r.p.u==='шт'&&r.p.shop===10?buy+' шт':fq(buy,r.p.u),vi:(r.p.vi||'').split(' (')[0],sec:r.p.sec,u:r.p.u,nd:dn[k].length,days:dn[k].map(([d,q])=>d+' '+fq(q,r.p.u)).join(' · ')})})});
  return out}
function nearLi(x,C,nm){const on=!!C[x.key];return `<li class="shl ${on?'bought':''}"><button class="sm-row" data-a="chk" data-p="${x.key}" aria-pressed="${on}"><span class="cb ${on?'on':''}">${on?'✓':''}</span><span class="grow"><b>${esc(x.n)}</b><span class="vi">${esc(x.vi||'')}</span>${x.days?`<small class="dd">на ${x.nd} ${plural(x.nd,['день','дня','дней'])}: ${esc(x.days)}</small>`:''}</span><span class="q">${esc(x.q)}</span></button>${nm?'':`<button class="shm" data-a="shsheet" data-p="${x.id}" aria-label="Изменить: ${esc(x.n)}">⋯</button>`}</li>`}
function shopList(cs0){
  const cs=cs0||shopCycle(),ck=dkey(cs),need=needFor(cs),rows=[],ua={};
  Object.keys(PR).forEach(id=>{const p=PR[id],l=!p.bulk&&homeEntry(id,ck);if(p.bulk||p.nobuy||p.daily||(!need[id]&&!l&&!bagTotal(ck,id)))return;
    let home=0;if(l&&l.q>0){const u=(ua[l.at]=ua[l.at]||useAfter(l.at,cs))[id]||0;home=Math.max(0,l.q-u)}home+=bagTotal(ck,id);
    const lack=(need[id]||0)-home,buy=lack>0?Math.ceil(Math.round(lack*10)/10/p.shop)*p.shop:0;
    rows.push({id,p,need:need[id]||0,home,buy,q:l?l.q:0,extra:!need[id]})});
  const C=S.chk[ck]||{},bulk=BULK.filter(id=>S.stock[id]||C[id]);
  return {cs,ck,rows,bulk,need};
}
function adaptPlan(L){const cs=L.cs,ch=[],used={};
  L.rows.filter(r=>r.home>0&&useClass(r.id)&&r.home-r.need>0).forEach(r=>{const c=useClass(r.id);let left=r.home-r.need;
    for(let i=0;i<7&&left>0;i++){const d=addDays(cs,i);for(const m of dayPlan(d).meals){if(left<=0)break;const k=dkey(d)+'|'+m.slot;if((S.huse||{})[k]&&Object.values(S.huse[k]).length&&c!=='veg'||used[k+c]||(S.edits||{})[k])continue;
      let it=null;if(c==='prot'&&(m.slot==='lunch'||m.slot==='dinner'))it=m.items.find(x=>SWAPP.includes(x.p));else if(c==='veg')it=m.items.find(x=>x.p==='veg');
      else if(c==='fruit'&&m.slot==='snack')it=m.items.find(x=>UFRUIT.includes(x.p));else if(c==='carb'&&m.slot==='lunch')it=m.items.find(x=>UCARB.includes(x.p));
      if(!it||it.p===r.id)continue;const fr=L.rows.find(x=>x.id===it.p);if(PR[it.p].bulk||(fr&&fr.home>=fr.need))continue; // то, что и так есть дома, не меняем
      const q=convQ(it.p,it.q,r.id);if(q>left*1.15)continue;
      ch.push({k,d,slot:m.slot,from:it.p,fq:it.q,to:r.id,q});used[k+c]=1;left-=q}}});
  const SO=['pre','bf','lunch','snack','dinner','late'];return ch.sort((a,b)=>a.d-b.d||SO.indexOf(a.slot)-SO.indexOf(b.slot))}
function priceOf(id){const o=(S.price||{})[id];return o!=null?o:(PRICES[id]||[0])[0]}
function priceUnit(id){const p=PR[id],per=(PRICES[id]||[])[1]||1;if(p.bulk)return 'за '+p.bulk;return p.u==='шт'?(per===1?'за шт':'за '+per+' шт'):(per===1000?'за кг':'за '+per+' г')}
function costOf(id,q){const p=PR[id];return p.bulk?priceOf(id):q/((PRICES[id]||[])[1]||1)*priceOf(id)}
const vnd=n=>String(Math.round(n/1000)*1000).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₫';
// 5.8: что реально купил по строке списка: своё количество, «нет в наличии» = 0
function shxOf(ck,id){return ((S.shx||{})[ck]||{})[id]}
function boughtQ(ck,r){const s=shxOf(ck,r.id);return s&&s.none?0:s&&s.q!=null?s.q:r.buy}
let SH=null; // открытое окно в «Покупках»: {t:'row',id,m?,q?} | {t:'extra',id?,q?} | {t:'custom',from?,c_*}
function shopLi(x,C,ck,nm){const s=shxOf(ck,x.id),on=!!C[x.id],none=!!(s&&s.none);
  const q=none?'нет в магазине':s&&s.q!=null?`${esc(fq(s.q,x.u))}<small>в списке ${esc(x.q)}</small>`:esc(x.q);
  return `<li class="shl ${on?'bought':''} ${none?'none':''}"><button class="sm-row" data-a="chk" data-p="${x.id}" aria-pressed="${on}"><span class="cb ${on?'on':''} ${popKey==='s_'+x.id?'pop':''}">${on?(none?'–':'✓'):''}</span><span class="grow"><b>${esc(x.n)}${x.fresh?' <span title="быстро портится">🕓</span>':''}</b><span class="vi">${esc(x.vi||'')}</span></span><span class="q">${q}</span></button>${nm?'':`<button class="shm" data-a="shsheet" data-p="${x.id}" aria-label="Изменить: ${esc(x.n)}">⋯</button>`}</li>`}
function shopNotes(L){const ck=L.ck,X=(S.shx||{})[ck]||{},W=(S.wswaps||{})[ck]||{};let h='';
  const nn=Object.keys(X).filter(id=>X[id].none&&PR[id]&&!PR[id].bulk);
  if(nn.length)h+=`<div class="snote"><b>Не нашёл:</b> ${nn.map(id=>`${esc(PR[id].s)} — <button class="link" data-a="shsheet" data-p="${id}" data-m="sub">чем заменить</button>`).join(' · ')}</div>`;
  const ws=Object.entries(W).filter(([a,b])=>PR[a]&&PR[b]);
  if(ws.length)h+=`<div class="snote">Замены на неделю: ${ws.map(([a,b])=>`${esc(PR[a].s)} → ${esc(PR[b].s)} <button class="link" data-a="wswapundo" data-d="${ck}" data-v="${a}">вернуть</button>`).join(' · ')}</div>`;
  return h+`<div class="btns" style="margin:6px 0 10px"><button class="btn sm" data-a="shextra">+ Купил сверх списка</button></div>`}
function planQ(r){return r.p.u==='шт'&&r.p.shop===10?r.buy+' шт':fq(r.buy,r.p.u)}
function qStr(v){return String(v).replace('.',',')}
function subCands(id,L){const p=PR[id],c=useClass(id),need=L.need[id]||0;
  return Object.keys(PR).filter(x=>x!==id&&!PR[x].bulk&&x!=='veg'&&(!PR[x].keep||c==='prot')&&(PR[x].sec===p.sec||(c&&useClass(x)===c)))
    .map(x=>({id:x,same:+!!(c&&useClass(x)===c),q:convQ(id,need,x)})).sort((a,b)=>b.same-a.same||PR[a.id].s.localeCompare(PR[b.id].s,'ru')).slice(0,14)}
/* ===== 5.19 Свободный приём: «Ещё → Свободный приём» — заменяет приём дня, остальные подгоняются под норму ===== */
let F=null;
const FCUT=['rice','oats','sweet','potato','bread','nuts','oil','banana','apple','mango','orange','pineapple','dragon','roseapple','papaya','jackfruit','watermelon','corn'],FLEAN=['chicken','thigh','beef','pork','fish','shrimp','squid','mince'];
const fOpen=(day,m)=>!S.done[dk_(day,m.slot)]&&!(S.skip||{})[dk_(day,m.slot)];
function fPlan(){const day=F.d,k=parseNum(F.k);if(!(k>0)||!F.s)return null;
  const ms=dayPlan(pkey(day)).meals,T={k:0,p:0,f:0,c:0},add=x=>['k','p','f','c'].forEach(a=>T[a]+=x[a]||0);
  ms.filter(m=>S.done[dk_(day,m.slot)]).forEach(m=>add(macros(m.items)));((S.extra||{})[day]||[]).forEach(add);
  add({k,p:parseNum(F.p),f:parseNum(F.f),c:parseNum(F.c)});
  const R=ms.filter(m=>fOpen(day,m)&&m.slot!==F.s).map(m=>({slot:m.slot,items:m.items.map(i=>({p:i.p,q:i.q})),base:m.items.map(i=>({p:i.p,q:i.q}))}));
  return fSolve(T,R)}
// общий решатель: T — уже съеденное за день, R — открытые приёмы; правит граммы, чтобы день уложился в норму
function fSolve(T,R){
  const tot=()=>{const t=Object.assign({},T);R.forEach(r=>{const x=macros(r.items);['k','p','f','c'].forEach(a=>t[a]+=x[a])});return t};
  let t=tot(),g=0;
  while(t.p<194&&g++<20){let done=false;
    for(const r of R){if(done)break;const i=r.items.find(x=>FLEAN.includes(x.p)&&x.q<280&&x.q>0);if(i&&(r.slot==='lunch'||r.slot==='dinner')){i.q=Math.min(280,i.q+40);done=true}}
    if(!done){const r=R.find(x=>x.slot==='snack'),i=r&&r.items.find(x=>x.p==='protein'&&x.q<40);if(i){i.q=Math.min(40,i.q+10);done=true}}
    if(!done){const r=R.find(x=>(x.slot==='lunch'||x.slot==='dinner')&&!x.items.some(i=>i.p==='tunaw'));if(r){r.items.push({p:'tunaw',q:1});done=true}}
    if(!done)break;t=tot()}
  g=0;
  while((t.k>1960||t.c>145||t.f>66)&&g++<40){let best=null;
    R.forEach(r=>r.items.forEach(i=>{if(!FCUT.includes(i.p)||i.q<=0)return;const x=macros([i]),w={snack:1.3,dinner:1.3,lunch:1.1,bf:1,pre:.5}[r.slot]||1,
      nk=t.k>1960?(t.k-1960)/Math.max(x.k,1):0,nc=t.c>145&&x.c>=2?(t.c-145)/x.c:0,nf=t.f>66&&x.f>=2?(t.f-66)/x.f:0,need=Math.max(nk,nc,nf);
      if(need<=0)return;const gain=((nk?x.k/20:0)+(nc?x.c*2:0)+(nf?x.f*2:0))*w,sc=gain/(1+x.p);if(!best||sc>best.sc)best={i,sc,need:Math.min(1,need)}}));
    if(!best)break;const i=best.i,q0=i.q;
    i.q=PR[i.p].u==='шт'?(best.need>=0.5?0:q0):Math.max(0,Math.round(q0*(1-best.need)/5)*5);if(i.q===q0)i.q=0;t=tot()}
  g=0; // если перерезали и день ушёл ниже нормы — возвращаем часть обратно
  while(t.k<1895&&g++<40){let ok=false;
    for(const r of R){if(ok)break;for(const i of r.items){const b=r.base.find(x=>x.p===i.p);if(!b||!FCUT.includes(i.p)||i.q>=b.q)continue;const st=PR[i.p].u==='шт'?1:5,q0=i.q;i.q=Math.min(b.q,q0+st);const y=tot();if(y.c<=145&&y.f<=66&&y.k<=1960){t=y;ok=true;break}i.q=q0}}
    if(!ok)break}
  const adj=[];R.forEach(r=>{r.items.forEach(i=>{const b=r.base.find(x=>x.p===i.p),q0=b?b.q:0;if(i.q!==q0)adj.push({slot:r.slot,p:i.p,from:q0,to:i.q,m:macros([{p:i.p,q:i.q-q0}])})})});
  return {R,t,adj}}
function fResHtml(){const pl=F&&fPlan();if(!pl)return '<div class="small muted">Выбери приём и впиши ккал — покажу, что поправить в остальных приёмах дня.</div>';
  const t=pl.t,ok=(v,a,b)=>v>=a&&v<=b,sg=v=>(v>0?'+':'−')+r0(Math.abs(v));
  const rows=pl.adj.map(a=>{const u=PR[a.p].u,tx=a.from===0?'+ '+(u==='шт'?a.to+' шт':a.to+' г'):a.to===0?`${a.from} → 0 ${u==='шт'?'шт':'г'}`:`${a.from} → ${a.to} ${u==='шт'?'шт':'г'}`;
    return `<li><span class="grow"><b>${SLOTS[a.slot]}</b> · ${esc(cap(PR[a.p].s))}<small class="im">${sg(a.m.k)} ккал${Math.abs(a.m.p)>=2?' · Б '+sg(a.m.p):''}${Math.abs(a.m.c)>=3?' · У '+sg(a.m.c):''}${Math.abs(a.m.f)>=3?' · Ж '+sg(a.m.f):''}</small></span><b>${tx}</b></li>`}).join('');
  const bad=!ok(t.k,1880,2010)||t.c>150||t.p<185;
  const cell=(v,l,rg,good)=>`<div class="nt"><b class="${good?'':'over'}">${r0(v)}</b><div class="nl">${l}</div><div class="nn">${rg}</div></div>`;
  return `<div class="ph" style="margin-top:12px">Что поправить в остальных приёмах</div>${rows?`<ul class="il">${rows}</ul>`:'<div class="small muted">Ничего менять не нужно — день в норме.</div>'}
  <div class="eh" style="margin-top:12px">День с учётом свободного приёма<span>прогноз</span></div><div class="ng">${cell(t.k,'ккал','1900–2000',ok(t.k,1880,2010))}${cell(t.p,'белки, г','190–205',t.p>=185)}${cell(t.f,'жиры, г','55–60',t.f<=64)}${cell(t.c,'углев., г','120–145',t.c<=150)}</div>
  ${bad?'<div class="small flag" style="margin-top:6px">Полностью уложить день не получается — часть приёмов уже съедена. Можно применить как есть или выбрать приём полегче.</div>':''}
  <div class="btns" style="margin-top:12px"><button class="btn pri" data-a="fapply">Применить к дню</button><button class="btn ghost" data-a="fclose">Отмена</button></div>`}
function fSugHtml(){if(F.fromList||String(F.n||'').trim().length<3)return '';const ids=xFind(F.n),all=xAll();return ids.length?`<div class="picks">${ids.slice(0,3).map(i=>`<button class="pick" data-a="fsug" data-i="${i}">${esc(all[i][0])} <small>${r0(fdMac(all[i],fdQ(all[i])).k)} ккал</small></button>`).join('')}</div>`:''}
function fUpd(){const a=document.getElementById('fsug'),b=document.getElementById('fres');if(a)a.innerHTML=fSugHtml();if(b)b.innerHTML=fResHtml()}
function freeHtml(){if(!F)return '';const today=pkey(dkey(appNow())),days=[0,1,2,3,4,5,6].map(i=>addDays(today,i)),ms=dayPlan(pkey(F.d)).meals.filter(m=>fOpen(F.d,m));
  return `<div class="shbg" data-a="fclose"></div><section class="shp" role="dialog" aria-label="Свободный приём"><div class="bh"><h3>Свободный приём</h3><button class="xcl" data-a="fclose" aria-label="Закрыть">✕</button></div>
  <div class="small muted" style="margin-bottom:8px">Съешь что хочется — остальные приёмы дня подстроятся под норму, белок сохраняется.</div>
  <div class="field"><label for="fday">День</label><select id="fday" data-in="fday">${days.map(d=>`<option value="${dkey(d)}" ${dkey(d)===F.d?'selected':''}>${dkey(d)===dkey(today)?'Сегодня':DAYS[wd(d)]+' '+d.getDate()}</option>`).join('')}</select></div>
  <div class="ph">Какой приём заменяем</div><div class="picks">${ms.length?ms.map(m=>`<button class="pick ${F.s===m.slot?'on':''}" data-a="fslot" data-s="${m.slot}">${SLOTS[m.slot]} · ${m.time}</button>`).join(''):'<span class="small muted">В этот день все приёмы уже отмечены</span>'}</div>
  <div class="ph" style="margin-top:12px">Что съел</div><div class="xrow"><input id="fn" data-in="ff" data-k="n" value="${esc(F.n)}" placeholder="Например: шаурма с курицей" aria-label="Что съел"><button class="btn pri sm" data-a="fmic" aria-label="Продиктовать">🎤</button></div><div id="fsug">${fSugHtml()}</div>
  <div class="frg">${[['k','Ккал'],['p','Белки'],['f','Жиры'],['c','Углев.']].map(([k,l])=>`<div class="field"><label for="f${k}">${l}</label><input id="f${k}" inputmode="decimal" data-in="ff" data-k="${k}" value="${esc(F[k])}"></div>`).join('')}</div>
  <div id="fres">${fResHtml()}</div></section>`}
function sheetHtml(){if(!SH||tab!=='shop')return '';
  const L=shopList(),ck=L.ck,C=S.chk[ck]||{};let b='';
  if(SH.t==='row'){const id=SH.id,p=PR[id];if(!p){SH=null;return ''}
    const r=L.rows.find(x=>x.id===id),s=shxOf(ck,id),nm=esc(nameOf(p).replace(/:.*$/,''));
    if(SH.m==='sub'&&r){const cs=subCands(id,L);
      b=`<h3>${s&&s.none?'Нет в наличии — чем заменить?':'Заменить: '+nm}</h3><div class="small muted">Заменю во всех днях недели. Количество пересчитаю по калориям и белку. По меню на неделю уйдёт ${esc(fq(L.need[id]||0,p.u))} «${esc(p.s)}» (это не всё, что у тебя есть дома).</div><div style="margin-top:10px">${cs.map(c=>`<button class="shopt" data-a="shsubdo" data-to="${c.id}"><span>${esc(cap(PR[c.id].s))}${c.same?'':' <small class="muted">из того же отдела</small>'}</span><b>${esc(fq(c.q,PR[c.id].u))}</b></button>`).join('')||'<p class="small muted">Подходящих нет — выбери вручную в «Меню».</p>'}</div><div class="btns"><button class="btn ghost" data-a="${s&&s.none?'shclose':'shback'}">${s&&s.none?'Не заменять':'Назад'}</button></div>`}
    else if(r){const val=SH.q!=null?SH.q:qStr(s&&s.q!=null?s.q:r.buy);
      b=`<h3>${nm}</h3><div class="small muted">${esc(p.vi||'')} · в списке ${esc(planQ(r))}</div>
      <div class="field" style="margin-top:12px"><label for="shq">Сколько купил на самом деле (${p.u})</label><input id="shq" type="text" inputmode="decimal" data-in="shf" data-k="q" value="${esc(val)}"></div>
      <div class="btns"><button class="btn pri" data-a="shbuy">Куплено столько</button></div>
      <div class="btns"><button class="btn" data-a="shnone">Нет в наличии</button><button class="btn" data-a="shsubopen">Заменить на другое</button></div>
      <div class="ph">Где купить</div><div class="picks"><button class="pick ${placeOf(id)==='near'?'':'on'}" data-a="shplc" data-v="go">🛒 В магазине</button><button class="pick ${placeOf(id)==='near'?'on':''}" data-a="shplc" data-v="near">🏪 В лавке</button></div>
      <div class="btns">${s||C[id]?'<button class="link" data-a="shundo">Вернуть как в списке</button>':''}<button class="btn ghost" data-a="shclose">Закрыть</button></div>`}
    else b=`<h3>${nm}</h3><div class="small muted">${esc(p.bulk||'')}</div><div class="btns"><button class="btn pri" data-a="shbuy">Куплено</button><button class="btn" data-a="shnone">Нет в наличии</button><button class="btn ghost" data-a="shclose">Закрыть</button></div>`}
  else if(SH.t==='extra'){const have=new Set(L.rows.filter(x=>x.buy>0).map(x=>x.id)),
      opts=SECS.map(([sec,tt])=>[tt,Object.keys(PR).filter(id=>PR[id].sec===sec&&!PR[id].bulk&&id!=='veg'&&!have.has(id))]).filter(x=>x[1].length);
    b=`<h3>Купил сверх списка</h3><div class="small muted">Всё, что взял сверху, попадёт в «Дома» и в заготовки. То, что в списке, меняй через «⋯» у строки.</div>
      <div class="field" style="margin-top:12px"><label for="she">Продукт</label><select id="she" data-in="shf" data-k="id"><option value="">— выбрать —</option>${opts.map(([tt,ids])=>`<optgroup label="${esc(tt)}">${ids.map(id=>`<option value="${id}" ${SH.id===id?'selected':''}>${esc(nameOf(PR[id]))} · ${PR[id].u}</option>`).join('')}</optgroup>`).join('')}</select></div>
      <div class="field"><label for="shq">Сколько купил (г или шт)</label><input id="shq" type="text" inputmode="decimal" data-in="shf" data-k="q" value="${esc(SH.q||'')}"></div>
      <div class="btns"><button class="btn pri" data-a="shextrado">Добавить</button><button class="btn" data-a="custopen" data-from="extra">Нет в списке — свой продукт</button></div><div class="btns"><button class="btn ghost" data-a="shclose">Закрыть</button></div>`}
  else if(SH.t==='custom'){const v=k=>esc(SH[k]!=null?SH[k]:'');
    b=`<h3>Свой продукт</h3><div class="small muted">Данные — с упаковки, «на 100 г». Потом его можно выбирать в «Дома» и «Купил сверх списка», а в голосовой строке «ДОМА: …» он узнаётся по названию.</div>
      <div class="field" style="margin-top:12px"><label for="cn">Название</label><input id="cn" type="text" data-in="shf" data-k="c_n" value="${v('c_n')}" placeholder="например, водоросли-снек"></div>
      <div class="two"><div class="field"><label for="cu">Считать в</label><select id="cu" data-in="shf" data-k="c_u"><option value="г" ${SH.c_u==='шт'?'':'selected'}>граммах</option><option value="шт" ${SH.c_u==='шт'?'selected':''}>штуках</option></select></div><div class="field"><label for="cpg">Вес 1 шт, г (если в штуках)</label><input id="cpg" type="text" inputmode="decimal" data-in="shf" data-k="c_pg" value="${v('c_pg')}"></div></div>
      <div class="two"><div class="field"><label for="ck">Ккал на 100 г</label><input id="ck" type="text" inputmode="decimal" data-in="shf" data-k="c_k" value="${v('c_k')}"></div><div class="field"><label for="cp">Белки, г</label><input id="cp" type="text" inputmode="decimal" data-in="shf" data-k="c_p" value="${v('c_p')}"></div></div>
      <div class="two"><div class="field"><label for="cf">Жиры, г</label><input id="cf" type="text" inputmode="decimal" data-in="shf" data-k="c_f" value="${v('c_f')}"></div><div class="field"><label for="cc">Углеводы, г</label><input id="cc" type="text" inputmode="decimal" data-in="shf" data-k="c_c" value="${v('c_c')}"></div></div>
      <div class="two"><div class="field"><label for="cs">Отдел в магазине</label><select id="cs" data-in="shf" data-k="c_sec">${SECS.map(([sec,tt])=>`<option value="${sec}" ${(SH.c_sec||'veg')===sec?'selected':''}>${esc(tt.replace(/ \(.*$/,''))}</option>`).join('')}</select></div><div class="field"><label for="cpr">Цена, ₫ за кг (или за шт)</label><input id="cpr" type="text" inputmode="numeric" data-in="shf" data-k="c_pr" value="${v('c_pr')}"></div></div>
      <div class="btns"><button class="btn pri" data-a="custdo">Сохранить продукт</button><button class="btn ghost" data-a="${SH.from==='extra'?'shextra':'shclose'}">Назад</button></div>`}
  return `<div class="shbg" data-a="shclose"></div><div class="shp" role="dialog" aria-modal="true">${b}</div>`}
function shopCost(L){let go=0,sp=0;L.rows.forEach(r=>{if(r.buy>0&&placeOf(r.id)==='go'){const q=boughtQ(L.ck,r);if(q>0)go+=costOf(r.id,q)}});L.bulk.forEach(id=>{if(SPORT.includes(id))sp+=costOf(id);else go+=costOf(id)});return {go,sp}}
function buyText(r){const p=r.p;if(p.m==='palm'&&!S.grams)return fq(r.buy,'г')+' ≈ '+fmtMeasure(r.buy/p.mg,'palm');if(p.u==='шт'&&r.p.shop===10)return r.buy+' шт ('+r.buy/10+' '+plural(r.buy/10,['десяток','десятка','десятков'])+')';return fq(r.buy,p.u)}
function leftStep(p){return p.m?p.mg*(p.m==='palm'?0.5:1):1}
function leftText(p,q){return p.m&&!S.grams?fmtMeasure(q/p.mg,p.m):fq(q,p.u)}
function gcal(title,days,time,details){
  if(!Array.isArray(days))days=[days];
  const [h,mi]=time.split(':').map(Number),t=new Date();let s=null;
  for(let i=0;i<8&&!s;i++){const d=addDays(t,i);if(days.includes(wd(d))){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,mi);if(x>t)s=x}}
  const e=new Date(s.getTime()+15*6e4),f=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';
  const BY=['MO','TU','WE','TH','FR','SA','SU'],tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Ho_Chi_Minh';
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates='+f(s)+'/'+f(e)+'&ctz='+encodeURIComponent(tz)+'&recur='+encodeURIComponent(days.length===7?'RRULE:FREQ=DAILY':'RRULE:FREQ=WEEKLY;BYDAY='+days.map(d=>BY[d]).join(','))+'&details='+encodeURIComponent(details)}

// 5.20: все напоминания одним файлом .ics — постоянные UID, повторный импорт обновляет события, а не дублирует
function remIcs(){
  const BY=['MO','TU','WE','TH','FR','SA','SU'],tz='Asia/Ho_Chi_Minh',t=new Date(),f=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00',
    stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Racion//RU','CALSCALE:GREGORIAN','X-WR-CALNAME:Рацион','X-WR-TIMEZONE:'+tz];
  REM.forEach(([title,time,days,lbl,cook])=>{const [h,mi]=time.split(':').map(Number);let s=null;
    for(let i=0;i<8&&!s;i++){const d=addDays(t,i);if(days.includes(wd(d))){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,mi);if(x>t)s=x}}
    const e=new Date(s.getTime()+15*6e4),id='racion-'+time.replace(':','')+'-'+days.join('')+'@racion';
    L.push('BEGIN:VEVENT','UID:'+id,'DTSTAMP:'+stamp,'DTSTART;TZID='+tz+':'+f(s),'DTEND;TZID='+tz+':'+f(e),'RRULE:'+(days.length===7?'FREQ=DAILY':'FREQ=WEEKLY;BYDAY='+days.map(d=>BY[d]).join(',')),
      'SUMMARY:'+(cook?'🍳 ':'🍽 ')+title+' — открой Рацион','DESCRIPTION:'+(cook?'Через 30 минут '+title.toLowerCase()+' — начинай готовить. ':'')+'Что есть и сколько — в приложении Рацион.',
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+title,'TRIGGER:'+(cook?'-PT30M':'PT0S'),'END:VALARM','END:VEVENT')});
  L.push('END:VCALENDAR');return L.join('\r\n')+'\r\n'}

/* ===== UI ===== */
let openDone=new Set(),popKey='',shopMode=false,wakeLock=null;
const moreOpen={w:true};
let menuSel=dkey([6,0].includes(wd(new Date()))?addDays(cycleStart(appNow()),7):appNow()),menuOff=0; // выбранный день в календаре меню, сдвиг календаря на 4 недели
let tab='today',viewDate=dkey(appNow()),updReady=false,swapAll=false,editOpen='',ED=null,xOpen='',X={n:'',k:'',p:'',f:'',c:'',por:'1',line:'',items:[],where:'home'};
const ICONS={
 today:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.9"/><circle cx="12" cy="12" r="2.1"/><path d="M2.6 3v4.2a1.4 1.4 0 0 0 2.8 0V3M4 8.6V21M21.4 3v18M21.4 3c-1.6.9-2.6 3-2.6 6.2v2.6h2.6"/></svg>',
 pot:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11h15v4.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5z"/><path d="M2.5 11h2M19.5 11h2M9 3.5c-.9 1 .9 2 0 3.5M12 3c-.9 1 .9 2 0 3.5M15 3.5c-.9 1 .9 2 0 3.5"/></svg>',
 menu:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M8 17h6"/></svg>',
 shop:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18l-1.6 9.2a2 2 0 0 1-2 1.8H6.6a2 2 0 0 1-2-1.8z"/><path d="M8 9l3-5M16 9l-3-5M9 13v3M15 13v3"/></svg>',
 prep:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="11" rx="2.5"/><path d="M2.5 9h19M8 9V6.5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 6.5V9M9 14h6"/></svg>',
 weight:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>'};
const TABS=[['today','Сегодня'],['menu','Меню'],['shop','Покупки'],['prep','Заготовки'],['weight','Ещё']];
function shopLeftCount(){try{const ck0=dkey(shopCycle());if((S.go||{})[ck0]){const L=shopList(),C=S.chk[L.ck]||{};return nearWin(L,true).flat().filter(x=>!C[x.key]).length+L.bulk.filter(id=>!C[id]).length}if(S.homeFor!==ck0)return 0;const L=shopList(),C=S.chk[L.ck]||{},ids=L.rows.filter(r=>r.buy>0).map(r=>r.id).concat(L.bulk);return ids.filter(id=>!C[id]).length}catch(_){return 0}}
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>el.hidden=true,2200)}
let lastTk='';
function render(){
  {const tk=dkey(appNow());if(lastTk&&tk!==lastTk&&viewDate<=lastTk)viewDate=tk;lastTk=tk} // день сменился — «Сегодня» переходит на новый
  const bd=([6,0].includes(wd(new Date()))||(S.go||{})[dkey(shopCycle())])?shopLeftCount():0;
  document.getElementById('tabs').innerHTML=TABS.map(([id,l])=>`<button data-a="tab" data-v="${id}" class="${tab===id?'on':''}" aria-current="${tab===id?'page':'false'}"><span class="ic" aria-hidden="true">${ICONS[id]}${id==='shop'&&bd?`<i class="badge">${bd}</i>`:''}</span>${l}${id==='shop'&&bd?`<span class="sr">, осталось купить ${bd}</span>`:''}</button>`).join('');
  document.getElementById('app').innerHTML=(updReady?`<div class="bar-top"><span>Вышла новая версия приложения.</span><button class="btn" data-a="upd">Обновить</button></div>`:'')+({today:vToday,menu:vMenu,shop:vShop,prep:vPrep,weight:vWeight}[tab])()+sheetHtml()+freeHtml()+eatHtml()+mfHtml()+wizHtml()+adjHtml();
  document.body.classList.toggle('shopmode',tab==='shop'&&shopMode);
  if(popKey)setTimeout(()=>{popKey=''},600);
}
const dk_=(dk,slot)=>dk+'|'+slot;
function menuCs(){return cycleStart(pkey(menuSel))}
function dayCard(d){const dk=dkey(d),tk=dkey(appNow()),pl=dayPlan(d),ms=pl.meals.slice().sort((a,b)=>tmin(a.time)-tmin(b.time)),t={k:0,p:0};
  ms.forEach(m=>{const x=macros(m.items);t.k+=x.k;t.p+=x.p});const okd=t.k>=NORM.k[0]-150&&t.k<=NORM.k[1];
  let h=`<section class="card day ${dk===tk?'istoday':''}"><div class="dh"><b>${DAYS_FULL[wd(d)]}, ${fmtDate(d)}</b><span class="${okd?'':'flag'}">${r0(t.k)} ккал · Б ${r0(t.p)}</span></div><div class="small muted">${DTYPE[pl.type]}</div><div class="dbar"><i class="${okd?'':'off'}" style="width:${Math.min(100,t.k/NORM.k[1]*100)}%"></i></div><ul class="mlist">`;
  ms.forEach(m=>{const key=dk+'|'+m.slot,ch=m.edited||m.swap||m.wswap||m.rec||m.dswap||m.huse||(m.meth&&m.meth!=='pan');
    h+=`<li><button class="mrow" data-a="editopen" data-d="${dk}" data-s="${m.slot}" aria-expanded="${editOpen===key}"><span class="t">${m.time}</span><span class="grow"><b>${SLOTS[m.slot]}</b>${ch?' <span class="chg">изменено</span>':''}${mealTag(m)}<span class="sub">${esc(m.items.map(x=>cap(PR[x.p].s)+' '+qtyText(x)).join(' · '))}</span></span><span class="kcm">${r0(macros(m.items).k)}</span><span class="chev" aria-hidden="true">${editOpen===key?'▾':'▸'}</span></button>${editOpen===key?mealPanel(dk,m):''}</li>`});
  return h+`</ul></section>`}
function vMenu(){
  const sel=pkey(menuSel),cs=menuCs(),ck=dkey(cs),tk=dkey(appNow()),mi=menuIdxOf(cs),rev=(S.reviewed||{})[ck],bought=boughtFor(ck),c0=addDays(cycleStart(appNow()),28*menuOff);
  let h=`<header class="top"><h1>Меню</h1><div class="date">${fmtDate(cs)} – ${fmtDate(addDays(cs,6))} · ${menuName(cs)}</div></header>`;
  // календарь на 4 недели
  h+=`<section class="card cal"><div class="calh"><button class="iconbtn" data-a="moff" data-v="-1" aria-label="Раньше">‹</button><span>${fmtDate(c0)} – ${fmtDate(addDays(c0,27))}</span><button class="iconbtn" data-a="moff" data-v="1" aria-label="Дальше">›</button></div><div class="cgrid">${[1,2,3,4,5,6,0].map(i=>`<span class="cwd">${DAYS[i]}</span>`).join('')}`;
  for(let i=0;i<28;i++){const d=addDays(c0,i),k=dkey(d),ty=rawDay(d)[0];
    h+=`<button class="cday ${k===menuSel?'sel':''} ${k===tk?'today':''} ${d<pkey(tk)?'past':''}" data-a="msel" data-v="${k}" aria-pressed="${k===menuSel}" aria-label="${DAYS_FULL[wd(d)]}, ${fmtDate(d)}, ${DTYPE[ty]}"><b>${d.getDate()}</b>${d.getDate()===1||i===0?`<small>${MONTHS[d.getMonth()]}</small>`:''}<i class="dt ${ty}"></i></button>`}
  h+=`</div><div class="leg"><span><i class="dt S"></i>силовая</span><span><i class="dt W"></i>ходьба</span><span><i class="dt R"></i>отдых</span></div></section>`;
  if(dkey(cs)===dkey(shopCycle())&&[5,6,0].includes(wd(new Date())))h+=rev?`<div class="card ok small">✓ Меню на ${fmtDate(cs)} – ${fmtDate(addDays(cs,6))} проверено. Список покупок собран по нему.</div>`:`<div class="card due"><b>Проверь меню на ${fmtDate(cs)} – ${fmtDate(addDays(cs,6))}</b><div class="small muted">Не нравится блюдо или продукт — нажми на приём. Список покупок пересчитается сам.</div><div class="btns"><button class="btn pri" data-a="review">Меню ок</button></div></div>`;
  h+=`<div class="wkrow"><span class="small muted">${fmtDate(cs)} – ${fmtDate(addDays(cs,6))} · ${menuName(cs)}</span><button class="btn sm ${window._openWk?'on':''}" data-a="wkopen" aria-expanded="${!!window._openWk}">Меню недели</button></div>`;
  if(window._openWk){
    h+=`<section class="card wk"><div class="ph" style="margin-top:0">Блюда недели</div><ul class="wl">${[0,1,2,3,4,5,6].map(i=>{const d=addDays(cs,i),pl=dayPlan(d),k=pl.meals.reduce((a,m)=>a+macros(m.items).k,0),dn=pl.meals.filter(m=>m.slot==='lunch'||m.slot==='dinner').map(m=>{const r=m.rec||m.dish;return r?RECBY[r][1]:m.items.filter(x=>SWAPP.includes(x.p)).map(x=>cap(PR[x.p].s)).join(', ')||SLOTS[m.slot]});
      return `<li><button class="wlb ${dkey(d)===menuSel?'on':''}" data-a="msel" data-v="${dkey(d)}"><b>${DAYS[wd(d)]} ${d.getDate()}</b><span>${dn.map(esc).join(' · ')}</span><em>${r0(k)}</em></button></li>`}).join('')}</ul>
    ${bought&&dkey(cs)!==dkey(shopCycle())?`<div class="small muted">Продукты на эту неделю уже куплены — при правках, которые меняют продукты, приложение переспросит.</div>`:''}
    <div class="ph">Другое меню из 4</div><div class="picks">${(cs<EPOCH?[[-1,'Базовое']]:[]).concat([0,1,2,3].map(i=>[i,'Меню '+(i+1)])).map(([i,l])=>`<button class="pick ${mi===i?'on':''}" data-a="wmenu" data-v="${i}">${l}</button>`).join('')}</div>
    ${Object.keys(S.wswaps[ck]||{}).length?`<div class="ph">Замены на всю неделю</div><ul class="notes">${Object.entries(S.wswaps[ck]).map(([f,t])=>`<li>${esc(cap(PR[f].s))} → ${esc(PR[t].s)} <button class="link" data-a="wswapundo" data-d="${ck}" data-v="${f}">вернуть</button></li>`).join('')}</ul>`:''}
    <div class="ph">Разнообразить</div><div class="small muted">Подставит ещё 4 блюда из других продуктов с близкими калориями.</div>
    <div class="btns"><button class="btn sm" data-a="varied">Разнообразить неделю</button><button class="btn ghost sm" data-a="wreset">Сбросить правки недели</button></div></section>`}
  h+=dayCard(sel);
  return h}
let prepTab=null;
function vPrep(){const cs=prepCycle(),ck=dkey(cs),M=prepModel(cs),dn=prepDone(ck),tk=dkey(appNow()),mon=wd(appNow())===0,pt=prepTab||(mon?'big':'eve');
  const nb=M.big.filter(t=>dn[t.id]).length;
  let h=`<header class="top"><h1>Заготовки</h1><div class="date">Неделя ${fmtDate(cs)} – ${fmtDate(addDays(cs,6))} · ${menuName(cs)}</div></header>
  <div class="seg two" role="tablist"><button class="${pt==='big'?'on':''}" data-a="ptab" data-v="big">Пн — большая</button><button class="${pt==='eve'?'on':''}" data-a="ptab" data-v="eve">Каждый вечер</button></div>`;
  if(pt==='big'){h+=planCard(M,ck);h+=`<section class="card"><div class="bh"><h3>Понедельник ${fmtDate(addDays(cs,-1))}, после GO!</h3><span class="small muted">${nb} из ${M.big.length}</span></div><div class="prog"><i style="width:${M.big.length?nb/M.big.length*100:0}%"></i></div>${M.big.filter(t=>!dn[t.id]).map(t=>prepTask(t,ck)).join('')||(M.big.length?'<p class="small muted">Всё сделано 🎉</p>':'<p class="small muted">На эту неделю заготавливать нечего.</p>')}${nb?`<details class="howd donebox" data-pid="_done" ${PDET._done?'open':''}><summary>Сделано · ${nb}</summary>${M.big.filter(t=>dn[t.id]).map(t=>prepTask(t,ck)).join('')}</details>`:''}</section>`;
    if(S.homeFor!==dkey(shopCycle())&&mon)h+=`<div class="card due small">Сначала «Что дома» в «Покупках» — тогда меню и заготовки будут точными. <button class="link" data-a="tab" data-v="shop">Открыть</button></div>`}
  else{h+=`<section class="card"><h3>Каждый вечер — пара минут</h3><div class="small muted">Взял из морозилки пакеты с завтрашним днём — и всё.</div></section><div class="evl">`;
    M.eve.forEach(x=>{const tt=dkey(x.d)===tk;h+=`<div class="pday ${tt?'today':''} ${x.d<pkey(tk)?'past':''}"><div class="dh">${DAYS[wd(x.d)]} ${x.d.getDate()} <small>вечер → на ${DAYS_ACC[wd(addDays(x.d,1))]}</small></div>${x.T.map(t=>prepTask(t,ck)).join('')||'<div class="small muted">Ничего — всё на завтра уже в холодильнике</div>'}</div>`});
    h+=`</div>`}
  return h}
function leftEntered(){return S.homeFor===dkey(shopCycle())}
function vToday(){
  const now=appNow(),tk=dkey(now),date=pkey(viewDate),isToday=viewDate===tk,cs=cycleStart(date);
  const plan=dayPlan(date),meals=plan.meals.slice().sort((a,b)=>tmin(a.time)-tmin(b.time)),done=m=>!!S.done[dk_(viewDate,m.slot)];
  const _ek=meals.filter(m=>done(m)).reduce((a,m)=>a+macros(m.items).k,0)+((S.extra||{})[viewDate]||[]).reduce((a,x)=>a+(x.k||0),0),_st=isToday?streak():0;
  let h=`<div class="tgrid"><div class="tc1"><header class="top thead"><div><h1>${isToday?'Сегодня':DAYS_FULL[wd(date)]}</h1><div class="date">${fmtDate(date)} · ${DTYPE[plan.type]} · ${menuName(cs)}</div>${_st>=2?`<div class="streak">🔥 ${_st} ${plural(_st,['день','дня','дней'])} подряд в норме</div>`:''}</div>${ring(_ek,NORM.k[1])}</header>`;
  const twd=wd(now),hr=new Date().getHours();
  if(isToday&&((twd===6&&hr>=18)||twd===0)&&leftEntered()&&!(S.reviewed||{})[dkey(shopCycle())])h+=`<div class="card due"><b>Шаг 2 — проверь меню на следующую неделю</b><div class="small muted">Не нравится блюдо или продукт — поменяй, список покупок пересчитается.</div><div class="btns"><button class="btn pri" data-a="gomenu">Открыть меню</button></div></div>`;
  if(isToday&&((twd===6&&hr>=18)||twd===0)&&!leftEntered())h+=`<div class="card due"><b>Шаг 1 — ${twd===6?'перед ужином внеси, что осталось дома':'перед закупкой внеси, что осталось дома'}</b><div class="small muted">Тогда в список попадёт только то, чего не хватает на новую неделю. Заодно проверь запасы: рис, протеин, масло, соль.</div><div class="btns"><button class="btn pri" data-a="goleft">Внести остатки</button></div></div>`;
  const dis=k=>!!(S.dismiss||{})[k+'|'+tk],skipB=k=>`<button class="btn sm ghost" data-a="dismiss" data-v="${k}">Пропустить</button>`; // «Пропустить» скрывает карточку на сегодня
  if(isToday&&twd===6&&backupAge()>30&&!dis('backup'))h+=`<div class="card due small"><b>Раз в месяц: сохрани копию данных</b><div class="btns"><button class="btn sm" data-a="bsave">Сохранить копию</button>${skipB('backup')}</div></div>`;
  if(isToday&&twd===4&&(S.cal||[]).length&&Math.round((appNow()-pkey(S.cal.slice().sort((a,b)=>a.d<b.d?-1:1).pop().d))/864e5)>=13&&!dis('cal'))h+=`<div class="card due small"><b>Сегодня замер калипером</b> — живот и бок.<div class="btns"><button class="btn sm" data-a="tab" data-v="weight">Записать</button>${skipB('cal')}</div></div>`;
  if(isToday&&(twd===1||twd===3||twd===5)&&!dis('lavka')&&dkey(cycleStart(appNow()))>='2026-10-13'){ // «утром в лавку» — 🕓-продукты, не купленные в GO!
    const cs=cycleStart(appNow()),ck=dkey(cs),C=S.chk[ck]||{},k=twd===1?0:twd===3?1:2,fl=nearWin(shopList(cs),!!(S.go||{})[ck])[k].filter(x=>!C[x.id]&&!C[x.key]).map(x=>x.n+' '+x.q+(x.days?' ('+x.days+')':''));
    if(fl.length)h+=`<div class="card due xcard"><button class="xcl" data-a="dismiss" data-v="lavka" aria-label="Закрыть список покупок">✕</button><b>Утром в лавку: свежее ${NEARWIN[k][1]}</b><ul class="freshlist">${fl.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="small muted">Галочки — во вкладке «Покупки».</div><div class="btns"><button class="btn ghost" data-a="dismiss" data-v="lavka">Купил</button></div></div>`}
  if(isToday&&!dis('fresh')){const fr={};meals.forEach(m=>{if(done(m)||(S.skip||{})[dk_(viewDate,m.slot)])return;m.items.forEach(it=>{if(PR[it.p]&&PR[it.p].daily)fr[it.p]=(fr[it.p]||0)+it.q})});
    const fl=Object.keys(fr).map(id=>cap(PR[id].s)+' '+r0(fr[id])+' '+PR[id].u);
    if(fl.length)h+=`<div class="card due xcard"><button class="xcl" data-a="dismiss" data-v="fresh" aria-label="Скрыть: купить свежее">✕</button><b>Купить свежее сегодня</b><ul class="freshlist">${fl.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="small muted">В закупку на неделю не входит — берёшь в день приготовления.</div><div class="btns"><button class="btn ghost" data-a="dismiss" data-v="fresh">Купил</button></div></div>`}
  if(isToday&&twd===0&&!dis('shopday')&&!boughtFor(dkey(shopCycle())))h+=`<div class="card due xcard"><button class="xcl" data-a="dismiss" data-v="shopday" aria-label="Скрыть: сегодня закупка">✕</button><b>Сегодня закупка</b><div class="small muted">На ${fmtDate(shopCycle())} – ${fmtDate(addDays(shopCycle(),6))}.</div><div class="btns"><button class="btn" data-a="tab" data-v="shop">Открыть список</button><button class="btn ghost" data-a="dismiss" data-v="shopday">Уже купил</button></div></div>`;
  if(isToday&&twd===4&&!S.w.some(x=>x.d===dkey(new Date()))&&!dis('weigh'))h+=`<div class="card due"><b>Пятница — взвешивание</b><div class="small muted">Утром натощак, до еды и воды.</div><div class="addrow" style="margin-top:8px"><input id="w-in" inputmode="decimal" placeholder="Вес, кг" aria-label="Вес, кг"><button class="btn pri" data-a="wsave">Записать</button></div><div class="btns">${skipB('weigh')}</div></div>`;
  if(isToday&&(twd===4||twd===5)&&S.w.some(x=>x.d>=dkey(addDays(new Date(),-(twd-4))))){const _W=weekSummary();if(!(S.dismiss||{})['wsum|'+dkey(_W.to)])h+=summaryCard(1)}
  h+=`<div class="weeknav"><button class="iconbtn" data-a="cyc" data-v="-7" aria-label="Прошлая неделя">‹</button><span class="lbl">${fmtDate(cs)} – ${fmtDate(addDays(cs,6))}${dkey(cs)===dkey(shopCycle())?' · следующая':''}</span><button class="iconbtn" data-a="cyc" data-v="7" aria-label="Следующая неделя">›</button></div><div class="strip">`;
  for(let i=0;i<7;i++){const d=addDays(cs,i),k=dkey(d);h+=`<button data-a="pick" data-v="${k}" class="${k===viewDate?'sel':''} ${k===tk?'today':''}"><b>${DAYS[wd(d)]}</b><span>${d.getDate()}</span></button>`}
  h+='</div>';
  const skipped=m=>!!(S.skip||{})[dk_(viewDate,m.slot)];
  const next=isToday?meals.find(m=>!done(m)&&!skipped(m)):null;
  if(next){const diff=tmin(next.time)-nowMin(),eta=diff>0?'через '+(diff>=60?Math.floor(diff/60)+' ч'+(diff%60?' ':''):'')+(diff%60?(diff%60)+' мин':''):diff>-30?'сейчас':'время прошло';
    h+=`<section class="hero"><div class="hh"><div class="when">${next.time}</div><div class="what">${SLOTS[next.slot]}${mealTag(next)}</div></div>${itemsList(next.items,1)}${phoBox(next)}${kbjuBox(next.items)}${medsBox(viewDate,next.slot)}<details class="howd"><summary>Как готовить</summary>${stepsList(next)}</details><div class="row"><span class="eta">${eta}</span><span class="hb"><button class="skipx hx" data-a="skip" data-s="${next.slot}" aria-label="Пропустил: ${SLOTS[next.slot]}">✕</button><button class="btn" data-a="eat" data-s="${next.slot}">Съел</button></span></div></section>`}
  else if(isToday)h+=`<div class="card"><b>Все приёмы на сегодня отмечены.</b></div>`;
  const extras=(S.extra||{})[viewDate]||[];
  {const e={k:0,p:0,f:0,c:0};meals.forEach(m=>{if(done(m)){const x=macros(m.items);['k','p','f','c'].forEach(k=>e[k]+=x[k])}});extras.forEach(x=>['k','p','f','c'].forEach(k=>e[k]+=x[k]||0));
   const cell=(k,l,cls)=>{const [lo,hi]=NORM[k],v=r0(e[k]),over=v>hi+(k==='k'?50:5);return `<div class="nt"><b class="${over?'over':''}">${v}</b><div class="nl">${l}</div><div class="nn">${lo}–${hi}</div><div class="nb"><i style="width:${Math.min(100,v/hi*100)}%;background:var(--${over?'warn':cls})"></i></div></div>`};
   h+=`<section class="card eatbox" aria-label="Съедено за день"><div class="eh">${isToday?'Съедено сегодня':'Съедено за день'}<span>«Съел» + вне плана</span></div><div class="ng">${cell('k','ккал','accent')}${cell('p','белки, г','p')}${cell('f','жиры, г','f')}${cell('c','углев., г','c')}</div></section>`}
  if(isToday){const pc=prepCycle(),M=prepModel(pc),ck=dkey(pc),dn=prepDone(ck),mon=wd(now)===0,T=mon?M.big:((M.eve.find(x=>dkey(x.d)===tk)||{}).T||[]),n=T.filter(t=>dn[t.id]).length;
    if(T.length)h+=`<section class="card prep"><div class="bh"><h3>${mon?'Большая заготовка после GO!':'Заготовки на вечер'}</h3><span class="small muted">${n} из ${T.length}</span></div><div class="prog"><i style="width:${n/T.length*100}%"></i></div>${T.map(t=>`<p class="task ${dn[t.id]?'muted':''}">${dn[t.id]?'✓ ':''}${esc(t.t)}${t.d&&!mon?` <span class="muted">— ${esc(t.d)}</span>`:''}</p>`).join('')}<div class="btns"><button class="btn sm" data-a="tab" data-v="prep">Открыть «Заготовки» →</button></div></section>`}
  let tot={k:0,p:0,f:0,c:0};
  h+=`</div><div class="tc2"><div class="h2c"><h2>План дня</h2><button class="btn sm eatbtn" data-a="eatopen">＋ Съел</button>${S.grams?`<button class="ckbtn ${S.cooked?'on':''}" data-a="cooked" aria-pressed="${!!S.cooked}" aria-label="Вес в готовом виде" title="Вес в готовом виде">${ICONS.pot}</button>`:''}</div><ul class="tl">`;
  // еда вне плана, добавленная через «+» у приёма, показывается внутри этого приёма
  const slotsOn=new Set(meals.map(m=>m.slot)),xin=x=>x.s&&slotsOn.has(x.s);
  const ents=meals.map(m=>({t:tmin(m.time),m})).concat(extras.filter(x=>!xin(x)).map(x=>({t:tmin(x.t),x}))).sort((a,b)=>a.t-b.t);
  const kcol=k=>`<span class="mk">${r0(k)}<small> ккал</small></span>`,gap='<span class="skipx gap" aria-hidden="true"></span>';
  const addb=m=>'';const addb_old=m=>`<button class="addx" data-a="xopen" data-s="${m.slot}" aria-label="Съел вне плана: ${SLOTS[m.slot]}" aria-expanded="${xOpen===m.slot}">+</button>`;
  const xrows=m=>xrows0(m)+medsBox(viewDate,m.slot);
  const xrows0=m=>{const xs=extras.filter(x=>x.s===m.slot);return (xs.length?`<ul class="xl">${xs.map(x=>`<li><span class="grow">${esc(x.n)}</span><span class="xk">+${r0(x.k||0)} ккал</span><button class="xdel" data-a="xdel" data-id="${x.id}" aria-label="Удалить: ${esc(x.n)}">✕</button></li>`).join('')}</ul>`:'')};
  const walk=m=>plan.type==='W'&&m.slot==='snack'?`</ul><div class="walk"><b>Ходьба 45–60 мин.</b> Пульс 110–130. До ужина (закончить до 22:00) или через 1–1,5 ч после него.</div><ul class="tl">`:'';
  ents.forEach(en=>{
    if(en.x){const x=en.x;
      h+=`<li class="extra mini"><div class="mh"><span class="t">${x.t}</span><span class="name">${esc(x.n)} <small class="mut">вне плана</small></span>${kcol(x.k||0)}${gap}<button class="check xc" data-a="xdel" data-id="${x.id}" aria-label="Удалить: ${esc(x.n)}">✕</button></div></li>`;return}
    const m=en.m,e=done(m),mm=macros(m.items),key=viewDate+'|'+m.slot,sk=skipped(m);if(!sk)['k','p','f','c'].forEach(k=>tot[k]+=mm[k]);
    const chk=`<button class="check ${popKey===key?'pop':''}" data-a="eat" data-s="${m.slot}" aria-pressed="${e}" aria-label="${e?'Снять отметку':'Съел'}: ${SLOTS[m.slot]}">${e?'✓':''}</button>`;
    const skb=`<button class="skipx" data-a="skip" data-s="${m.slot}" aria-pressed="${sk}" aria-label="${sk?'Отменить пропуск':'Пропустил'}: ${SLOTS[m.slot]}">✕</button>`;
    // все приёмы свёрнуты, нажатие на название раскрывает
    if(!openDone.has(key)){h+=`<li class="${e?'eaten':''} ${sk?'skipped':''} ${next===m?'next':''} mini"><div class="mh"><span class="t">${m.time}</span>${addb(m)}<button class="name nlink" data-a="xpand" data-v="${key}" aria-expanded="false">${SLOTS[m.slot]}${sk?' <small>пропущен</small>':''}${mealTag(m)}</button>${kcol(mm.k)}${e?gap:skb}${chk}</div>${xrows(m)}</li>`+walk(m);return}
    const edl=`<div class="mact"><button class="link" data-a="editopen" data-d="${viewDate}" data-s="${m.slot}">${editOpen===key?'Скрыть':'Изменить'}</button>${m.edited?` <span class="muted">· граммы изменены</span> <button class="link" data-a="editundo" data-d="${viewDate}" data-s="${m.slot}">вернуть</button>`:m.swap||m.wswap||m.rec||m.dswap?' <span class="muted">· изменено</span>':''}</div>${editOpen===key?mealPanel(viewDate,m):''}`;
    h+=`<li class="${e?'eaten':''} ${sk?'skipped':''} ${next===m?'next':''}"><div class="mh"><span class="t">${m.time}</span>${addb(m)}<button class="name nlink" data-a="xpand" data-v="${key}" aria-expanded="true">${SLOTS[m.slot]}${sk?' <small>пропущен</small>':''}${mealTag(m)}</button>${kcol(mm.k)}${e?gap:skb}${chk}</div>${xrows(m)}${qtyList(m,viewDate)}${phoBox(m)}${edl}${stepsList(m)}${chips(mm)}</li>`+walk(m)});
  h+=`</ul><div class="daytot">За день по плану: ${r0(tot.k)} ккал · Б ${r0(tot.p)} · Ж ${r0(tot.f)} · У ${r0(tot.c)}</div>`;
  h+='</div></div>';
  return h;
}
function stepOf(p){return p.u==='шт'||p===PR.creatine?1:[PR.oil,PR.nuts,PR.protein].includes(p)?5:10}
// продукты приёма с кнопками − и + : граммы меняются сразу, без «Сохранить»
function qtyList(m,dk){const D=`data-d="${dk}" data-s="${m.slot}"`;
  return `<ul class="il ql">${m.items.map((i,n)=>{const p=PR[i.p];return `<li><span class="grow">${esc(cap(p.s))}${itemMac(i)}</span><span class="qv"><button class="qb" data-a="qadj" ${D} data-i="${n}" data-v="-1" aria-label="Меньше: ${esc(p.s)}">−</button><b>${esc(qtyText(i))}${cookedTxt(i)}</b><button class="qb" data-a="qadj" ${D} data-i="${n}" data-v="1" aria-label="Больше: ${esc(p.s)}">+</button></span></li>`}).join('')}</ul>`}
function editBox(m,dk){dk=dk||viewDate;
  if(!ED||ED.key!==dk+'|'+m.slot)ED={key:dk+'|'+m.slot,items:m.items.map(i=>[i.p,i.q])};
  const opts=Object.keys(PR).filter(id=>PR[id].k&&!ED.items.some(x=>x[0]===id));
  const mm=macros(ED.items.map(([p,q])=>({p,q})));
  return `<div class="edbox"><ul class="list">${ED.items.map(([p,q],i)=>{const pr=PR[p];return `<li class="lrow"><div class="grow"><div class="nm">${esc(cap(pr.s))}</div><div class="sub">${pr.u==='шт'?'штук':'граммов'}${pr.u==='г'&&!S.grams&&pr.m?' · ≈ '+fmtMeasure(q/pr.mg,pr.m):''}</div></div><div class="qty"><button data-a="edq" data-d="${dk}" data-i="${i}" data-v="-1" aria-label="Меньше">−</button>${pr.u==='шт'?`<b>${q}</b>`:`<input class="gin" type="number" inputmode="numeric" min="0" step="${stepOf(pr)}" data-in="edg" data-i="${i}" value="${q}" aria-label="${esc(pr.s)}, граммов">`}<button data-a="edq" data-d="${dk}" data-i="${i}" data-v="1" aria-label="Больше">+</button></div></li>`}).join('')}</ul>
  <div class="field" style="margin-top:6px"><label for="edadd">Добавить продукт</label><select id="edadd" data-in="edadd"><option value="">— выбрать —</option>${opts.map(id=>`<option value="${id}">${esc(cap(PR[id].s))}</option>`).join('')}</select></div>
  <div class="small muted">Станет: ${r0(mm.k)} ккал · Б ${r0(mm.p)} · Ж ${r0(mm.f)} · У ${r0(mm.c)}</div>
  <div class="btns"><button class="btn pri sm" data-a="edsave" data-d="${dk}" data-s="${m.slot}">Сохранить граммы</button></div></div>`}
function mealPanel(dk,m){
  const cs=cycleStart(pkey(dk)),main=m.items.find(i=>SWAPP.includes(i.p)),base=macros(m.items).k,D=`data-d="${dk}" data-s="${m.slot}"`;
  let h=`<div class="mpanel">`;
  const recs=RECIPES.filter(r=>r[2].includes(m.slot)).sort((a,b)=>tasteRank('d:'+a[0])-tasteRank('d:'+b[0]));
  if(recs.length)h+=`<div class="ph">Блюдо</div><select data-in="recsel" ${D} aria-label="Блюдо"><option value="">По плану${m.dish&&!m.rec?': '+esc(RECBY[m.dish][1]):''}${m.rec?'':' ✓'}</option>${recs.map(r=>{const d=r0(macros(r[3].map(([p,q])=>({p,q}))).k-base);return `<option value="${r[0]}" ${m.rec===r[0]?'selected':''}>${tasteMark('d:'+r[0])}${esc(r[1])} (${d>0?'+':''}${d} ккал)</option>`}).join('')}</select>`;
  if(!m.rec&&main&&METHODS[main.p])h+=`<div class="ph">Как приготовить ${esc(PR[main.p].s)}</div><div class="picks">${METHODS[main.p].map(([id,l])=>`<button class="pick ${(m.meth||'pan')===id?'on':''}" data-a="meth" ${D} data-v="${id}">${esc(l)}</button>`).join('')}</div>`;
  if(!m.rec&&main){h+=`<div class="ph">Белок ${m.swap?`<span class="muted">· было: ${esc(PR[m.swap.from].s)}</span> <button class="link" data-a="swapundo" ${D}>вернуть</button>`:m.wswap?`<span class="muted">· на неделю вместо: ${esc(PR[m.wswap.from].s)}</span> <button class="link" data-a="wswapundo" data-d="${dk}" data-v="${m.wswap.from}">вернуть</button>`:''}</div>
    <div class="picks"><button class="pick all ${swapAll?'on':''}" data-a="swapall" aria-pressed="${swapAll}">${swapAll?'☑':'☐'} На всю неделю</button>${SWAPP.filter(id=>id!==main.p&&id!=='thigh').sort((a,b)=>tasteRank('p:'+a)-tasteRank('p:'+b)).map(id=>{const d=r0(macros(m.items.map(i=>i===main?{p:id,q:swapQ(i.p,i.q,id)}:i)).k-base);return `<button class="pick" data-a="swapdo" ${D} data-v="${id}">${tasteMark('p:'+id)}${esc(cap(PR[id].s))} <small>${d>0?'+':''}${d}</small></button>`}).join('')}</div>`}
  if(['lunch','dinner','late'].includes(m.slot)){const days=[0,1,2,3,4,5,6].map(i=>addDays(cs,i)).filter(d=>dkey(d)!==dk);
    h+=`<div class="ph">Поменять ${SLOTS[m.slot].toLowerCase()} с другим днём${m.dswap?` <span class="muted">· взят из ${DAYS[wd(pkey(m.dswap))]}</span> <button class="link" data-a="dswap" ${D} data-v="">вернуть</button>`:''}</div><div class="picks">${days.map(d=>`<button class="pick" data-a="dswap" ${D} data-v="${dkey(d)}">${DAYS[wd(d)]} ${d.getDate()}</button>`).join('')}</div>`}
  h+=`<div class="ph">Продукты и граммы${m.edited?` <span class="muted">· изменено</span> <button class="link" data-a="editundo" ${D}>вернуть</button>`:''}</div>${editBox(m,dk)}</div>`;
  return h}
function mealTag(m){if(m.items.some(i=>i.p==='phobo'))return '<div class="rtag cafe">В кафе</div>';const r=m.rec||m.dish;return r?`<div class="rtag">${esc(RECBY[r][1])}</div>`:m.meth&&m.meth!=='pan'?(()=>{const main=m.items.find(i=>METHODS[i.p]);const mt=main&&METHODS[main.p].find(x=>x[0]===m.meth);return mt?`<div class="rtag">${esc(cap(PR[main.p].s))}: ${esc(mt[1].toLowerCase())}</div>`:''})():''}
function boughtFor(dk){const cs=cycleStart(pkey(dk));if(cs<=cycleStart(appNow()))return true;return Object.keys((S.chk||{})[dkey(cs)]||{}).length>=3}
// спрашиваем только про будущую неделю, если в магазине уже отмечено ≥ 3 покупок; текущую неделю меняем без вопросов
function guard(dk){const cs=cycleStart(pkey(dk));if(cs<=cycleStart(appNow()))return true;return !boughtFor(dk)||confirm('Продукты на эту неделю уже куплены. Всё равно изменить?')}
// 5.9: съел из продуктов дома → в день попадают ккал и Б/Ж/У по весу, а продукт списывается с «Дома»
function prodPick(){const ck=dkey(shopCycle()),ck0=dkey(cycleStart(appNow())),have=new Set(),add=B=>Object.keys(B||{}).forEach(id=>{if(PR[id]&&!PR[id].bulk)have.add(id)});
  add(S.left[ck]);add(S.left[ck0]);add(S.pantry);add(S.chk[ck]);
  const sec=Object.fromEntries(SECS.map(([k,t],i)=>[k,i])),nm=id=>PR[id].custom?PR[id].n:cap(PR[id].s),opt=id=>`<option value="${id}" ${X.pid===id?'selected':''}>${esc(nm(id))} · ${PR[id].u}</option>`,
    ids=Object.keys(PR).filter(id=>!PR[id].bulk&&id!=='veg').sort((a,b)=>(sec[PR[a].sec]||0)-(sec[PR[b].sec]||0)||nm(a).localeCompare(nm(b),'ru'));
  const nmq=(id,q)=>nm(id)+' '+String(q).replace('.',',')+' '+PR[id].u;
  const rows=(X.items||[]).map((it,i)=>{const hv=homeNow(it.id),over=hv!=null&&it.q>hv+0.01,u=PR[it.id].u;
    const st=hv==null?'<span class="muted">дома не записано</span>':over?`<span class="xwarn">дома только ${r0(hv)} ${u}</span>`:`<span class="muted">дома ${r0(hv)} → останется ${r0(hv-it.q)} ${u}</span>`;
    return `<div class="xit"><span class="grow">${esc(nmq(it.id,it.q))}<br><small>${st}</small></span><button class="link" data-a="xitdel" data-i="${i}" aria-label="Убрать">✕</button></div>`}).join('');
  return `${rows}<div class="xrow"><select data-in="xprod" aria-label="Продукт из дома"><option value="">Продукт из дома ▾</option><optgroup label="Есть дома">${ids.filter(id=>have.has(id)).map(opt).join('')}</optgroup><optgroup label="Остальные">${ids.filter(id=>!have.has(id)).map(opt).join('')}</optgroup></select><input id="xpq" class="xkc" inputmode="decimal" data-in="xpq" value="${esc(X.pq||'')}" placeholder="${X.pid&&PR[X.pid]?PR[X.pid].u:'г / шт'}" aria-label="Сколько съел"></div><div id="xhint">${xHint()}</div><button class="btn sm" data-a="xadd">+ ещё продукт</button>`}
function xHint(){const hv=X.pid?homeNow(X.pid):null,q=parseNum(X.pq),cur=X.pid&&PR[X.pid]&&q>0,over=cur&&hv!=null&&q>hv+0.01;
  return X.pid&&PR[X.pid]?(hv==null?'<div class="small muted">Этого продукта нет в «Что дома» — спишется из купленного.</div>':`<div class="small ${over?'xwarn':'muted'}">${over?'Дома только':'Дома'} ${r0(hv)} ${PR[X.pid].u}${cur&&!over?' → останется '+r0(hv-q)+' '+PR[X.pid].u:''}</div>`):''}
function xHintUpd(){const el=document.getElementById('xhint');if(el)el.innerHTML=xHint()}
function homeNow(id){const c=[homeEntry(id,dkey(shopCycle())),homeEntry(id,dkey(cycleStart(appNow())))].filter(Boolean).sort((a,b)=>b.at-a.at)[0];if(!c)return null;return Math.max(0,c.q-(useAfter(c.at,new Date())[id]||0))}
function xList(){const L=(X.items||[]).slice(),q=parseNum(X.pq);if(X.pid&&PR[X.pid]&&q>0)L.push({id:X.pid,q});return L}
function fillFromProduct(){const L=xList();if(!L.length)return;const m=macros(L.map(i=>({p:i.id,q:i.q}))),nm=id=>PR[id].custom?PR[id].n:cap(PR[id].s);
  Object.assign(X,{n:L.map(i=>nm(i.id)+' '+String(i.q).replace('.',',')+' '+PR[i.id].u).join(' + '),k:String(r0(m.k)),p:String(Math.round(m.p*10)/10),f:String(Math.round(m.f*10)/10),c:String(Math.round(m.c*10)/10),por:'1'});X.auto=1;X.line='';
  [['xn','n'],['xk','k'],['xp','p'],['xf','f'],['xc','c'],['xpor','por']].forEach(([i,k])=>{const el=document.getElementById(i);if(el)el.value=X[k]})}
// ===== 5.21 «Ещё → Мои продукты»: список, правка КБЖУ, удаление =====
let MF=null,mfQ='';
function mfListHtml(){const my=S.myfoods||[],q=xnorm(mfQ);
  const rows=my.map((e,i)=>({e,i})).filter(x=>!q||xnorm(x.e[0]).includes(q)).map(({e,i})=>{const x=fd(e);return `<li><div class="grow"><div class="nm">${esc(x.n)}</div><div class="sub">${fdUnit(x.u)}: ${r0(x.k)} ккал · Б ${r1(x.p)} · Ж ${r1(x.f)} · У ${r1(x.c)}${x.cnt?` · ${x.cnt} раз`:''}</div></div><button class="btn sm" data-a="mfedit" data-i="${i}" aria-label="Изменить: ${esc(x.n)}">✎</button></li>`}).join('');
  return `<div class="small muted" style="margin-bottom:6px">Сюда сами попадают продукты, которые ты вносишь через «＋ Съел» на экране «Сегодня». Здесь можно поправить КБЖУ и название.</div>
  ${my.length>6?`<div class="field"><input id="mfq" data-in="mfq" value="${esc(mfQ)}" placeholder="Поиск по списку" aria-label="Поиск по списку"></div>`:''}
  ${rows?`<ul class="list" id="mflist">${rows}</ul>`:'<div class="small muted">Пока пусто. Внеси что-нибудь через «＋ Съел» — продукт появится здесь.</div>'}
  <div class="btns"><button class="btn sm" data-a="mfnew">+ Новый продукт</button></div>`}
function mfHtml(){if(!MF||tab!=='weight')return '';const u=MF.u;
  return `<div class="shbg" data-a="mfclose"></div><section class="shp" role="dialog" aria-label="Продукт"><div class="bh"><h3>${MF.i>=0?'Изменить продукт':'Новый продукт'}</h3><button class="xcl" data-a="mfclose" aria-label="Закрыть">✕</button></div>
  <div class="field"><label for="mfn">Название</label><input id="mfn" data-in="mf" data-k="n" value="${esc(MF.n)}"></div>
  <div class="field"><label for="mfu">Как считать</label><select id="mfu" data-in="mf" data-k="u"><option value="г" ${u==='г'?'selected':''}>В граммах (значения на 100 г)</option><option value="шт" ${u==='шт'?'selected':''}>В штуках (значения на 1 шт)</option><option value="порц" ${u==='порц'?'selected':''}>Порциями (значения на 1 порцию)</option></select></div>
  <div class="small muted" style="margin-top:6px">КБЖУ ${fdUnit(u)}</div>
  <div class="frg">${[['k','Ккал'],['p','Белки'],['f','Жиры'],['c','Углев.']].map(([k,l])=>`<div class="field"><label for="mf${k}">${l}</label><input id="mf${k}" inputmode="decimal" data-in="mf" data-k="${k}" value="${esc(MF[k])}"></div>`).join('')}</div>
  <div class="btns" style="margin-top:12px"><button class="btn pri" data-a="mfsave">Сохранить</button><button class="btn ghost" data-a="mfclose">Отмена</button>${MF.i>=0?'<button class="btn ghost" data-a="mfdel">Удалить</button>':''}</div></section>`}
function eatList(){const q=String(X.eq||'').trim(),all=xAll(),my=(S.myfoods||[]).length;
  let ids=q.length>=3?xFind(q):q?all.map((e,i)=>i).filter(i=>xnorm(all[i][0]).includes(xnorm(q))):all.map((e,i)=>i).slice(0,my?8:6);
  ids=ids.slice(0,8);if(!ids.length)return q?'<div class="small muted">Такого нет — впиши КБЖУ ниже в «подробнее» или нажми «Спросить Claude».</div>':'';
  return `<div class="picks">${ids.map(i=>{const e=all[i],q0=fdQ(e),m=fdMac(e,q0);return `<button class="pick ${X.sel===i?'on':''}" data-a="efood" data-i="${i}">${esc(fd(e).n)} <small>${r0(m.k)} ккал</small></button>`}).join('')}</div>`}
function eatPick(){const e=X.sel!=null?xAll()[X.sel]:null;
  return `<div class="xrow"><input id="eq" data-in="eq" value="${esc(X.eq||'')}" placeholder="Найти продукт: манго, круассан…" aria-label="Найти продукт"><button class="btn pri sm" data-a="xmic" aria-label="Продиктовать">🎤</button></div><div id="elist">${eatList()}</div>
  ${e?`<div class="xrow"><input id="egq" class="xkc" inputmode="decimal" data-in="egq" value="${esc(X.gq||'')}" aria-label="Сколько"><span class="grow small muted" style="align-self:center">${fd(e).u==='г'?'грамм':fd(e).u==='шт'?'штук':'порций'} · <span id="eres">${eRes(e)}</span></span></div>`:''}`}
function eRes(e){const q=parseNum(X.gq),m=fdMac(e,q>0?q:0);return `${r0(m.k)} ккал · Б ${r0(m.p)} · Ж ${r0(m.f)} · У ${r0(m.c)}`}
function eFill(){const e=X.sel!=null?xAll()[X.sel]:null;if(!e)return;const q=parseNum(X.gq),m=fdMac(e,q>0?q:0);
  Object.assign(X,{n:q>0?fdName(e,q):fd(e).n,k:String(r0(m.k)),p:String(r0(m.p)),f:String(r0(m.f)),c:String(r0(m.c)),por:'1',fromList:1,auto:1});
  [['xn','n'],['xk','k'],['xp','p'],['xf','f'],['xc','c'],['xpor','por']].forEach(([id,f])=>{const el=document.getElementById(id);if(el)el.value=X[f]});
  const r=document.getElementById('eres');if(r)r.textContent=eRes(e)}
function xForm(m){
  return `<section class="xf xfc" aria-label="Съел вне плана: ${SLOTS[m.slot]}">
  <div class="picks xwhere"><button class="pick ${X.where==='out'?'on':''}" data-a="xwhere" data-v="out">Мои продукты</button><button class="pick ${X.where!=='out'?'on':''}" data-a="xwhere" data-v="home">Из продуктов дома</button></div>
  ${X.where==='out'?eatPick():prodPick()}
  <div class="xrow"><input id="xn" data-in="xf" data-k="n" value="${esc(X.n)}" placeholder="Что съел (напиши или скажи)" aria-label="Что съел"><input id="xk" class="xkc" inputmode="decimal" data-in="xf" data-k="k" value="${esc(X.k)}" placeholder="ккал" aria-label="Ккал"><button class="btn pri sm" data-a="xsave">OK</button></div>
  <div class="picks"><button class="pick" data-a="xask">Спросить Claude про новый продукт</button></div>
  <details id="xmore" ${X.more?'open':''}><summary class="small muted">подробнее и новый продукт</summary>
  <div class="g4">${[['p','Белки'],['f','Жиры'],['c','Углев.'],['por','Порций']].map(([k,l])=>`<div class="field"><label for="x${k}">${l}</label><input id="x${k}" inputmode="decimal" data-in="xf" data-k="${k}" value="${esc(X[k])}"></div>`).join('')}</div>
  <div class="field"><label for="xl">Строка от Claude</label><textarea id="xl" rows="2" data-in="xf" data-k="line" placeholder="РАЦИОН: Phở bò | 450 | 25 | 10 | 60">${esc(X.line)}</textarea></div>
  ${navigator.clipboard&&navigator.clipboard.readText?'<button class="link small" data-a="xclip">Вставить из буфера</button>':''}</details></section>`;
}
const REM=[['Протеин до тренировки','09:30',[0,1,3,4],'Пн, Вт, Чт, Пт',0],['Завтрак','11:30',[0,1,3,4],'Пн, Вт, Чт, Пт',1],['Завтрак','10:00',[2,5,6],'Ср, Сб, Вс',1],['Обед','15:00',[0,1,3,4],'Пн, Вт, Чт, Пт',1],['Обед','14:30',[2,5,6],'Ср, Сб, Вс',1],['Перекус','18:30',[0,1,2,3,4,5,6],'каждый день',0],['Ужин','22:30',[0,1,2,3,4,5,6],'каждый день',1]];
function weekSummary(){
  const end=addDays(appNow(),-1),days=[];let cnt=0,ok=0,sk=0,sp=0;
  for(let i=6;i>=0;i--){const d=addDays(end,-i),k=dkey(d),pl=dayPlan(d).meals,ex=(S.extra||{})[k]||[],dn=pl.filter(m=>S.done[dk_(k,m.slot)]),skn=pl.filter(m=>(S.skip||{})[dk_(k,m.slot)]).length;
    const e={k:0,p:0};dn.forEach(m=>{const x=macros(m.items);e.k+=x.k;e.p+=x.p});ex.forEach(x=>{e.k+=x.k||0;e.p+=x.p||0});
    const full=dn.length+skn>=pl.length-1||(dn.length>=3&&ex.length>0);
    if(full){cnt++;sk+=e.k;sp+=e.p;const inN=e.k>=NORM.k[0]-100&&e.k<=NORM.k[1]+100&&e.p>=NORM.p[0]-10;if(inN)ok++}
    days.push({d,k:r0(e.k),p:r0(e.p),full,marks:dn.length+ex.length})}
  const ws=S.w.slice().sort((a,b)=>a.d<b.d?-1:1),l=ws[ws.length-1],p=ws.filter(x=>l&&x.d<=dkey(addDays(pkey(l.d),-6))).pop();
  return {days,cnt,ok,avgK:cnt?r0(sk/cnt):0,avgP:cnt?r0(sp/cnt):0,from:addDays(end,-6),to:end,w:l,wp:p}}
function dayOk(d){const k=dkey(d),pl=dayPlan(d).meals,ex=(S.extra||{})[k]||[],dn=pl.filter(m=>S.done[dk_(k,m.slot)]),skn=pl.filter(m=>(S.skip||{})[dk_(k,m.slot)]).length;
  let kc=0,p=0;dn.forEach(m=>{const x=macros(m.items);kc+=x.k;p+=x.p});ex.forEach(x=>{kc+=x.k||0;p+=x.p||0});
  const full=dn.length+skn>=pl.length-1||(dn.length>=3&&ex.length>0);return full&&kc>=NORM.k[0]-100&&kc<=NORM.k[1]+100&&p>=NORM.p[0]-10}
function streak(){let n=0,d=pkey(dkey(appNow()));if(dayOk(d))n++;d=addDays(d,-1);for(let i=0;i<118;i++){if(!dayOk(d))break;n++;d=addDays(d,-1)}return n}
function ring(v,max){const r=22,c=2*Math.PI*r,f=Math.min(1,v/max),over=v>max;return `<div class="ring" role="img" aria-label="Съедено ${r0(v)} из ${max} ккал"><svg viewBox="0 0 56 56" width="56" height="56"><circle cx="28" cy="28" r="${r}" class="rb"/><circle cx="28" cy="28" r="${r}" class="rf ${over?'over':''}" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 28 28)"/></svg><span><b>${r0(v)}</b>ккал</span></div>`}
function summaryCard(x){const W=weekSummary();
  return `<section class="card sum${x?' xcard':''}">${x?`<button class="xcl" data-a="wsumx" data-v="${dkey(W.to)}" aria-label="Закрыть итог недели">✕</button>`:''}<h3>Итог недели</h3><div class="small muted">${fmtDate(W.from)} – ${fmtDate(W.to)} · считаются дни, где отмечены почти все приёмы</div>
  <div class="sg"><div><b>${W.cnt}</b><span>из 7 дней отмечено</span></div><div><b>${W.ok}</b><span>в норме</span></div><div><b>${W.avgK||'—'}</b><span>ккал в среднем</span></div><div><b>${W.avgP||'—'}</b><span>белок, г в среднем</span></div></div>
  <div class="bars">${W.days.map(x=>`<div class="bc"><i style="height:${x.full?Math.min(100,x.k/2200*100):4}%;background:var(--${!x.full?'line':x.k>=NORM.k[0]-100&&x.k<=NORM.k[1]+100?'accent':'f'})"></i><span>${DAYS[wd(x.d)]}</span></div>`).join('')}</div>
  <ul class="notes">${W.w?`<li>Вес: ${kg(W.w.w)} кг${W.wp?` (неделю назад ${kg(W.wp.w)}, ${W.w.w-W.wp.w>0?'+':''}${kg(W.w.w-W.wp.w)} кг)`:''}</li>`:'<li>Вес ещё не записан</li>'}
  ${W.cnt<4?'<li>Отмечай приёмы кнопкой «Съел» — тогда итог будет точнее</li>':W.avgP&&W.avgP<NORM.p[0]-10?'<li>Белка меньше нормы — не пропускай перекус с протеином</li>':W.avgK>NORM.k[1]+100?'<li>Калорий больше нормы — посмотри на еду вне плана</li>':'<li>Неделя близка к плану</li>'}</ul></section>`}
const SLOTW={pre:'предтрен',bf:'завтрак',lunch:'обед',snack:'перекус',dinner:'ужин',late:'поздн'};
function parseLines(t){const out=[];String(t||'').split(/\r?\n/).forEach(line=>{const m=line.replace(/[`*]/g,'').match(/РАЦИОН(-ПЛАН)?\s*:\s*(.+)$/i);if(!m)return;
  if(m[1]){const w=m[2].toLowerCase();const sl=Object.keys(SLOTW).find(k=>w.includes(SLOTW[k]));if(sl)out.push({plan:sl});return}
  const p=m[2].split('|').map(x=>x.trim()),n=v=>Math.max(0,Math.round(parseNum(String(v||'').replace(/[^\d.,]/g,''))));
  const e={n:p[0].slice(0,80),k:n(p[1]),p:n(p[2]),f:n(p[3]),c:n(p[4])};p.slice(5).forEach(x=>{if(/^\d{1,2}:\d{2}$/.test(x))e.t=x.padStart(5,'0')});if(e.n&&e.k)out.push(e)});
  if(!out.length){const e=parseFree(t);if(e)out.push(e)}
  return out}
// свободный текст от Claude: «Салат с тунцом… Б ~41 г | Ж ~32 г | У ~5 г | ~470 ккал» — порядок и знаки «~» любые
function parseFree(t){const s=String(t||'').replace(/[`*_]/g,''),num=re=>{const m=s.match(re);return m?Math.round(parseNum(m[1])):0};
  const N='~?\\s*≈?\\s*(\\d+(?:[.,]\\d+)?)';
  const k=num(new RegExp(N+'\\s*(?:ккал|kcal)','i'))||num(new RegExp('(?:ккал|калори\\S*|kcal)\\s*[:=—-]?\\s*'+N,'i'));if(!k)return null;
  const mac=w=>num(new RegExp('(?:^|[^А-Яа-яЁё])'+w+'\\s*[:=—-]?\\s*'+N,'i'))||num(new RegExp(N+'\\s*г?\\s*'+w+'(?![а-яё])','i'));
  const line=s.split(/\r?\n/).map(x=>x.trim()).find(x=>/[А-Яа-яЁёA-Za-z]{3}/.test(x)&&!/ккал|kcal/i.test(x)&&!/^(?:Б|Ж|У)\s*[~≈:\d]/.test(x))||(s.trim().split(/\r?\n/)[0].split(/\s+[—–-]\s+|\s*[:|(~≈]|,?\s*(?:примерно|около)?\s*\d/)[0].trim())||'Еда вне плана';
  const tm=s.match(/\b(\d{1,2}:\d{2})\b/);
  return {n:line.replace(/\s*\([^)]*\)\s*$/,'').replace(/^РАЦИОН\s*:\s*/i,'').slice(0,80),k,p:mac('Б(?:елк\\S*)?'),f:mac('Ж(?:ир\\S*)?'),c:mac('У(?:глев\\S*)?'),t:tm?tm[1].padStart(5,'0'):undefined}}
// вставил строку — поля формы заполняются сами, их можно поправить перед «OK»
function fillFromLine(){const L=parseLines(X.line);if(L.length!==1||L[0].plan)return false;const e=L[0];Object.assign(X,{n:e.n,k:String(e.k),p:String(e.p||''),f:String(e.f||''),c:String(e.c||''),por:'1'});if(e.t)X.t=e.t;X.auto=1;
  [['xn','n'],['xk','k'],['xp','p'],['xf','f'],['xc','c'],['xpor','por']].forEach(([id,f])=>{const el=document.getElementById(id);if(el)el.value=X[f]});return true}
/* ===== «Что дома» голосом или строкой ДОМА: от Claude ===== */
// порядок важен: сначала более точные названия
const HOME_WORDS=[['kimchi',/кимч/],['pbutter',/арахисов\S* паст/],['tunao',/тун(ец|ц)\S*.{0,12}масл/],['tunaw',/тун(ец|ц)/],['sardine',/сардин/],['corncan',/кукуруз\S*.{0,12}(банк|консерв)|(банк|консерв)\S*.{0,12}кукуруз/],['corn',/кукуруз|почат/],
 ['glassnoodle',/стеклян|миен|фунчоз/],['eggnoodle',/яичн\S* лапш/],['ramen_ch',/чачар|chacha/],['ramen_o',/otoki|отоки|тыонг|tuong|tương/],['ramen_j',/jjajang|джаджан|чер\S* соев|чёр\S* соев/],['ramen_c',/сырн\S* лапш|лапш\S* сырн|cheesy|чиз/],['ramen_b',/buldak|булдак|бульдак|хабанеро|остр\S* лапш/],['ricenoodle',/лапш|фо\b/],['oats',/овсян|овес|овёс|геркулес/],['rice',/(^|[^а-я])рис(а|у|ом)?([^а-я]|$)/],
 ['thigh',/бедр|бёдр/],['chicken',/кур(иц|ин|ятин)|грудк|филе/],['mince',/фарш/],['beef',/говя/],['pork',/свин/],['shrimp',/кревет/],['squid',/кальмар/],['fish',/рыб|тилапи|пангасиус|баса|basa/],
 ['tofu',/тофу/],['egg',/яйц|яиц|яичк/],['yogurt',/йогурт/],['milk',/молок/],['protein',/протеин/],['creatine',/креатин/],['nuts',/орех|кешью|арахис/],
 ['oil',/оливк\S* масл|масл\S* оливк|оливков/],['oilveg',/масл/],['salt',/(^|[^а-я])сол[ьи]/],['spice',/специ|приправ|куркум|паприк/],['garlic',/чеснок|лайм|лимон/],
 ['sweet',/батат/],['potato',/картош|картоф/],['pumpkin',/тыкв/],['bread',/багет|хлеб|бань ?ми/],['broccoli',/брок+ол/],['cabbage',/капуст/],['carrot',/морков/],['zucchini',/кабач|цукин/],['jackfruit',/джекфрут/],['roseapple',/розов\S* яблок/],['greens',/шпинат|муонг|зелен/],
 ['beans',/фасол/],['bokchoy',/бок.?чой|бокчой/],['onion',/(^|[^а-я])лук/],['bellpep',/перец|перц/],['tomato',/помидор|томат/],['cucumber',/огур/],['mushroom',/гриб/],
 ['banana',/банан/],['apple',/яблок/],['mango',/манго/],['papaya',/папай/],['pineapple',/ананас/],['dragon',/дракон|питахай/],['watermelon',/арбуз/],['orange',/апельсин/],['veg',/овощ/]];
const NUMW={'один':1,'одна':1,'одно':1,'два':2,'две':2,'три':3,'четыре':4,'пять':5,'шесть':6,'семь':7,'восемь':8,'девять':9,'десять':10,'одиннадцать':11,'двенадцать':12,'пятнадцать':15,'двадцать':20,'тридцать':30,'сто':100,'двести':200,'триста':300,'четыреста':400,'пятьсот':500,'шестьсот':600,'семьсот':700,'восемьсот':800,'девятьсот':900,'тысяча':1000,'тысячу':1000};
const PIECE={sweet:200,potato:150,tomato:100,carrot:100,onion:100,broccoli:400,cabbage:800,bellpep:150,papaya:800,pineapple:900,dragon:400,watermelon:2000,pumpkin:600,tofu:300};
function wordsNum(t){let total=0,found=false;t.split(/\s+/).forEach(w=>{if(NUMW[w]!=null){total+=NUMW[w];found=true}});return found?total:null}
function parseHome(text){const t=String(text||''),m=t.match(/расфасован[а-я]*\s*:?/i);
  if(!m)return parseHome0(t);const r=parseHome0(t.slice(0,m.index)),b=parseBags(t.slice(m.index+m[0].length));r.bags=b.bags;r.bm=1;r.bad=r.bad.concat(b.bad);return r}
function parseHome0(text){const res=[],bad=[];
  String(text||'').replace(/^\s*ДОМА\s*:\s*/i,'').toLowerCase().replace(/ё/g,'е').replace(/(\d),(\d)/g,'$1.$2').split(/[,;\n]|\s+и\s+|\.\s/).map(x=>x.trim()).filter(Boolean).forEach(ch=>{
    const hit=customHit(ch)||HOME_WORDS.find(([,re])=>re.test(ch));if(!hit){bad.push(ch);return}
    const id=hit[0],p=PR[id],boiled=id==='egg'&&/вар/.test(ch),cooked=id==='rice'&&/(вар|готов)/.test(ch);
    if(cooked){const m2=ch.match(/(\d+(?:[.,]\d+)?)/),g=m2?parseNum(m2[1])*(/(кг|кило)/.test(ch)?1000:1):wordsNum(ch);if(g){res.push({id,cooked:1,q:Math.round(g)});return}bad.push(ch+' — сколько грамм?');return}
    if(p.bulk){const none=/(^|\s)(нет|ноль|0|кончил|закончил|пуст)/.test(ch);res.push({id,bulk:1,have:!none});return}
    if(/(^|\s)(нет|ноль|кончил|закончил|пуст)/.test(ch)){res.push({id,q:0});return}
    let n=null;const m=ch.match(/(\d+(?:[.,]\d+)?)/);if(m)n=parseNum(m[1]);else n=wordsNum(ch);
    if(/литр/.test(ch)&&p.u==='г'){res.push({id,q:Math.round((n||(/пол\s*литр/.test(ch)?0.5:1))*1000)});return}
    if(/пол\s*кило|полкило|пол\s*килограмм/.test(ch)){res.push({id,q:p.u==='шт'?Math.max(1,Math.round(500/(p.pg||100))):500});return}
    if(n==null){if(/много|полно|есть/.test(ch)&&p.keep){res.push({id,q:p.u==='шт'?5:500,guess:1});return}bad.push(ch+' — сколько?');return}
    const kg=/(кг|кило)/.test(ch),gr=/(^|\d|\s)(г|гр|грамм\S*)(\s|$)/.test(ch),pcs=/(шт|штук|бан|пач|упаков|кус)/.test(ch);
    let q=n;if(kg)q=n*1000;
    if(p.u==='шт'){if(kg||gr)q=Math.max(1,Math.round(q/(p.pg||100)))}
    let guess=0;if(p.u!=='шт'&&!kg&&!gr&&(pcs||n<10)){q=n*(PIECE[id]||p.shop||100);guess=1}
    res.push({id,q:Math.round(q),guess,boiled:boiled?1:0})});
  const seen={},key=r=>r.id+(r.boiled?'b':'')+(r.cooked?'c':'');const out=res.reverse().filter(r=>seen[key(r)]?false:(seen[key(r)]=1)).reverse(); // один продукт — одна строка, последнее слово главное
  return {res:out,bad}}
let HP=null; // разобранная диктовка, ждёт подтверждения
function applyHome(res,now,all,ck){if(all)S.left[ck]={}; // свежее — полный список заново
  const eggs=res.filter(r=>r.id==='egg'),boil=eggs.find(r=>r.boiled),raw=eggs.find(r=>!r.boiled);
  if(boil||all)S.boiled={q:boil?boil.q:0,at:now}; // вареные яйца — для заготовок (в холодильнике место под 20)
  if(eggs.length)setHomeAt('egg',(boil?boil.q:0)+(raw?raw.q:0),now,ck);
  res.forEach(r=>{if(r.id==='egg')return;if(r.cooked){S.riceBank={q:Math.round(r.q/2.8),at:now};return}if(PR[r.id].bulk){if(r.have)delete S.stock[r.id];else S.stock[r.id]=1}else setHomeAt(r.id,r.q,now,ck)});
  S.homeFor=ck;S.homeAt=now}
function setHomeAt(id,q,at,ck){const B=PR[id].keep?(S.pantry=S.pantry||{}):(S.left[ck]=S.left[ck]||{});if(q>0)B[id]={q,at};else delete B[id]}
function seedHome(){try{if(S.seed1||S.homeFor===HOME_SEED.ck||dkey(shopCycle())!==HOME_SEED.ck)return;applyHome(parseHome(HOME_SEED.line).res,HOME_SEED.at,true,HOME_SEED.ck);S.adaptOff=S.adaptOff||{};S.adaptOff[HOME_SEED.ck]=HOME_SEED.at;S.seed1=1;save()}catch(_){}}
function addHomeQ(id,v,cs,at){const ck=dkey(cs),e=homeEntry(id,ck),un=new Date(Math.max(+cs,at));let cur=0;if(e&&e.q>0){const lost=(useAfter(e.at,un)[id]||0)-(useAfter(at,un)[id]||0);cur=Math.max(0,e.q-Math.max(0,lost))}setHomeAt(id,Math.round((cur+v)*10)/10,at,ck)}
// 7 окт: Андрей купил 30 яиц; старые ручные блюда не должны перекрывать план недели; джекфрут 444 г списывается с «Дома»
const EGGS_AT=new Date(2026,9,7,11,40).getTime();
// 7 окт: у Андрея осталось 1 варёное яйцо + купил 30 → всего 31 (считать расход «по плану» для яиц здесь не нужно)
function eggsFix(){const ck='2026-10-06';S.left[ck]=S.left[ck]||{};const e=S.left[ck].egg;if(!e||e.at<=EGGS_AT)S.left[ck].egg={q:31,at:EGGS_AT};if(!(S.boiled&&S.boiled.at>EGGS_AT))S.boiled={q:1,at:EGGS_AT};S.seed4=1}
function seedFix7b(){try{if(S.seed4||!S.seed3)return;eggsFix();save()}catch(_){}}
function seedFix21(){try{const ck='2026-11-24';if(S.seed21||S.homeFor===ck)return; // 23 ноя: что дома перед закупкой на 24–30 ноября (пакеты целиком)
  const r=parseHome('ДОМА: тунец в соку 3 банки; йогурт 2 шт; рис есть; овсянка есть; РАСФАСОВАНО: курица 170, 280; рис варёный 85, 85, 85, 85, 85, 100, 85, 85; тыква 150, 120; кабачки 100');
  applyHome(r.res,Date.now(),true,ck);S.bags=S.bags||{};S.bags[ck]=r.bags||{};S.homeFor=ck;S.seed21=1;save()}catch(_){}}
function seedFix20(){try{const ck='2026-11-17';if(S.seed20||S.homeFor===ck)return; // 15 ноя: что дома перед закупкой на 17–23 ноября (пакеты из морозилки целиком)
  const r=parseHome('ДОМА: тунец в соку 7 банок; яйца 4 шт; йогурт 3 шт; лапша 3 шт; кимчи есть; овсянка есть; рис есть; протеин есть; креатин есть; РАСФАСОВАНО: курица 280, 280; рис варёный 87, 87, 87; тыква 150, 130, 150, 260, 120; кабачки 140, 150, 150, 100, 100; фасоль 90, 150; капуста 190');
  applyHome(r.res,Date.now(),true,ck);S.bags=S.bags||{};S.bags[ck]=r.bags||{};S.homeFor=ck;S.seed20=1;save()}catch(_){}}
function seedFix19(){try{if(S.seed19)return; // 9 ноя: водяной шпинат и бок-чой больше не едим
  S.taste=S.taste||{log:[],fav:{},off:0};S.taste.pin=S.taste.pin||{};['greens','bokchoy'].forEach(k=>{if(!S.taste.pin['p:'+k])S.taste.pin['p:'+k]='d'});S.seed19=1;save()}catch(_){}}
function seedFix18(){try{const ck='2026-11-10';if(S.seed18||S.homeFor===ck)return; // 8 ноя: что дома перед закупкой на 10–16 ноября
  const r=parseHome('ДОМА: тунец в соку 10 банок; болгарский перец 1 шт; огурец 1 шт; лук 1 шт; помидор 1 шт; манго 4 шт; йогурт 2 шт; кимчи нет; овсянка нет; протеин есть; рис есть; рис варёный 156 г; РАСФАСОВАНО: курица 270, 170, 100; тыква 150, 130, 250, 150, 120; капуста 190');
  applyHome(r.res,Date.now(),true,ck);S.bags=S.bags||{};S.bags[ck]=r.bags||{};S.homeFor=ck;S.seed18=1;save()}catch(_){}}
function seedFix17(){try{if(S.seed17)return; // 7 ноя: бананы больше не едим
  S.taste=S.taste||{log:[],fav:{},off:0};S.taste.pin=S.taste.pin||{};if(!S.taste.pin['p:banana'])S.taste.pin['p:banana']='d';S.seed17=1;save()}catch(_){}}
function seedFix16(){try{if(S.seed16)return; // 5 ноя: апельсины больше не едим
  S.taste=S.taste||{log:[],fav:{},off:0};S.taste.pin=S.taste.pin||{};if(!S.taste.pin['p:orange'])S.taste.pin['p:orange']='d';S.seed16=1;save()}catch(_){}}
function seedFix15(){try{if(S.seed15)return; // 2 ноя: яблоки больше не едим
  S.taste=S.taste||{log:[],fav:{},off:0};S.taste.pin=S.taste.pin||{};if(!S.taste.pin['p:apple'])S.taste.pin['p:apple']='d';S.seed15=1;save()}catch(_){}}
function seedFix14(){try{const ck='2026-11-03';if(S.seed14||S.homeFor===ck)return; // 1 ноя: что дома перед закупкой на 3–9 ноября
  const r=parseHome('ДОМА: капуста 450 г; кабачки 395 г; рыба 100 г; яйца 6 шт; тунец в соку 3 банки; кимчи 500 г; рис есть; овсянка есть; протеин есть; оливковое масло есть; креатин есть');
  applyHome(r.res,Date.now(),true,ck);S.bags=S.bags||{};S.bags[ck]={chicken:[{q:160,n:1},{q:173,n:1},{q:180,n:1},{q:266,n:1},{q:270,n:3},{q:280,n:1}],pork:[{q:180,n:1}]};S.homeFor=ck;S.seed14=1;save()}catch(_){}}
function seedFix13(){try{if(S.seed13)return; // 30 окт: грибы больше не едим
  S.taste=S.taste||{log:[],fav:{},off:0};S.taste.pin=S.taste.pin||{};if(!S.taste.pin['p:mushroom'])S.taste.pin['p:mushroom']='d';S.seed13=1;save()}catch(_){}}
function seedFix12(){try{if(S.seed12)return; // 26 окт: орехи из рациона убраны, оливкового масла много, +6 банок тунца в соку
  S.stock=S.stock||{};delete S.stock.nuts;delete S.stock.oil;
  const ck='2026-10-27';setHomeAt('tunaw',6,Date.now(),ck);S.seed12=1;save()}catch(_){}}
function seedFix11(){try{if(S.seed11)return; // 25 окт: дома 30 яиц, а не 5 (в строке «Что дома» была ошибка)
  const ck='2026-10-27',e=(S.left||{})[ck]&&S.left[ck].egg;if(e&&e.q===5)setHomeAt('egg',30,e.at,ck);S.seed11=1;save()}catch(_){}}
function seedFix10(){try{if(S.seed10)return;const ck='2026-10-27'; // 25 окт: остатки «Что дома» из сообщения Андрея; овощи и фрукты — рядом с домом по факту
  const r=parseHome('ДОМА: курица 1077 г; бёдра 300 г; свинина 410 г; фарш свиной 100 г; рыба 100 г; креветки 350 г; тунец в масле 1 шт; яйца 5 шт; тыква 465 г; кабачки 230 г; овсянка много; рис много; орехи 70 г; протеин много');
  S.pantry={};applyHome(r.res,new Date(2026,9,25,21).getTime(),true,ck);
  S.stock=S.stock||{};S.stock.nuts=1;S.stock.oil=1; // орехи (дома 70 г при потребности ≈ 175 г) и оливковое масло — в закупку GO!
  S.place=S.place||{};['cabbage','apple','orange','pumpkin'].forEach(id=>{S.place[id]='near'});
  S.seed10=1;save()}catch(_){}}
function seedFix9(){try{if(S.seed9)return; // 21 окт: две свежие кукурузы вместо банана (чт) и манго (пт) в перекусе
  const sw={'2026-10-22':'banana','2026-10-23':'mango'};let n=0;
  Object.keys(sw).forEach(dk=>{const m=dayPlan(pkey(dk)).meals.find(x=>x.slot==='snack');if(!m||!m.items.some(i=>i.p===sw[dk]))return;S.edits=S.edits||{};S.edits[dk+'|snack']=m.items.map(i=>i.p===sw[dk]?['corn',1]:[i.p,i.q]);n++});
  if(n){const ck='2026-10-20';S.left=S.left||{};S.left[ck]=S.left[ck]||{};S.left[ck].corn={q:n,at:Date.now()}}
  S.seed9=1;save()}catch(_){}}
function seedFix8(){try{if(S.seed8)return;const adds={'2026-10-22':20,'2026-10-23':25,'2026-10-24':35};
  Object.keys(adds).forEach(dk=>{const m=dayPlan(pkey(dk)).meals.find(x=>x.slot==='snack');if(!m||m.edited)return;const its=m.items.map(i=>[i.p,i.p==='nuts'?adds[dk]:i.q]);if(!m.items.some(i=>i.p==='nuts'))its.push(['nuts',adds[dk]]);S.edits=S.edits||{};S.edits[dk+'|snack']=its});
  S.seed8=1;save()}catch(_){}}
function seedFix7(){try{if(S.seed3||!S.seed1)return;
  const R={'2026-10-07|lunch':'tofutom','2026-10-08|dinner':'chickmush','2026-10-09|lunch':'pho','2026-10-10|dinner':'fishtom'};
  Object.keys(R).forEach(k=>{if(S.rec&&S.rec[k]===R[k])delete S.rec[k]});
  const jf=((S.extra||{})['2026-10-05']||[]).find(x=>x.id==='muv23hjb'&&/Джекфрут/.test(x.n));
  if(jf&&!jf.pid){jf.pid='jackfruit';S.eaten=S.eaten||[];if(!S.eaten.some(e=>e.id===jf.id))S.eaten.push({id:jf.id,t:new Date(2026,9,5,16,0).getTime(),p:'jackfruit',q:444})}
  {const ck=RECEIPT.ck,cs=pkey(ck),L=shopList(cs),C=(S.chk||{})[ck]||{},X=(S.shx=S.shx||{})[ck]=S.shx[ck]||{};
   Object.entries(RECEIPT.q).forEach(([id,q])=>{const r=L.rows.find(x=>x.id===id);if(r&&r.buy>0&&C[id]&&!X[id]&&q!==r.buy)X[id]={q}})}
  eggsFix();
  S.seed3=1;save()}catch(_){}}
function seedReceipt(){try{if(S.seed2||!S.seed1)return;const ck=RECEIPT.ck,cs=pkey(ck);
  S.custom=S.custom||{};if(!S.custom.rongbien){S.custom.rongbien={n:'Водоросли-снек Otoki острые (пачка 4,8 г)',u:'шт',pg:4.8,k:500,p:25,f:33,c:22,sec:'dry',price:9833,keep:1};applyCustom()}
  const L=shopList(cs),C=S.chk[ck]=S.chk[ck]||{},X=(S.shx=S.shx||{})[ck]=S.shx[ck]||{},homeNew=!(S.homeAt>RECEIPT.at);
  Object.entries(RECEIPT.q).forEach(([id,q])=>{if(!PR[id])return;const r=L.rows.find(x=>x.id===id);
    if(r&&r.buy>0){if(C[id]||X[id])return;C[id]=1;if(q!==r.buy)X[id]={q};return}
    if(!homeNew)return;const e=homeEntry(id,ck);if(e&&e.at>=RECEIPT.at)return;addHomeQ(id,q,cs,RECEIPT.at)});
  S.seed2=1;save()}catch(_){}}
function homeSummary(L){const n=L.rows.filter(r=>r.q>0).length,G=(S.go||{})[L.ck],bg=Object.keys(bagsOf(L.ck));return (n?'Внесено позиций: '+n:'ничего не внесено')+(bg.length?' · пакеты: '+bg.map(id=>PR[id].s+' '+bagText(bagsOf(L.ck)[id])).join('; '):'')+(G?` · покупки из GO! (${G.b} поз.) уже записаны сами`:'')}
function homePanel(L){const ck=L.ck;
  let h=`<section class="card homec ${S.homeFor===ck?'':'due'}" id="homebox"><div class="bh"><h3>${S.homeFor===ck?'Что дома':'Шаг 1 — скажи, что дома'}</h3>${S.homeAt?`<span class="small muted">${fmtDate(new Date(S.homeAt))}</span>`:''}</div>`;
  if(!window._homeOpen){h+=`<div class="small">${homeSummary(L)}</div><div class="small muted" style="margin-top:4px">После «Закончил в GO!» купленное добавляется само. Поправь остатки только если что-то изменилось сверх покупок: съел вне плана или нашёл дома.</div><div class="btns"><button class="btn sm pri" data-a="homeopen">🎤 Поправить остатки</button></div></section>`;return h}
  if(S.homeFor!==ck)h+=`<p class="small" style="margin:2px 0 4px">Потом соберу список покупок — только то, чего не хватает.</p>`;
  h+=`<p class="small muted" style="margin:2px 0 6px">Нажми 🎤 на клавиатуре и скажи, что есть: «курица 300 грамм, тунец в соку 5 банок, бананы 2, рис много, масла нет». Потом скажи <b>«расфасовано»</b> и пакеты из морозилки: «расфасовано: курица 6 по 200, 2 по 150; свинина 3 по 200».</p>
  <textarea id="hometext" rows="3" data-in="hometext" placeholder="курица 300 г, яйца 6, тунец в масле 3 банки, рис много">${esc(window._homeText||'')}</textarea>
  <div class="btns"><button class="btn sm pri" data-a="homeparse">Разобрать</button><button class="btn sm ghost" data-a="homeclose">Отмена</button></div>`;
  if(HP){h+=`<div class="ph">Понял так — проверь</div><ul class="list hp">${HP.res.map((r,i)=>{const p=PR[r.id],e=homeEntry(r.id,ck),was=r.cooked?((S.riceBank||{}).q?cookedRice(S.riceBank.q)+' г':'0'):r.boiled?((S.boiled||{}).q||0)+' шт':p.bulk?(S.stock[r.id]?'нет':'есть'):(e&&e.q?leftText(p,e.q):'0');
      const now=r.cooked?r.q+' г готового':p.bulk?(r.have?'есть':'нет'):(r.q?leftText(p,r.q):'нет');return `<li><div class="grow"><div class="nm">${r.cooked?'Рис варёный':r.boiled?'Яйца варёные':r.id==='egg'?'Яйца сырые':esc(cap(nameOf(p).replace(/:.*$/,'')))}${r.guess?' <span class="okc small">примерно</span>':''}</div><div class="sub">было: ${was}</div></div><b>${now}</b><button class="xdel" data-a="homedel" data-i="${i}" aria-label="Убрать">✕</button></li>`}).join('')}</ul>
    ${HP.bm?`<div class="ph">Расфасовано (пакеты в морозилке)</div><ul class="list hp">${Object.keys(HP.bags).map(id=>`<li><div class="grow"><div class="nm">${esc(cap(nameOf(PR[id]).replace(/:.*$/,'')))}</div><div class="sub">было: ${bagsOf(ck)[id]?esc(bagText(bagsOf(ck)[id])):'нет'}</div></div><b>${esc(bagText(HP.bags[id]))}</b></li>`).join('')||'<li><div class="grow">Пакетов нет</div></li>'}</ul>`:''}
    ${HP.bad.length?`<div class="small flag" style="margin-top:6px">Не понял: «${HP.bad.map(esc).join('», «')}» — скажи иначе или поправь текст</div>`:''}
    <label class="small chkl"><input type="checkbox" id="homeall" ${window._homeAll!==false?'checked':''} data-in="homeall"> Свежего, что не назвал (мясо, рыба, овощи, фрукты), дома нет</label>
    <div class="btns"><button class="btn pri" data-a="homesave" ${HP.res.length||HP.bm?'':'disabled'}>Сохранить</button></div>`}
  return h+`</section>`}
function vShopMode(){
  const L=shopList(),ck=L.ck,C=S.chk[ck]||{};
  const all0=allItems(L),items=all0.filter(x=>!x.near),nLav=all0.length-items.length;
  const ord=SECS.map(x=>x[0]).concat(['zz']),by=(a,b)=>ord.indexOf(a.sec)-ord.indexOf(b.sec);
  const todo=items.filter(x=>!C[x.id]).sort(by),done=items.filter(x=>C[x.id]),n=done.length;
  const li=x=>shopLi(x,C,ck,1);
  return `<header class="top thead"><div><h1>В магазине</h1><div class="date">куплено ${n} из ${items.length} · ≈ ${vnd(shopCost(L).go)}</div></div><button class="btn" data-a="shopmode">Готово</button></header>
  <div class="prog big"><i style="width:${items.length?n/items.length*100:0}%"></i></div>
  ${shopNotes(L)}
  ${nLav?`<div class="small muted" style="margin:0 0 8px">В лавке у дома: ${nLav} поз. — здесь их нет, не отвлекайся.</div>`:''}
  ${todo.length?`<ul class="smlist">${todo.map(li).join('')}</ul>`:'<div class="card ok"><b>Всё куплено 🎉</b><div class="small muted">Дома разложи мясо и рыбу на Чт–Пн порциями в морозилку.</div></div>'}
  ${done.length?`<h2>Уже в корзине</h2><ul class="smlist done">${done.map(li).join('')}</ul>`:''}`}
function vShop(){if(shopMode)return vShopMode();
  // 5.27: «Покупки» = окно «Что дома» + ОБЩИЙ список на неделю + «Докупить у дома»; 5.30: кнопка «Закончил в GO!» — купленное уходит в «Что дома», не купленное — в лавку
  const L=shopList(),cs=L.cs,ck=L.ck,C=S.chk[ck]||{},ready=S.homeFor===ck,shopDay=addDays(cs,-1),today=dkey(new Date()),G=(S.go||{})[ck];
  if(!ready&&window._homeOpen==null)window._homeOpen=true;
  const H0=`<header class="top"><h1>Покупки</h1><div class="date">GO! Nha Trang · ${dkey(shopDay)===today?'сегодня':'пн, '+fmtDate(shopDay)}<br>${cap(menuName(cs))} на ${fmtDate(cs)} – ${fmtDate(addDays(cs,6))}</div></header>`;
  const HPN=homePanel(L),its=allItems(L),T=shopCost(L),tot=its.length,nOn=its.filter(x=>C[x.id]).length,li=x=>shopLi(x,C,ck,1);
  let sl='';
  if(G){sl+=`<section class="card"><div class="bh"><h3>✔ GO! закончен</h3><button class="link" data-a="goundo">Отменить</button></div><div class="small muted">Куплено: ${G.b} · ушло в лавку: ${G.m}. Купленное записано в «Что дома».</div></section>`}
  else{
    if(!ready)sl+=`<div class="small muted" style="margin:0 0 8px">Пока это черновик на всю неделю — без учёта того, что у тебя дома. Внеси остатки в окне выше.</div>`;
    sl+=`<section class="card"><div class="bh"><h3>Купить на неделю${tot?` · ${nOn} из ${tot}`:''}</h3><span class="small muted">≈ ${vnd(T.go)}</span></div>${tot?`<div class="prog"><i style="width:${nOn/tot*100}%"></i></div><div class="small muted" style="margin-top:4px">Общее количество на всю неделю, дома разложишь по дням. 🕓 — быстро портится: если нет свежего в GO!, докупишь у дома.</div>`:'<p class="small muted">Докупать нечего.</p>'}`;
    if(tot)sl+=`<button class="btn pri wide2" data-a="shopmode" style="margin:10px 0 4px">🛒 В магазине — экран не гаснет</button>`;
    {const liM=x=>shopLi(x,C,ck,0),stock=its.filter(x=>!x.near),lav=its.filter(x=>x.near),grp=a=>SECS.concat([['zz','Запасы']]).map(([sec,t])=>{const g=a.filter(x=>x.sec===sec);return g.length?`<div class="cat">${t}</div><ul class="smlist">${g.map(liM).join('')}</ul>`:''}).join('');
      sl+=`<div class="small muted" style="margin:8px 0 0">Нажми ⋯ у продукта и выбери, где купить: в магазине или в лавке.</div><h3 class="plh">🛒 В магазине (GO!) · ${stock.filter(x=>C[x.id]).length} из ${stock.length}</h3>${grp(stock)||'<div class="small muted">Пусто</div>'}`;
      if(lav.length)sl+=`<h3 class="plh">🏪 В лавке у дома · ${lav.filter(x=>C[x.id]).length} из ${lav.length}</h3><div class="small muted">Это возьмёшь у дома, в магазине не покупай.</div>${grp(lav)}`}
    sl+=`${T.sp?`<div class="small muted">Спортпит отдельно ≈ ${vnd(T.sp)}</div>`:''}<div class="btns" style="margin-top:10px">${tot?`<button class="btn pri" data-a="godone">✔ Закончил в GO!</button>`:''}${nOn?`<button class="btn ghost sm" data-a="chkreset">Снять галочки</button>`:''}</div>${tot?`<div class="small muted" style="margin-top:4px">Отметь галочками, что купил, и нажми кнопку: купленное запишется в «Что дома», остальное перейдёт в список лавки.</div>`:''}</section>`}
  const NW=nearWin(L,!!G).map(g=>g.filter(x=>!C[x.id])),left=NW.flat(),lb=G?L.bulk.filter(id=>!C[id]):[];
  const goDone=G||its.filter(x=>!x.near).every(x=>C[x.id]); // «Докупить у дома» — когда GO! закончен (кнопка) или обычное уже отмечено
  if((left.length||lb.length)&&goDone){const nL=left.filter(x=>C[x.key]).length;
    sl+=`<section class="card"><div class="bh"><h3>Докупить у дома · ${nL} из ${left.length+lb.length}</h3></div><div class="small muted" style="margin-bottom:6px">${G?'Не куплено в GO! — берёшь утром на 2–3 дня вперёд.':'Остались 🕓-продукты, которых не было в GO! — берёшь утром на 2–3 дня вперёд.'}</div>`;
    NW.forEach((g,k)=>{if(!g.length)return;sl+=`<div class="cat">${NEARWIN[k][0]} <small class="muted">${NEARWIN[k][1]}</small></div><ul class="smlist">${g.sort((a,b)=>SECS.findIndex(x=>x[0]===a.sec)-SECS.findIndex(x=>x[0]===b.sec)).map(x=>nearLi(x,C,1)).join('')}</ul>`});
    if(lb.length)sl+=`<div class="cat">Запасы <small class="muted">в любой день</small></div><ul class="smlist">${lb.map(id=>li({id,n:nameOf(PR[id]).replace(/:.*$/,''),q:PR[id].bulk,vi:(PR[id].vi||'').split(' (')[0],sec:'zz',bulk:1})).join('')}</ul>`;
    sl+=`</section>`}
  return H0+HPN+sl}
// все продукты списка (и обычные, и 🕓), по одной строке на продукт
function allItems(L){return L.rows.filter(r=>r.buy>0).map(r=>({id:r.id,n:nameOf(r.p),q:r.p.u==='шт'&&r.p.shop===10?r.buy+' шт':fq(r.buy,r.p.u),vi:(r.p.vi||'').split(' (')[0],sec:r.p.sec,u:r.p.u,fresh:defPlace(r.id)==='near',near:placeOf(r.id)==='near'}))
  .concat(L.bulk.map(id=>({id,n:nameOf(PR[id]).replace(/:.*$/,''),q:PR[id].bulk,vi:(PR[id].vi||'').split(' (')[0],sec:'zz',bulk:1})))}
const kg=v=>String(Math.round(v*10)/10).replace('.',',');
function spark(pts,target){
  const W=300,H=90,pd=8,vs=pts.map(p=>p.v).concat([target]);let mn=Math.min(...vs),mx=Math.max(...vs);if(mx-mn<1){mx+=.5;mn-=.5}
  const x=i=>pd+(pts.length<2?0:i*(W-2*pd)/(pts.length-1)),y=v=>pd+(mx-v)*(H-2*pd)/(mx-mn);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="График веса"><line x1="0" x2="${W}" y1="${y(target).toFixed(1)}" y2="${y(target).toFixed(1)}" class="tg"/><polyline points="${pts.map((p,i)=>x(i).toFixed(1)+','+y(p.v).toFixed(1)).join(' ')}" class="ln"/>${pts.map((p,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="3.5" class="pt"/>`).join('')}</svg><div class="small muted spk"><span>${fmtDate(pkey(pts[0].d))}</span><span>пунктир — цель 82,5</span><span>${fmtDate(pkey(pts[pts.length-1].d))}</span></div>`}
function calCard(){
  const cs=(S.cal||[]).slice().sort((a,b)=>a.d<b.d?-1:1),l=cs[cs.length-1],p=cs[cs.length-2],days=l?Math.round((appNow()-pkey(l.d))/864e5):99;
  return `<div class="big2">${l?String(l.b).replace('.',',')+' <span>ед. живот</span>':'<span>пока нет замеров</span>'}</div>
  <div class="small muted">${l?`Цель 12–13 ед.${l.b>13?', осталось '+String(Math.round((l.b-13)*10)/10).replace('.',',')+' ед.':' — достигнута'}.${p?' С прошлого замера '+(l.b-p.b>0?'+':'')+String(Math.round((l.b-p.b)*10)/10).replace('.',',')+' ед.':''}${l.s?' Бок: '+String(l.s).replace('.',',')+' ед.':''}`:'Раз в 2 недели в пятницу, утром, в одной и той же точке.'}</div>
  ${cs.length>1?spark(cs.slice(-10).map(x=>({d:x.d,v:x.b})),13).replace('цель 82,5','цель 13 ед.'):''}
  <div class="addrow" style="margin-top:10px"><input id="c-b" inputmode="decimal" placeholder="Живот, ед." aria-label="Живот, ед."><input id="c-s" inputmode="decimal" placeholder="Бок, ед." aria-label="Бок, ед."><button class="btn pri" data-a="csave">OK</button></div>
  <div class="small muted" style="margin-top:6px">${days>=13?'<span class="flag">Пора сделать замер.</span> ':'Следующий замер через '+(14-days)+' дн. '}<a class="link" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('📏 Калипер: живот и бок')}&dates=${calStart()}&recur=${encodeURIComponent('RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=FR')}&details=${encodeURIComponent('Замер утром натощак, записать в «Рацион» → Ещё.')}" target="_blank" rel="noopener">Напоминание раз в 2 недели</a></div>
  ${cs.length?`<details style="margin-top:6px"><summary class="small muted">История замеров</summary><ul class="list">${cs.slice().reverse().slice(0,10).map(x=>`<li><div class="grow">${fmtDate(pkey(x.d))}</div><b>${String(x.b).replace('.',',')}${x.s?' / '+String(x.s).replace('.',','):''} ед.</b><button class="link" data-a="cdel" data-v="${x.d}">Удалить</button></li>`).join('')}</ul></details>`:''}`}
function calStart(){const t=new Date();let d=addDays(t,((4-wd(t)+7)%7)||7);const f=x=>x.getFullYear()+pad(x.getMonth()+1)+pad(x.getDate());return f(d)+'T090000/'+f(d)+'T091500'}
function goalCard(){const ws=S.w.slice().sort((a,b)=>a.d<b.d?-1:1),l=ws[ws.length-1];if(!l||l.w>82.5)return '';
  const c=(S.cal||[]).slice().sort((a,b)=>a.d<b.d?-1:1).pop();
  return `<section class="card ok"><h3>Цель по весу достигнута 🎯</h3><ul class="notes"><li>Дальше главный ориентир — калипер на животе: 12–13 ед.</li>${!c?'<li>Сделай замер калипером — от него зависит следующий шаг</li>':c.b>13?`<li>Живот ${String(c.b).replace('.',',')} ед. — ещё выше цели. Оставляем норму 1900–2000 ккал: вес почти не будет меняться, а жир — уходить, если держать белок и тренировки</li>`:'<li>Живот в цели — можно переходить на поддержание, около 2200 ккал</li>'}<li>Норму сам не меняю: напиши мне в проекте «Рацион», и я пересчитаю меню</li></ul></section>`}
function backupAge(){return S.lastBackup?Math.round((Date.now()-S.lastBackup)/864e5):999}
function vWeight(){
  const ws=S.w.slice().sort((a,b)=>a.d<b.d?-1:1),l=ws[ws.length-1],p=ws[ws.length-2],d=l&&p?Math.round((l.w-p.w)*10)/10:null;
  const t=new Date(),nextFri=addDays(t,((4-wd(t)+7)%7)||7),sa=matchMedia('(display-mode: standalone)').matches;
  const sec=(id,title,right,body)=>`<details class="card" id="mo-${id}" ${moreOpen[id]?'open':''}><summary><b>${title}</b><span class="muted small">${right}</span></summary>${body}</details>`;
  return `<header class="top"><h1>Ещё</h1><div class="date">вес, калипер, напоминания, настройки</div></header>
  ${goalCard()}
  ${GRP('Прогресс')}
  ${sec('w','Вес и калипер',(l?kg(l.w)+' кг':'нет записей')+' · '+((S.cal||[]).length?String(S.cal.slice().sort((a,b)=>a.d<b.d?-1:1).pop().b).replace('.',',')+' ед.':'нет замеров'),`<div class="big2">${l?kg(l.w)+' <span>кг</span>':'<span>пока нет записей</span>'}</div>
  <div class="small muted">${l?`Цель 82,5 кг${l.w>82.5?', осталось '+kg(l.w-82.5)+' кг':', цель достигнута'}.${d!==null?' С прошлого раза '+(d>0?'+':'')+kg(d)+' кг.':''}`:'Взвешивайся утром натощак, после туалета, до еды и воды.'}</div>
  ${ws.length>1?spark(ws.slice(-12).map(x=>({d:x.d,v:x.w})),82.5):''}
  <div class="addrow" style="margin-top:10px"><input id="w-in" inputmode="decimal" placeholder="Вес, кг" aria-label="Вес, кг"><button class="btn pri" data-a="wsave">Записать</button></div>
  <div class="small muted" style="margin-top:6px">${wd(t)===4?'Сегодня пятница.':'Следующее взвешивание: пятница, '+fmtDate(nextFri)+'.'} <a class="link" href="${gcal('⚖️ Взвешивание натощак',4,'09:05','Взвесься до еды и воды и запиши вес в «Рационе».')}" target="_blank" rel="noopener">Напоминание</a></div>
  ${ws.length?`<details style="margin-top:6px"><summary class="small muted">История веса</summary><ul class="list">${ws.slice().reverse().slice(0,12).map(x=>`<li><div class="grow">${fmtDate(pkey(x.d))}</div><b>${kg(x.w)} кг</b><button class="link" data-a="wdel" data-v="${x.d}">Удалить</button></li>`).join('')}</ul></details>`:''}
  <div class="ph" style="margin-top:14px">Калипер</div>${calCard()}`)}
  ${secCharts()}
  ${secReport()}
  ${GRP('Питание')}
  ${sec('m','Мои продукты',(S.myfoods||[]).length+' шт',mfListHtml())}
  ${secTaste()}
  ${secAssistant()}
  ${GRP('Кухня')}
  ${secTimers()}
  ${GRP('Телефон')}
  ${IS_APP?(secRemNative()+secWidget()+secHealth()):sec('r','Напоминания на телефон',REM.length+' приёмов',`<div class="btns" style="margin-bottom:8px"><button class="btn pri" data-a="remics">Скачать все напоминания одним файлом</button></div><ul class="notes"><li><b>Файл .ics:</b> открой его на телефоне и выбери <b>новый отдельный календарь «Рацион»</b> — все приёмы добавятся сразу, а старые можно будет удалить вместе с календарём. Повторный импорт обновляет события, а не дублирует</li><li>Нажми на приём — откроется Google Календарь с повторяющимся событием</li><li>Перед «Сохранить» нажми <b>Уведомление → за 30 минут</b> (для протеина и перекуса — «во время события»)</li><li>Samsung Календарь показывает события Google-аккаунта — напоминание придёт как обычное</li></ul>
  <ul class="list rem">${REM.map(([t,time,days,lbl,cook])=>`<li><div class="grow"><div class="nm">${cook?'🍳':'🍽'} ${t} · ${time}</div><div class="sub">${lbl}</div></div><a class="btn sm" href="${gcal((cook?'🍳 ':'🍽 ')+t+' — открой Рацион',days,time,(cook?'Через 30 минут '+t.toLowerCase()+' — начинай готовить. ':'')+'Что есть и сколько — в приложении «Рацион».')}" target="_blank" rel="noopener">Добавить</a></li>`).join('')}</ul>
  <p class="small muted" style="margin-bottom:0">Нет уведомлений? Настройки телефона → Приложения → Календарь → Батарея → «Без ограничений», и проверь, что уведомления Календаря включены.</p>`)}
  ${GRP('Данные')}
  ${secData()}
  ${GRP('Приложение')}
  ${secUpdate()}
  ${GRP('Оформление и настройки')}
  ${secTheme()}
  ${sec('o','Настройки','',`<div class="ph">Порции</div><div class="tog" style="width:max-content"><button data-a="grams" data-v="0" class="${S.grams?'':'on'}">Ладони и чашки</button><button data-a="grams" data-v="1" class="${S.grams?'on':''}">Граммы</button></div><div class="ph">КБЖУ у продуктов</div><div class="tog" style="width:max-content"><button data-a="showmac" data-v="0" class="${S.showMac===false?'on':''}">Скрыть</button><button data-a="showmac" data-v="1" class="${S.showMac===false?'':'on'}">Показать</button></div>
  <div class="small muted" style="margin-top:14px">Рацион ${APP_VERSION} · работает без интернета.<br>${sa||IS_APP?'':'Установить: Chrome → ⋮ → «Установить приложение». '}</div>`)}`;
}

/* ===== Действия ===== */
function parseNum(v){const n=Number(String(v).trim().replace(',','.'));return isFinite(n)?n:0}
const A={
  tab:d=>{if(shopMode&&d.v!=='shop'){shopMode=false;try{wakeLock&&wakeLock.release()}catch(_){}wakeLock=null}tab=d.v;SH=null;if(tab==='today')viewDate=dkey(appNow());window._openLeft=false;window.scrollTo&&window.scrollTo(0,0)},
  pick:d=>{viewDate=d.v;xOpen=''},
  cyc:d=>{xOpen='';viewDate=dkey(addDays(cycleStart(pkey(viewDate)),Number(d.v)))},
  med:d=>{S.med=S.med||{};const k=d.v+'|'+d.s;if(S.med[k])delete S.med[k];else{S.med[k]=1;buzz()}save()},
  eat:d=>{const k=dk_(viewDate,d.s);if(S.done[k])delete S.done[k];else{S.done[k]=1;if(S.skip)delete S.skip[k];popKey=k;buzz()}
    const cut=dkey(addDays(appNow(),-120));Object.keys(S.done).forEach(x=>{if(x<cut)delete S.done[x]});save()},
  goleft:()=>{tab='shop';window._openLeft=true},
  left:d=>{const p=PR[d.p],e=homeEntry(d.p,dkey(shopCycle())),cur=(e&&e.q)||0,q=Math.max(0,Math.round((cur+Number(d.v)*leftStep(p))*10)/10);
    setHome(d.p,q);window._openLeft=true;clean();save()},
  homeopen:()=>{window._homeOpen=true;HP=null;setTimeout(()=>{const t=document.getElementById('hometext');t&&t.focus()},50)},
  homeclose:()=>{window._homeOpen=false;HP=null},
  homeparse:()=>{const t=document.getElementById('hometext');window._homeText=t?t.value:'';HP=parseHome(window._homeText);if(!HP.res.length&&!HP.bm)toast('Не нашёл продуктов — скажи, например: «курица 300 грамм, бананы 2»')},
  homedel:d=>{if(HP)HP.res.splice(+d.i,1)},
  homesave:()=>{if(!HP)return true;const ck=dkey(shopCycle());if(HP.res.length)applyHome(HP.res,Date.now(),window._homeAll!==false,ck);if(HP.bm){S.bags=S.bags||{};if(Object.keys(HP.bags).length)S.bags[ck]=HP.bags;else delete S.bags[ck];S.homeFor=ck}window._homeOpen=false;window._homeText='';const n=HP.res.length;HP=null;clean();save();toast('Сохранил: '+n+' '+plural(n,['продукт','продукта','продуктов'])+' — список покупок пересчитан')},
  ptab:d=>{prepTab=d.v},
  wsumx:d=>{S.dismiss=S.dismiss||{};S.dismiss['wsum|'+d.v]=1;save()},
  dismiss:d=>{S.dismiss=S.dismiss||{};const cut=dkey(addDays(appNow(),-14));Object.keys(S.dismiss).forEach(k=>{if(k.split('|')[1]<cut)delete S.dismiss[k]});S.dismiss[d.v+'|'+dkey(appNow())]=1;save();toast(d.v==='weigh'?'Хорошо, взвесишься в следующую пятницу':d.v==='shopday'?'Убрал — закупка отмечена':'Скрыл до следующего раза')},
  pkdone:d=>{const ck=d.d,D=(S.prepDone=S.prepDone||{})[ck]=(S.prepDone[ck]||{}),i=+d.i,cur=+D[d.k]||0;D[d.k]=i<cur?i:i+1;if(!D[d.k])delete D[d.k];
    const M=prepModel(pkey(ck)),pk=M.big.find(x=>x.id==='big:pack');if(pk){const ks=packKeys(pk.extra);if(ks.length&&ks.every(([k,n])=>(+D[k]||0)>=n))D['big:pack']=1;else delete D['big:pack']}save()},
  ptask:d=>{const ck=d.d,D=(S.prepDone=S.prepDone||{})[ck]=(S.prepDone[ck]||{}),on=!D[d.v],M=prepModel(pkey(ck)),now=Date.now();
    if(on){D[d.v]=1;buzz();
      if(d.v==='big:rice'&&M.cook){if(!D._rice)D._rice=JSON.stringify(S.riceBank||{q:0,at:0});S.riceBank={q:M.bank+M.cook,at:now}}
      const eg=d.v==='big:eggs'?M.boils.find(x=>x.e===-1):/^ev\d:eggs$/.test(d.v)?M.boils.find(x=>x.e===+d.v[2]):null;
      if(eg){const BO=S.boiled||{q:0,at:0},cur=BO.q?Math.max(0,BO.q-useBetween(BO.at,new Date(now),boiledIn)):0;if(!D._bo)D._bo=JSON.stringify(BO);D['_'+d.v]=JSON.stringify(BO);S.boiled={q:Math.min(EGG_BOX,cur+eg.k),at:now}}}
    else{delete D[d.v];if(d.v==='big:rice'&&D._rice){S.riceBank=JSON.parse(D._rice);delete D._rice}if(D['_'+d.v]){S.boiled=JSON.parse(D['_'+d.v]);delete D['_'+d.v];if(!Object.keys(D).some(k=>/^_(big|ev)/.test(k)))delete D._bo}}
    save()},
  adaptdo:()=>{const ch=adaptPlan(shopList());S.huse=S.huse||{};ch.forEach(c=>{(S.huse[c.k]=S.huse[c.k]||{})[c.from]=c.to});save();toast('Меню подстроено: '+ch.length+' '+plural(ch.length,['замена','замены','замен']))},
  adaptoff:()=>{S.adaptOff=S.adaptOff||{};S.adaptOff[dkey(shopCycle())]=S.homeAt;save()},
  adaptundo:()=>{const cs=shopCycle(),wk=[0,1,2,3,4,5,6].map(i=>dkey(addDays(cs,i)));Object.keys(S.huse||{}).forEach(k=>{if(wk.includes(k.split('|')[0]))delete S.huse[k]});save();toast('Меню как было')},
  useup:d=>{const id=d.p,cs=shopCycle(),r=shopList().rows.find(x=>x.id===id);let left=r?r.home:0,n=0;S.swaps=S.swaps||{};
    for(let i=0;i<7&&left>0;i++){const day=addDays(cs,i),slot=i%2?'dinner':'lunch',k=dkey(day)+'|'+slot;if(S.swaps[k]||(S.edits||{})[k]||(S.rec||{})[k])continue;
      const m=dayPlan(day).meals.find(x=>x.slot===slot),main=m&&m.items.find(x=>SWAPP.includes(x.p));if(!main||main.p===id)continue;
      const q=swapQ(main.p,main.q,id);if(q>left)continue;S.swaps[k]={from:main.p,to:id};left-=q;n++}
    save();toast(n?'Подставлено в '+n+' '+plural(n,['приём','приёма','приёмов'])+' — смотри «Меню» на следующую неделю':'Некуда подставить')},
  price:d=>{const id=d.p,v=prompt(nameOf(PR[id]).replace(/:.*$/,'')+': цена '+priceUnit(id)+', ₫ (из чека). Пусто — вернуть примерную',String(priceOf(id)));if(v===null)return true;
    const n=Math.round(Number(String(v).replace(/[\s.,₫]/g,'')))||0;S.price=S.price||{};if(!n)delete S.price[id];else S.price[id]=n;save();toast(n?'Цена сохранена: '+vnd(n)+' '+priceUnit(id):'Вернул примерную цену')},
  bulk:d=>{if(d.v==='1')S.stock[d.p]=1;else delete S.stock[d.p];window._openBulk=true;save()},
  chk:d=>{const ck=dkey(shopCycle()),C=S.chk[ck]=S.chk[ck]||{},bk=BULK.includes(d.p);if(C[d.p]){delete C[d.p];if(S.shx&&S.shx[ck])delete S.shx[ck][d.p];if(bk)S.stock[d.p]=1}else{C[d.p]=1;if(bk)delete S.stock[d.p];popKey='s_'+d.p;buzz()}clean();save()},
  shsheet:d=>{SH={t:'row',id:d.p,m:d.m||''};setTimeout(()=>{const i=document.getElementById('shq');if(i){i.focus();i.select()}},60)},
  shclose:()=>{SH=null},
  shback:()=>{if(SH)SH.m=''},
  shsubopen:()=>{if(SH)SH.m='sub'},
  shbuy:()=>{const id=SH&&SH.id;if(!id)return true;const L=shopList(),ck=L.ck,r=L.rows.find(x=>x.id===id),C=S.chk[ck]=S.chk[ck]||{};
    if(!r){if(!C[id])A.chk({p:id});SH=null;return}
    const s=shxOf(ck,id),v=parseNum(SH.q!=null?SH.q:(s&&s.q!=null?s.q:r.buy));if(!(v>0)){toast('Впиши, сколько купил');return true}
    const q=r.p.u==='шт'?Math.round(v):Math.round(v*10)/10;S.shx=S.shx||{};const X=S.shx[ck]=S.shx[ck]||{};
    if(q===r.buy)delete X[id];else X[id]={q};C[id]=1;popKey='s_'+id;SH=null;clean();save();buzz();toast(q===r.buy?'Куплено':'Куплено '+fq(q,r.p.u)+' вместо '+planQ(r))},
  shnone:()=>{const id=SH&&SH.id;if(!id)return true;const ck=dkey(shopCycle()),C=S.chk[ck]=S.chk[ck]||{};
    S.shx=S.shx||{};(S.shx[ck]=S.shx[ck]||{})[id]={none:1};C[id]=1;clean();save();
    if(PR[id].bulk)SH=null;else SH.m='sub'},
  shplc:d=>{const id=SH&&SH.id;if(!id)return true;S.place=S.place||{};S.place[id]=d.v;SH=null;save();toast(d.v==='near'?'Покупаю в лавке — список «В лавке»':'Покупаю в магазине — список «В магазине»')},
  shplace:()=>{const id=SH&&SH.id;if(!id)return true;S.place=S.place||{};const to=placeOf(id)==='near'?'go':'near';S.place[id]=to;SH=null;save();toast(to==='near'?'Теперь покупаю у дома':'Теперь покупаю в GO!')},
  shundo:()=>{const id=SH&&SH.id;if(!id)return true;const ck=dkey(shopCycle());if(S.shx&&S.shx[ck])delete S.shx[ck][id];if(S.chk[ck])delete S.chk[ck][id];SH=null;save();toast('Вернул как в списке')},
  shsubdo:d=>{const id=SH&&SH.id,to=d.to;if(!id||!PR[to])return true;const ck=dkey(shopCycle());
    S.wswaps=S.wswaps||{};const W=S.wswaps[ck]=S.wswaps[ck]||{};W[id]=to;Object.keys(W).forEach(k=>{if(W[k]===k)delete W[k]});
    if(S.shx&&S.shx[ck])delete S.shx[ck][id];if(S.chk[ck])delete S.chk[ck][id];SH=null;save();toast(PR[id].s+' → '+PR[to].s+' во всех днях недели')},
  shextra:()=>{SH={t:'extra',id:'',q:''}},
  shextrado:()=>{const id=SH&&SH.id,v=parseNum(SH&&SH.q);if(!id||!PR[id]){toast('Выбери продукт');return true}if(!(v>0)){toast('Впиши, сколько купил');return true}
    const cs=shopCycle(),ck=dkey(cs),e=homeEntry(id,ck);let cur=0;if(e&&e.q>0){const lost=(useAfter(e.at,cs)[id]||0)-(useAfter(Date.now(),cs)[id]||0);cur=Math.max(0,e.q-Math.max(0,lost))}
    setHome(id,Math.round((cur+v)*10)/10);window._openLeft=true;SH=null;save();toast('Добавил в «Дома»: '+PR[id].s+' +'+fq(v,PR[id].u))},
  custopen:d=>{SH={t:'custom',from:d.from||'',c_u:'г',c_sec:'veg'}},
  custdo:()=>{if(!SH||SH.t!=='custom')return true;const n=String(SH.c_n||'').trim();if(n.length<2){toast('Впиши название');return true}
    if(SH.c_k==null||String(SH.c_k).trim()===''||!(parseNum(SH.c_k)>=0)){toast('Впиши калории на 100 г');return true}
    const u=SH.c_u==='шт'?'шт':'г',pg=parseNum(SH.c_pg);if(u==='шт'&&!(pg>0)){toast('Впиши вес одной штуки в граммах');return true}
    const id='u'+Date.now().toString(36);S.custom=S.custom||{};S.custom[id]={n,u,k:parseNum(SH.c_k),p:parseNum(SH.c_p),f:parseNum(SH.c_f),c:parseNum(SH.c_c),pg:u==='шт'?pg:undefined,sec:SH.c_sec||'veg',price:parseNum(SH.c_pr)||0};
    applyCustom();const from=SH.from;SH=from==='extra'?{t:'extra',id,q:''}:null;save();toast('Добавил продукт: '+n)},
  custdel:d=>{const o=(S.custom||{})[d.v];if(!o||!confirm('Удалить «'+o.n+'» из своих продуктов?'))return true;
    delete S.custom[d.v];delete PR[d.v];delete PRICES[d.v];Object.keys(S.left||{}).forEach(k=>{delete S.left[k][d.v]});if(S.pantry)delete S.pantry[d.v];
    Object.keys(S.wswaps||{}).forEach(k=>Object.keys(S.wswaps[k]).forEach(a=>{if(a===d.v||S.wswaps[k][a]===d.v)delete S.wswaps[k][a]}));save();toast('Удалил')},
  godone:()=>{const ck=dkey(shopCycle()),cs=shopCycle(),L=shopList(),C=S.chk[ck]||{},prevL=JSON.parse(JSON.stringify(S.left[ck]||{})),prevP=JSON.parse(JSON.stringify(S.pantry||{}));let b=0,m=0;
    L.rows.forEach(r=>{if(r.buy<=0)return;if(C[r.id]){const q=boughtQ(ck,r),B=PR[r.id].keep?(S.pantry=S.pantry||{}):(S.left[ck]=S.left[ck]||{});B[r.id]={q:Math.round((r.home+q)*10)/10,at:cs.getTime()};delete C[r.id];b++}else m++});
    L.bulk.forEach(id=>{if(C[id]){b++}else m++});
    S.go=S.go||{};S.go[ck]={at:Date.now(),b,m,prevL,prevP};save();toast('Купленное записано в «Что дома», остальное — в лавку')},
  goundo:()=>{const ck=dkey(shopCycle()),G=(S.go||{})[ck];if(!G)return true;S.left[ck]=G.prevL||{};S.pantry=G.prevP||{};delete S.go[ck];save();toast('Вернул как было')},
  chkreset:()=>{if(!confirm('Снять все галочки?'))return true;delete S.chk[dkey(shopCycle())];if(S.shx)delete S.shx[dkey(shopCycle())];save()},
  wsave:()=>{const v=parseNum(document.getElementById('w-in').value);if(v<30||v>250){toast('Введи вес в кг, например 83,4');return true}
    const k=dkey(new Date());S.w=S.w.filter(x=>x.d!==k);S.w.push({d:k,w:Math.round(v*10)/10});save();toast('Вес записан: '+kg(v)+' кг')},
  wdel:d=>{if(!confirm('Удалить запись за '+fmtDate(pkey(d.v))+'?'))return true;S.w=S.w.filter(x=>x.d!==d.v);save()},
  showmac:d=>{S.showMac=d.v==='1';save();toast(S.showMac?'КБЖУ у продуктов показано':'КБЖУ у продуктов скрыто')},
  grams:d=>{S.grams=d.v==null?!S.grams:d.v==='1';save();toast(S.grams?'Порции в граммах':'Порции в ладонях и чашках')},
  swapall:()=>{swapAll=!swapAll},
  shopmode:async()=>{shopMode=!shopMode;window.scrollTo&&window.scrollTo(0,0);
    try{if(shopMode&&navigator.wakeLock)wakeLock=await navigator.wakeLock.request('screen');else if(wakeLock){wakeLock.release();wakeLock=null}}catch(_){}render();return true},
  csave:()=>{const b=parseNum(document.getElementById('c-b').value),sd=parseNum(document.getElementById('c-s').value);if(!(b>0&&b<100)){toast('Впиши число с калипера, например 15');return true}
    const k=dkey(new Date());S.cal=(S.cal||[]).filter(x=>x.d!==k);S.cal.push({d:k,b:Math.round(b*10)/10,s:sd>0&&sd<100?Math.round(sd*10)/10:null});moreOpen.w=true;save();toast('Замер записан')},
  cdel:d=>{if(!confirm('Удалить замер?'))return true;S.cal=(S.cal||[]).filter(x=>x.d!==d.v);save()},
  remics:()=>{const b=new Blob([remIcs()],{type:'text/calendar'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='racion-reminders.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Файл «racion-reminders.ics» скачан — открой его');return true},
  xpand:d=>{if(openDone.has(d.v))openDone.delete(d.v);else openDone.add(d.v)},
  skip:d=>{const k=dk_(viewDate,d.s);S.skip=S.skip||{};if(S.skip[k])delete S.skip[k];else{S.skip[k]=1;delete S.done[k]}save()},
  editopen:d=>{const k=(d.d||viewDate)+'|'+d.s;editOpen=editOpen===k?'':k;ED=null;swapAll=false},
  editundo:d=>{const dk=d.d||viewDate;delete S.edits[dk+'|'+d.s];ED=null;save();toast('Граммы как по плану')},
  edq:d=>{const it=ED.items[+d.i],p=PR[it[0]];it[1]=Math.max(0,Math.round((it[1]+Number(d.v)*stepOf(p))*10)/10)},
  edsave:d=>{const dk=d.d||viewDate,k=dk+'|'+d.s;if(!guard(dk))return true;S.edits=S.edits||{};S.edits[k]=ED.items.filter(x=>x[1]>0);ED=null;cleanOld();save();toast('Приём изменён')},
  meth:d=>{const k=(d.d||viewDate)+'|'+d.s;S.meth=S.meth||{};if(d.v==='pan')delete S.meth[k];else S.meth[k]=d.v;save()},
  dswap:d=>{const dk=d.d||viewDate,k=dk+'|'+d.s;if(!guard(dk))return true;S.dswap=S.dswap||{};const old=S.dswap[k];
    if(old){delete S.dswap[k];if(S.dswap[old+'|'+d.s]===dk)delete S.dswap[old+'|'+d.s]}
    if(d.v){const k2=d.v+'|'+d.s,o2=S.dswap[k2];if(o2){delete S.dswap[k2];if(S.dswap[o2+'|'+d.s]===d.v)delete S.dswap[o2+'|'+d.s]}S.dswap[k]=d.v;S.dswap[k2]=dk;delete S.edits[k];delete S.edits[k2];delete S.rec[k];delete S.rec[k2];toast(SLOTS[d.s]+': '+DAYS[wd(pkey(dk))]+' ⇄ '+DAYS[wd(pkey(d.v))])}
    ED=null;save()},
  swapdo:d=>{const dk=d.d||viewDate;if(!guard(dk))return true;
    if(swapAll){const m=dayPlan(pkey(dk)).meals.find(x=>x.slot===d.s),cur=m.items.find(i=>SWAPP.includes(i.p)),ck=dkey(cycleStart(pkey(dk)));
      const W=S.wswaps[ck]=S.wswaps[ck]||{},from=m.wswap&&m.wswap.to===cur.p?m.wswap.from:cur.p;delete S.swaps[dk+'|'+d.s];
      if(d.v===from)delete W[from];else W[from]=d.v;Object.keys(W).forEach(k=>{if(W[k]===k)delete W[k]});
      swapAll=false;ED=null;save();toast(PR[from].s+' → '+PR[d.v].s+' во всех днях недели');return}
    const m=dayPlan(pkey(dk)).meals.find(x=>x.slot===d.s),k=dk+'|'+d.s,old=S.swaps[k];
    const cur=m.items.find(i=>SWAPP.includes(i.p));const from=old?old.from:cur.p;
    if(d.v===from)delete S.swaps[k];else S.swaps[k]={from,to:d.v};delete S.edits[k];ED=null;cleanOld();save();toast('Заменено: '+PR[d.v].s)},
  swapundo:d=>{delete S.swaps[(d.d||viewDate)+'|'+d.s];ED=null;save();toast('Вернул как было')},
  wswapundo:d=>{const ck=dkey(cycleStart(pkey(d.d||viewDate))),W=S.wswaps[ck]||{};delete W[d.v];if(!Object.keys(W).length)delete S.wswaps[ck];ED=null;save();toast('Вернул как было на всю неделю')},
  gomenu:()=>{tab='menu';menuSel=dkey(shopCycle());menuOff=0;editOpen='';window.scrollTo&&window.scrollTo(0,0)},
  msel:d=>{menuSel=d.v;editOpen='';ED=null},
  moff:d=>{menuOff=Math.max(-1,Math.min(2,menuOff+Number(d.v)))},
  wkopen:()=>{window._openWk=!window._openWk},
  wmenu:d=>{const ck=dkey(menuCs());if(!guard(ck))return true;S.wmenu=S.wmenu||{};const base=pkey(ck)<EPOCH?-1:cycleIdx(pkey(ck));if(+d.v===base)delete S.wmenu[ck];else S.wmenu[ck]=+d.v;save();toast('Неделя: '+menuName(pkey(ck)))},
  varied:()=>{const cs=menuCs();if(!guard(dkey(cs)))return true;let n=0;S.rec=S.rec||{};const ds=[0,1,2,3,4,5,6].map(i=>dkey(addDays(cs,i))),used=new Set(Object.entries(S.rec).filter(([k])=>ds.includes(k.split('|')[0])).map(([,v])=>v)),dayUsed=new Set();
    ['lunch','dinner'].forEach(slot=>{const pool=RECIPES.filter(r=>r[2].includes(slot));let c=0;
      for(let i=1;i<7&&c<2;i+=2){const d=addDays(cs,(i+(slot==='dinner'?1:0))%7),dk=dkey(d);if(dayUsed.has(dk))continue;const m=dayPlan(d).meals.find(x=>x.slot===slot);if(!m||m.rec||m.edited)continue;
        const base=macros(m.items).k,r=pool.filter(r=>!used.has(r[0])).sort((a,b)=>Math.abs(macros(a[3].map(([p,q])=>({p,q}))).k-base)-Math.abs(macros(b[3].map(([p,q])=>({p,q}))).k-base))[0];
        if(r){S.rec[dk+'|'+slot]=r[0];used.add(r[0]);dayUsed.add(dk);c++;n++}}});
    save();toast(n?'Добавлено блюд: '+n:'Подходящих мест не нашлось')},
  wreset:()=>{const cs=menuCs();if(!confirm('Сбросить все правки этой недели?'))return true;const ds=[0,1,2,3,4,5,6].map(i=>dkey(addDays(cs,i)));
    ['edits','swaps','rec','meth','dswap','huse'].forEach(n=>Object.keys(S[n]||{}).forEach(k=>{if(ds.includes(k.split('|')[0]))delete S[n][k]}));delete S.wswaps[dkey(cs)];if(S.wmenu)delete S.wmenu[dkey(cs)];save();toast('Неделя как по плану')},
  review:()=>{S.reviewed=S.reviewed||{};S.reviewed[dkey(menuCs())]=1;save();toast('Меню на неделю проверено')},
  xopen:d=>{if(xOpen===d.s){xOpen='';return}const m=dayPlan(pkey(viewDate)).meals.find(x=>x.slot===d.s);xOpen=d.s;X={n:'',k:'',p:'',f:'',c:'',por:'1',line:'',items:[],where:'home',s:d.s,t:m?m.time:''}},
  eatopen:()=>{const ms=dayPlan(pkey(viewDate)).meals,now=new Date(),nm=now.getHours()*60+now.getMinutes(),mn=nm<240?nm+1440:nm,m=viewDate===dkey(appNow())?ms.slice().sort((a,b)=>Math.abs(tmin(a.time)-mn)-Math.abs(tmin(b.time)-mn))[0]:ms[0];
    X={n:'',k:'',p:'',f:'',c:'',por:'1',line:'',items:[],where:'out',s:m?m.slot:'',t:m?m.time:'',eq:'',sel:null,gq:''};xOpen='sheet'},
  xslot:d=>{const m=dayPlan(pkey(viewDate)).meals.find(x=>x.slot===d.s);X.s=d.s;X.t=m?m.time:X.t},
  efood:d=>{const e=xAll()[+d.i];if(!e)return true;X.sel=+d.i;X.gq=String(fdQ(e)).replace('.',',');eFill()},
  mfnew:()=>{MF={i:-1,n:'',u:'г',k:'',p:'',f:'',c:''}},
  mfedit:d=>{const e=(S.myfoods||[])[+d.i];if(!e)return true;const x=fd(e);MF={i:+d.i,n:x.n,u:x.u,k:String(x.k),p:String(x.p),f:String(x.f),c:String(x.c)}},
  mfclose:()=>{MF=null},
  mfsave:()=>{const k=parseNum(MF.k);if(!MF.n.trim()||!(k>0)){toast('Нужны название и ккал');return true}S.myfoods=S.myfoods||[];const old=MF.i>=0?S.myfoods[MF.i]:null,row=[MF.n.trim().slice(0,80),'',r1(k),r1(parseNum(MF.p)),r1(parseNum(MF.f)),r1(parseNum(MF.c)),MF.u==='г'?100:1,MF.u,old&&fd(old).u===MF.u?old[8]:(MF.u==='г'?100:1),old?old[9]||0:0,old?old[10]||0:Date.now()];
    if(old)S.myfoods[MF.i]=row;else S.myfoods.unshift(row);MF=null;save();toast('Продукт сохранён')},
  mfdel:()=>{if(MF.i<0||!confirm('Удалить «'+MF.n+'» из списка?'))return true;S.myfoods.splice(MF.i,1);MF=null;save();toast('Удалено')},
  xclose:()=>{xOpen=''},
  xwhere:d=>{X.where=d.v==='out'?'out':'home'},
  xadd:()=>{const q=parseNum(X.pq);if(!(X.pid&&PR[X.pid]&&q>0)){toast('Выбери продукт и вес');return true}{X.items=X.items||[];X.items.push({id:X.pid,q});X.pid='';X.pq='';fillFromProduct()}},
  xitdel:d=>{X.items.splice(+d.i,1);if(xList().length)fillFromProduct();else Object.assign(X,{n:'',k:'',p:'',f:'',c:'',por:'1',auto:0})},
  qadj:d=>{const dk=d.d||viewDate,m=dayPlan(pkey(dk)).meals.find(x=>x.slot===d.s);if(!m)return true;
    const its=m.items.map(i=>[i.p,i.q]),it=its[+d.i];if(!it)return true;const st=stepOf(PR[it[0]]);
    it[1]=Math.max(st,Math.round((it[1]+Number(d.v)*st)*10)/10);S.edits=S.edits||{};S.edits[dk+'|'+d.s]=its;ED=null;cleanOld();save()},
  cooked:()=>{S.cooked=!S.cooked;save();toast(S.cooked?'В скобках — вес в готовом виде':'Вес в сыром и сухом виде')},
  xsug:d=>{const p=xAll()[+d.i];if(!p)return true;Object.assign(X,{n:p[0],k:String(p[2]),p:String(p[3]),f:String(p[4]),c:String(p[5]),por:'1',fromList:1})},
  fopen:()=>{const d=dkey(appNow()),ms=dayPlan(pkey(d)).meals.filter(m=>fOpen(d,m)),m=ms.find(x=>x.slot==='dinner')||ms[0];F={d,s:m?m.slot:'',n:'',k:'',p:'',f:'',c:'',fromList:0}},
  fclose:()=>{F=null},
  fslot:d=>{F.s=d.s},
  fsug:d=>{const p=xAll()[+d.i];if(!p)return true;const q=fdQ(p),m=fdMac(p,q);Object.assign(F,{n:fdName(p,q),k:String(r0(m.k)),p:String(r0(m.p)),f:String(r0(m.f)),c:String(r0(m.c)),fromList:1})},
  fmic:()=>{if(IS_APP){nVoice(t=>{F.n=t;F.fromList=0;const el=document.getElementById('fn');if(el)el.value=F.n;fUpd()});return true}const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Голос не поддерживается — напиши название');return true}
    try{const r=new SR();r.lang='ru-RU';r.interimResults=false;toast('Говори…');r.onresult=e=>{F.n=e.results[0][0].transcript;F.fromList=0;const el=document.getElementById('fn');if(el)el.value=F.n;fUpd()};r.onerror=()=>toast('Не расслышал — попробуй ещё раз');r.start()}catch(_){toast('Не получилось включить микрофон')}return true},
  fapply:()=>{const pl=fPlan();if(!pl){toast('Впиши ккал');return true}const day=F.d,m=dayPlan(pkey(day)).meals.find(x=>x.slot===F.s);
    S.skip=S.skip||{};S.skip[dk_(day,F.s)]=1;const L=S.extra[day]=S.extra[day]||[];L.push({id:Date.now().toString(36),n:(F.n||'Свободный приём').trim().slice(0,80),k:r0(parseNum(F.k)),p:r0(parseNum(F.p)),f:r0(parseNum(F.f)),c:r0(parseNum(F.c)),t:m?m.time:'13:00',s:F.s});
    pl.R.forEach(r=>{if(r.items.some((i,n)=>!r.base[n]||i.q!==r.base[n].q)||r.items.length!==r.base.length){S.edits=S.edits||{};S.edits[dk_(day,r.slot)]=r.items.filter(i=>i.q>0).map(i=>[i.p,i.q])}});
    ED=null;F=null;cleanOld();save();toast('Свободный приём добавлен, день подогнан')},
  xmic:()=>{if(IS_APP){nVoice(t=>{X.eq=t;X.sel=null;const el=document.getElementById('eq');if(el)el.value=X.eq;const l=document.getElementById('elist');if(l)l.innerHTML=eatList()});return true}const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Голос не поддерживается — напиши название');return true}
    try{const r=new SR();r.lang='ru-RU';r.interimResults=false;r.maxAlternatives=1;toast('Говори…');r.onresult=e=>{X.eq=e.results[0][0].transcript;X.sel=null;const el=document.getElementById('eq');if(el)el.value=X.eq;const l=document.getElementById('elist');if(l)l.innerHTML=eatList()};
      r.onerror=()=>toast('Не расслышал — попробуй ещё раз или напиши');r.start()}catch(_){toast('Не получилось включить микрофон')}return true},
  xask:async()=>{const n=String(X.n||X.eq||'').trim();if(!n){toast('Сначала напиши, что съел');return true}
    const q='КБЖУ: '+n+'. Ответь одной строкой для вставки: РАЦИОН: название | ккал | белки | жиры | углеводы';
    try{await navigator.clipboard.writeText(q);X.more=true;toast('Скопировал вопрос — вставь Claude, ответ вставь сюда в «Строку от Claude»');render()}catch(_){toast('Не скопировалось')}return true},
  xclip:async()=>{try{X.line=await navigator.clipboard.readText()||'';X.more=true;fillFromLine();render()}catch(_){toast('Нет доступа к буферу — вставь долгим нажатием')}return true},
  xsave:()=>{const L=S.extra[viewDate]=S.extra[viewDate]||[],now=viewDate===dkey(appNow())?pad(new Date().getHours())+':'+pad(new Date().getMinutes()):'13:00';let n=0;
    let lines=parseLines(X.line);if(lines.length===1&&!lines[0].plan&&X.auto)lines=[]; // поля уже заполнены из строки (и, может, поправлены) — берём их
    lines.forEach(x=>{if(x.plan){S.done[dk_(viewDate,x.plan)]=1;n++;return}L.push({id:Date.now().toString(36)+n,n:x.n,k:x.k,p:x.p,f:x.f,c:x.c,t:x.t||X.t||now,s:X.s});xRemember(x.n,x.k,x.p,x.f,x.c);n++});
    if(!lines.length){const por=parseNum(X.por)||1,k=parseNum(X.k);if(!X.n.trim()||!k){toast('Нужны название и калории');return true}
      if(X.where==='out'&&!X.fromList)xRemember(X.n,k,parseNum(X.p),parseNum(X.f),parseNum(X.c));
      const eid=Date.now().toString(36),XL=X.where==='out'?[]:xList();
      L.push({id:eid,n:X.n.trim()+(por!==1?' ×'+String(por).replace('.',','):''),k:r0(k*por),p:r0(parseNum(X.p)*por),f:r0(parseNum(X.f)*por),c:r0(parseNum(X.c)*por),t:X.t||now,s:X.s,pid:XL.length?XL[0].id:undefined});n=1;
      if(XL.length){const tt=X.t||now,[hh,mm]=tt.split(':').map(Number);S.eaten=S.eaten||[];XL.forEach(it=>S.eaten.push({id:eid,t:pkey(viewDate).getTime()+((hh||0)*60+(mm||0))*60000,p:it.id,q:it.q*por}))}}
    if(X.sel!=null&&X.fromList&&!lines.length)xUse(X.sel,parseNum(X.gq)||1);
    if(!L.length)delete S.extra[viewDate];xOpen='';cleanOld();save();toast('Добавлено: '+n)},
  xdel:d=>{S.eaten=(S.eaten||[]).filter(e=>e.id!==d.id);const L=(S.extra[viewDate]||[]).filter(x=>x.id!==d.id);if(L.length)S.extra[viewDate]=L;else delete S.extra[viewDate];save()},
  upd:()=>{doUpdate();return true},
  updcheck:()=>{checkUpdate(true);return true}
};
function buzz(){try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}
function cleanOld(){const cut=dkey(addDays(appNow(),-120));S.eaten=(S.eaten||[]).filter(e=>e.t>Date.now()-120*864e5);['skip','edits','rec','meth','dswap','huse'].forEach(n=>Object.keys(S[n]||{}).forEach(k=>{if(k<cut)delete S[n][k]}));Object.keys(S.swaps).forEach(k=>{if(k<cut)delete S.swaps[k]});Object.keys(S.extra).forEach(k=>{if(k<cut)delete S.extra[k]})}
function clean(){const keep=dkey(addDays(shopCycle(),-14));['left','bulk','chk','shx'].forEach(n=>Object.keys(S[n]||{}).forEach(k=>{if(k<keep)delete S[n][k]}))}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');if(!el)return;const fn=A[el.dataset.a];if(!fn)return;
  const r=fn(el.dataset,el,e);if(r!==true)render();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&SH){SH=null;render()}});
let tsx=0,tsy=0,tsok=false;
document.addEventListener('touchstart',e=>{if(tab!=='today'||e.touches.length!==1){tsok=false;return}const t=e.target;tsok=!t.closest('input,select,textarea,.mpanel,.picks,.strip,.weeknav,details');tsx=e.touches[0].clientX;tsy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(!tsok)return;tsok=false;const t=e.changedTouches[0],dx=t.clientX-tsx,dy=t.clientY-tsy;
  if(Math.abs(dx)>70&&Math.abs(dy)<Math.abs(dx)*0.5){viewDate=dkey(addDays(pkey(viewDate),dx<0?1:-1));editOpen='';xOpen='';const app=document.getElementById('app');app.classList.remove('sl','sr');render();void app.offsetWidth;app.classList.add(dx<0?'sl':'sr')}},{passive:true});
document.addEventListener('toggle',e=>{if(e.target.id&&e.target.id.startsWith('mo-')){const id=e.target.id.slice(3),was=!!moreOpen[id];moreOpen[id]=e.target.open;if(LAZY[id]&&e.target.open&&!was)render()}if(e.target.id==='wkbox')window._openWk=e.target.open;if(e.target.id==='xmore')X.more=e.target.open;if(e.target.id==='shopmore')window._openMore=e.target.open;if(e.target.id==='leftbox')window._openLeft=e.target.open;if(e.target.id==='bulkbox')window._openBulk=e.target.open},true);
document.addEventListener('input',e=>{const el=e.target,k=el.dataset&&el.dataset.in;if(k==='shf'&&SH)SH[el.dataset.k]=el.value;if(k==='hometext')window._homeText=el.value;if(k==='homeall')window._homeAll=el.checked;if(k==='pkchick'){S.pkSkip=S.pkSkip||{};S.pkSkip.chicken=el.checked?1:0;save();return}if(k==='eq'){X.eq=el.value;X.sel=null;const l=document.getElementById('elist');if(l)l.innerHTML=eatList();const g=document.getElementById('egq');if(g)g.closest('.xrow').remove()}if(k==='egq'){X.gq=el.value;eFill()}if(k==='mf'&&MF){MF[el.dataset.k]=el.value;if(el.dataset.k==='u')render()}if(k==='mfq'){mfQ=el.value;const l=document.getElementById('mflist');if(l){const t=document.createElement('div');t.innerHTML=mfListHtml();const n=t.querySelector('#mflist');if(n)l.innerHTML=n.innerHTML}}if(k==='ff'&&F){F[el.dataset.k]=el.value;if(el.dataset.k==='n')F.fromList=0;fUpd()}if(k==='fday'&&F){F.d=el.value;const ms=dayPlan(pkey(F.d)).meals.filter(m=>fOpen(F.d,m)),m=ms.find(x=>x.slot==='dinner')||ms[0];F.s=m?m.slot:'';render()}if(k==='xf'){X[el.dataset.k]=el.value;if(el.dataset.k==='line')fillFromLine();if(el.dataset.k==='n'){X.fromList=0;xSugUpd()}}
  if(k==='recsel'){const dk=el.dataset.d,key=dk+'|'+el.dataset.s;if(!guard(dk)){render();return}S.rec=S.rec||{};if(el.value)S.rec[key]=el.value;else delete S.rec[key];delete S.edits[key];delete S.swaps[key];ED=null;save();render();toast(el.value?'Блюдо: '+RECBY[el.value][1]:'По плану')}
  if(k==='edg'&&ED){ED.items[+el.dataset.i][1]=Math.max(0,parseNum(el.value))}
  if(k==='edadd'&&ED&&el.value){const p=PR[el.value];ED.items.push([el.value,p.u==='шт'?1:(el.value==='oil'?5:el.value==='protein'?30:100)]);render()}
  if(k==='xprod'){X.pid=el.value;if(el.value){const pq=document.getElementById('xpq');if(pq){pq.placeholder=PR[el.value].u;if(!X.pq)pq.focus()}}fillFromProduct();xHintUpd()}
  if(k==='xpq'){X.pq=el.value;fillFromProduct();xHintUpd()}
  if(k==='xpre'&&el.value!==''){const p=PRESETS[+el.value];Object.assign(X,{fromList:1,n:p[0]+' ('+p[1]+')',k:String(p[2]),p:String(p[3]),f:String(p[4]),c:String(p[5])});render()}});
document.addEventListener('change',e=>{const el=e.target;
  if(el.dataset&&el.dataset.in==='bload'){filePick=0;const f=el.files&&el.files[0];el.value='';if(!f)return;const r=new FileReader();r.onload=()=>{try{const x=JSON.parse(r.result);if(!x||typeof x!=='object'||!('done' in x))throw 0;if(!confirm('Заменить текущие данные копией?'))return;S=Object.assign(def(),x);migrate();save();seedHome();seedReceipt();seedFix7();seedFix7b();render();toast('Копия загружена')}catch(_){toast('Это не копия «Рациона»')}};r.readAsText(f);return}if(el.dataset&&el.dataset.in==='edg'){render();return}if(el.dataset&&el.dataset.in==='leftg'){setHome(el.dataset.p,Math.max(0,Math.round(parseNum(el.value))));window._openLeft=true;clean();save();render()}
  if(el.dataset&&el.dataset.in==='leftadd'&&el.value){const p=PR[el.value];setHome(el.value,p.u==='шт'?1:p.shop||100);window._openLeft=true;save();render();toast('Добавлено: '+p.s+' — поправь количество')}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='w-in'){A.wsave();render()}});

/*__FOODS__*/
/*__NATIVE__*/
/*__V2__*/
/*__AI__*/
/*__TASTE__*/
/*__AIW__*/
/* ===== Офлайн и обновления ===== */
async function checkUpdate(manual){
  if(IS_APP)return appCheckUpdate(manual);
  if(!navigator.onLine){if(manual)toast('Нет интернета');return}
  try{const r=await fetch('index.html?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const m=(await r.text()).match(/APP_VERSION='([^']+)'/);
    if(m&&m[1]!==APP_VERSION){updReady=true;render();if(manual)toast('Есть версия '+m[1])}else if(manual)toast('У тебя последняя версия')}catch(_){if(manual)toast('Не получилось проверить')}
}
async function doUpdate(){
  if(IS_APP)return appDoUpdate();
  try{const r=await fetch('index.html?v='+Date.now(),{cache:'no-store'});if(r.ok&&window.caches){for(const k of await caches.keys()){const c=await caches.open(k);await c.put(new URL('index.html',location.href).href,r.clone())}}}catch(_){}
  try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg)await reg.update()}catch(_){}
  location.reload();
}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if(!IS_APP&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
// 6.0: Рацион полностью самостоятельный — данные пишет только он сам, хранилище при возврате не перечитываем
let filePick=0;document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('label[for=bload],#bload'))filePick=Date.now()},true);
// вернулись в приложение: если сутки сменились или не заходили 20+ минут, «Сегодня» открывается на сегодняшнем дне (на любой вкладке)
function resumeToday(){const tk=dkey(appNow()),away=Date.now()-(window._hiddenAt||Date.now());if(viewDate<tk||away>20*60e3||(tab==='today'&&viewDate>tk&&away>20*60e3))viewDate=tk;if(menuSel<tk&&away>20*60e3)menuSel=tk;if(!document.activeElement.matches('input,textarea,select'))render()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){window._hiddenAt=Date.now();return}if(document.visibilityState==='visible'){if(shopMode&&navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>wakeLock=w).catch(()=>{});resumeToday()}});
setInterval(()=>{if(tab==='today'&&!document.activeElement.matches('input,textarea,select'))render()},60000);
seedHome();
seedReceipt();
seedFix7();
seedFix7b();
seedFix8();
seedFix9();
seedFix10();
seedFix11();
seedFix12();
seedFix13();
seedFix14();
seedFix15();
seedFix16();seedFix17();seedFix18();seedFix19();seedFix20();seedFix21();
applyTheme();
render();
tmTick(true);tmAwake();
nInit();bkRefresh();

