//#region subway stops
const redLineStations = [
  //#region Академмістечко
  {
    "id": 1727933858,
    "lat": 50.466068,
    "lon": 30.3548758,
    "name": "Академмістечко"
  },
  {
    "id": 1727933865,
    "lat": 50.4655422,
    "lon": 30.3558092,
    "name": "Академмістечко"
  },
  {
    "id": 1727933898,
    "lat": 50.4642786,
    "lon": 30.355304,
    "name": "Академмістечко"
  },
  {
    "id": 3766794999,
    "lat": 50.4640015,
    "lon": 30.3559025,
    "name": "Академмістечко"
  },
  {
    "id": 3881490422,
    "lat": 50.4653429,
    "lon": 30.3548777,
    "name": "Академмістечко"
  },
  {
    "id": 3924962610,
    "lat": 50.4643458,
    "lon": 30.3548064,
    "name": "Академмістечко"
  },
  {
    "id": 3924962611,
    "lat": 50.4638803,
    "lon": 30.3548543,
    "name": "Академмістечко"
  },
  {
    "id": 4134386725,
    "lat": 50.4658902,
    "lon": 30.3558146,
    "name": "Академмістечко"
  },
  //#endregion Академмістечко
  //#region Житомирська
  {
    "id": 3130950720,
    "lat": 50.456445,
    "lon": 30.3663593,
    "name": "Житомирська"
  },
  {
    "id": 3130950721,
    "lat": 50.4564573,
    "lon": 30.3668599,
    "name": "Житомирська"
  },
  {
    "id": 3168330170,
    "lat": 50.4560735,
    "lon": 30.3649266,
    "name": "Житомирська"
  },
  {
    "id": 3168330171,
    "lat": 50.4560197,
    "lon": 30.3641521,
    "name": "Житомирська"
  },
  {
    "id": 3168330177,
    "lat": 50.4557122,
    "lon": 30.364568,
    "name": "Житомирська"
  },
  {
    "id": 3168330179,
    "lat": 50.4556606,
    "lon": 30.3637106,
    "name": "Житомирська"
  },
  {
    "id": 3168330221,
    "lat": 50.4566543,
    "lon": 30.3645724,
    "name": "Житомирська"
  },
  //#endregion Житомирська
  //#region Святошин
  {
    "id": 1328523812,
    "lat": 50.4577606,
    "lon": 30.3898692,
    "name": "Святошин"
  },
  {
    "id": 1639203064,
    "lat": 50.4574576,
    "lon": 30.3920487,
    "name": "Святошин"
  },
  {
    "id": 1639203096,
    "lat": 50.4578792,
    "lon": 30.3917728,
    "name": "Святошин"
  },
  {
    "id": 1678902677,
    "lat": 50.4574331,
    "lon": 30.3916124,
    "name": "Святошин"
  },
  {
    "id": 1678902688,
    "lat": 50.4578003,
    "lon": 30.3884145,
    "name": "Святошин"
  },
  {
    "id": 1678902706,
    "lat": 50.4578134,
    "lon": 30.3888375,
    "name": "Святошин"
  },
  {
    "id": 1678902714,
    "lat": 50.4578592,
    "lon": 30.389307,
    "name": "Святошин"
  },
  {
    "id": 1678902723,
    "lat": 50.4579826,
    "lon": 30.3879578,
    "name": "Святошин"
  },
  {
    "id": 1678902752,
    "lat": 50.4582405,
    "lon": 30.3883744,
    "name": "Святошин"
  },
  {
    "id": 1678902753,
    "lat": 50.4581724,
    "lon": 30.387453,
    "name": "Святошин"
  },
  {
    "id": 1678902766,
    "lat": 50.4582206,
    "lon": 30.388778,
    "name": "Святошин"
  },
  {
    "id": 3077955119,
    "lat": 50.4580188,
    "lon": 30.3919774,
    "name": "Святошин"
  },
  {
    "id": 3767470666,
    "lat": 50.4582785,
    "lon": 30.3872609,
    "name": "Святошин"
  },
  {
    "id": 3767470667,
    "lat": 50.4584317,
    "lon": 30.3874445,
    "name": "Святошин"
  },
  //#endregion Святошин
  //#region Нивки
  {
    "id": 1291907347,
    "lat": 50.4592404,
    "lon": 30.4065534,
    "name": "Нивки"
  },
  {
    "id": 1752257609,
    "lat": 50.459435,
    "lon": 30.4062167,
    "name": "Нивки"
  },
  {
    "id": 1752257612,
    "lat": 50.4581479,
    "lon": 30.4030679,
    "name": "Нивки"
  },
  {
    "id": 1752257614,
    "lat": 50.459367,
    "lon": 30.4053148,
    "name": "Нивки"
  },
  {
    "id": 1752257621,
    "lat": 50.4587687,
    "lon": 30.402902,
    "name": "Нивки"
  },
  {
    "id": 1752257623,
    "lat": 50.4581684,
    "lon": 30.4034073,
    "name": "Нивки"
  },
  //#endregion Нивки
  //#region Берестейська
  {
    "id": 1328523810,
    "lat": 50.4590009,
    "lon": 30.4207476,
    "name": "Берестейська"
  },
  {
    "id": 1798189702,
    "lat": 50.4589845,
    "lon": 30.4195866,
    "name": "Берестейська"
  },
  {
    "id": 1798189704,
    "lat": 50.4586199,
    "lon": 30.419744,
    "name": "Берестейська"
  },
  {
    "id": 2028869476,
    "lat": 50.4588152,
    "lon": 30.4209516,
    "name": "Берестейська"
  },
  //#endregion Берестейська
  {
    "id": 3080215266,
    "lat": 50.4548901,
    "lon": 30.4454775,
    "name": "Шулявська"
  },
  {
    "id": 7625853987,
    "lat": 50.45089,
    "lon": 30.466306,
    "name": "Політехнічний інститут"
  },
  {
    "id": 1302493986,
    "lat": 50.4416598,
    "lon": 30.4883935,
    "name": "Вокзальна"
  },
  {
    "id": 255368753,
    "lat": 50.4443335,
    "lon": 30.5059279,
    "name": "Університет"
  },
  //#region Театральна
  {
    "id": 1297629651,
    "lat": 50.4454532,
    "lon": 30.5175883,
    "name": "Театральна"
  },
  {
    "id": 1297629664,
    "lat": 50.4453147,
    "lon": 30.5184772,
    "name": "Театральна"
  },
  {
    "id": 1297629744,
    "lat": 50.4451159,
    "lon": 30.5184035,
    "name": "Театральна"
  },
  {
    "id": 2705686410,
    "lat": 50.4451822,
    "lon": 30.517993,
    "name": "Театральна"
  },
  {
    "id": 4087901981,
    "lat": 50.4452606,
    "lon": 30.5175032,
    "name": "Театральна"
  },
  //#endregion Театральна
  //#region Хрещатик
  {
    "id": 1485646305,
    "lat": 50.4471462,
    "lon": 30.5270543,
    "name": "Хрещатик"
  },
  {
    "id": 3916013414,
    "lat": 50.4478194,
    "lon": 30.5287284,
    "name": "Хрещатик"
  },
  {
    "id": 4621837155,
    "lat": 50.4471203,
    "lon": 30.5228096,
    "name": "Хрещатик"
  },
  //#endregion Хрещатик
  {
    "id": 500876931,
    "lat": 50.444314,
    "lon": 30.5455973,
    "name": "Арсенальна"
  },
  //#region Дніпро
  {
    "id": 1727184518,
    "lat": 50.4409591,
    "lon": 30.5587815,
    "name": "Дніпро"
  },
  {
    "id": 1727184531,
    "lat": 50.4411775,
    "lon": 30.5586187,
    "name": "Дніпро"
  },
  //#endregion Дніпро
  //#region Гідропарк
  {
    "id": 1674619963,
    "lat": 50.4459593,
    "lon": 30.5757825,
    "name": "Гідропарк"
  },
  {
    "id": 1727164864,
    "lat": 50.4455804,
    "lon": 30.5760474,
    "name": "Гідропарк"
  },
  {
    "id": 1727164919,
    "lat": 50.4468526,
    "lon": 30.5776125,
    "name": "Гідропарк"
  },
  //#endregion Гідропарк
  //#region Лівобережна
  {
    "id": 1011176934,
    "lat": 50.4513713,
    "lon": 30.5973694,
    "name": "Лівобережна"
  },
  {
    "id": 1670473289,
    "lat": 50.4519462,
    "lon": 30.5993802,
    "name": "Лівобережна"
  },
  //#endregion Лівобережна
  //#region Дарниця
  {
    "id": 256370846,
    "lat": 50.4565082,
    "lon": 30.6134276,
    "name": "Дарниця"
  },
  {
    "id": 278878704,
    "lat": 50.4560132,
    "lon": 30.6138305,
    "name": "Дарниця"
  },
  {
    "id": 278878705,
    "lat": 50.4561023,
    "lon": 30.6141645,
    "name": "Дарниця"
  },
  {
    "id": 278878707,
    "lat": 50.4566045,
    "lon": 30.6137883,
    "name": "Дарниця"
  },
  {
    "id": 1152597360,
    "lat": 50.4552351,
    "lon": 30.6119991,
    "name": "Дарниця"
  },
  //#endregion Дарниця
  //#region Чернігівська
  {
    "id": 9872205231,
    "lat": 50.4599525,
    "lon": 30.6306561,
    "name": "Чернігівська"
  },
  {
    "id": 9872205234,
    "lat": 50.45999,
    "lon": 30.6306309,
    "name": "Чернігівська"
  },
  {
    "id": 9876721734,
    "lat": 50.4597996,
    "lon": 30.6299095,
    "name": "Чернігівська"
  },
  {
    "id": 9876721735,
    "lat": 50.4597627,
    "lon": 30.629934,
    "name": "Чернігівська"
  },
  //#endregion Чернігівська
  //#region Лісова
  {
    "id": 1322052816,
    "lat": 50.4649161,
    "lon": 30.6439039,
    "name": "Лісова"
  },
  {
    "id": 1322052835,
    "lat": 50.4640916,
    "lon": 30.6444445,
    "name": "Лісова"
  },
  {
    "id": 1322052848,
    "lat": 50.464568,
    "lon": 30.644533,
    "name": "Лісова"
  },
  {
    "id": 1484941554,
    "lat": 50.4651672,
    "lon": 30.6466171,
    "name": "Лісова"
  },
  {
    "id": 2917053647,
    "lat": 50.4655913,
    "lon": 30.6466134,
    "name": "Лісова"
  },
  //#endregion Лісова
];

const greenLineStations = [
  //#region Сирець
  {
    "id": 11348254134,
    "lat": 50.4764342,
    "lon": 30.4306046,
    "name": "Сирець"
  },
  {
    "id": 11348254135,
    "lat": 50.4763166,
    "lon": 30.4306597,
    "name": "Сирець"
  },
  //#endregion Сирець
  //#region Дорогожичі
  {
    "id": 1760209700,
    "lat": 50.4732179,
    "lon": 30.4482691,
    "name": "Дорогожичі"
  },
  {
    "id": 1760209704,
    "lat": 50.473438,
    "lon": 30.4492361,
    "name": "Дорогожичі"
  },
  {
    "id": 1760209719,
    "lat": 50.4737702,
    "lon": 30.4485693,
    "name": "Дорогожичі"
  },
  {
    "id": 3011265315,
    "lat": 50.4740007,
    "lon": 30.4486811,
    "name": "Дорогожичі"
  },
  {
    "id": 13281501491,
    "lat": 50.4739844,
    "lon": 30.4490307,
    "name": "Дорогожичі"
  },
  {
    "id": 13281501492,
    "lat": 50.4731264,
    "lon": 30.4489135,
    "name": "Дорогожичі"
  },
  //#endregion Дорогожичі
  //#region Лукʼянівська
  {
    "id": 1232861118,
    "lat": 50.4625285,
    "lon": 30.4818969,
    "name": "Лукʼянівська"
  },
  {
    "id": 2770760740,
    "lat": 50.4623212,
    "lon": 30.4815894,
    "name": "Лукʼянівська"
  },
  //#endregion Лукʼянівська
  //#region Золоті ворота
  {
    "id": 1005420968,
    "lat": 50.4484597,
    "lon": 30.5135561,
    "name": "Золоті ворота"
  },
  {
    "id": 1662636989,
    "lat": 50.448067,
    "lon": 30.5139657,
    "name": "Золоті ворота"
  },
  {
    "id": 3541551451,
    "lat": 50.4484644,
    "lon": 30.5135285,
    "name": "Золоті ворота"
  },
  {
    "id": 3541551453,
    "lat": 50.4484696,
    "lon": 30.5134978,
    "name": "Золоті ворота"
  },
  //#endregion Золоті ворота
  //#region Палац Спорту
  {
    "id": 581314048,
    "lat": 50.4380583,
    "lon": 30.5206007,
    "name": "Палац Спорту"
  },
  {
    "id": 581314064,
    "lat": 50.4378584,
    "lon": 30.5209747,
    "name": "Палац Спорту"
  },
  {
    "id": 581314087,
    "lat": 50.4381214,
    "lon": 30.5211484,
    "name": "Палац Спорту"
  },
  {
    "id": 581314178,
    "lat": 50.438359,
    "lon": 30.5208038,
    "name": "Палац Спорту"
  },
  //#endregion Палац Спорту
  //#region Кловська
  {
    "id": 2023187932,
    "lat": 50.4368656,
    "lon": 30.5312971,
    "name": "Кловська"
  },
  {
    "id": 2023187944,
    "lat": 50.4369829,
    "lon": 30.5323219,
    "name": "Кловська"
  },
  {
    "id": 2023187949,
    "lat": 50.4371261,
    "lon": 30.5315237,
    "name": "Кловська"
  },
  //#endregion Кловська
  //#region Печерська
  {
    "id": 3080234404,
    "lat": 50.4274282,
    "lon": 30.5388362,
    "name": "Печерська"
  },
  {
    "id": 3080236754,
    "lat": 50.4278497,
    "lon": 30.5392639,
    "name": "Печерська"
  },
  //#endregion Печерська
  //#region Звіринецька
  {
    "id": 1427352539,
    "lat": 50.417967,
    "lon": 30.5449363,
    "name": "Звіринецька"
  },
  {
    "id": 1427352542,
    "lat": 50.4182,
    "lon": 30.5453894,
    "name": "Звіринецька"
  },
  {
    "id": 1427352546,
    "lat": 50.4182499,
    "lon": 30.5446489,
    "name": "Звіринецька"
  },
  {
    "id": 1427352549,
    "lat": 50.418451,
    "lon": 30.5450304,
    "name": "Звіринецька"
  },
  //#endregion Звіринецька
  //#region Видубичі
  {
    "id": 1307050667,
    "lat": 50.4024824,
    "lon": 30.5601058,
    "name": "Видубичі"
  },
  {
    "id": 1307050669,
    "lat": 50.4017726,
    "lon": 30.5614514,
    "name": "Видубичі"
  },
  {
    "id": 1307050683,
    "lat": 50.4012062,
    "lon": 30.5622928,
    "name": "Видубичі"
  },
  {
    "id": 1307050684,
    "lat": 50.4013465,
    "lon": 30.5629467,
    "name": "Видубичі"
  },
  {
    "id": 1738394642,
    "lat": 50.401617,
    "lon": 30.5610124,
    "name": "Видубичі"
  },
  {
    "id": 2486088724,
    "lat": 50.4006386,
    "lon": 30.5617082,
    "name": "Видубичі"
  },
  //#endregion Видубичі
  //#region Славутич
  {
    "id": 256558221,
    "lat": 50.3945193,
    "lon": 30.6042097,
    "name": "Славутич"
  },
  {
    "id": 811679818,
    "lat": 50.3939085,
    "lon": 30.6041619,
    "name": "Славутич"
  },
  //#endregion Славутич
  //#region Осокорки
  {
    "id": 1412276807,
    "lat": 50.3952841,
    "lon": 30.6156044,
    "name": "Осокорки"
  },
  {
    "id": 1412276810,
    "lat": 50.3956395,
    "lon": 30.6149723,
    "name": "Осокорки"
  },
  {
    "id": 1412276812,
    "lat": 50.3957077,
    "lon": 30.615434,
    "name": "Осокорки"
  },
  {
    "id": 1412276817,
    "lat": 50.395218,
    "lon": 30.6151452,
    "name": "Осокорки"
  },
  {
    "id": 1439416578,
    "lat": 50.3958699,
    "lon": 30.6165295,
    "name": "Осокорки"
  },
  {
    "id": 1439416580,
    "lat": 50.3959346,
    "lon": 30.6169656,
    "name": "Осокорки"
  },
  {
    "id": 4998617651,
    "lat": 50.395444,
    "lon": 30.6166725,
    "name": "Осокорки"
  },
  {
    "id": 4998617652,
    "lat": 50.3955155,
    "lon": 30.6171336,
    "name": "Осокорки"
  },
  //#endregion Осокорки
  //#region Позняки
  {
    "id": 384782362,
    "lat": 50.3985303,
    "lon": 30.6331954,
    "name": "Позняки"
  },
  {
    "id": 412975103,
    "lat": 50.3983053,
    "lon": 30.635849,
    "name": "Позняки"
  },
  {
    "id": 412975105,
    "lat": 50.3977555,
    "lon": 30.6361132,
    "name": "Позняки"
  },
  {
    "id": 413008861,
    "lat": 50.3985993,
    "lon": 30.6336875,
    "name": "Позняки"
  },
  {
    "id": 413017175,
    "lat": 50.3975648,
    "lon": 30.6365912,
    "name": "Позняки"
  },
  {
    "id": 534470944,
    "lat": 50.397503,
    "lon": 30.6337213,
    "name": "Позняки"
  },
  {
    "id": 534470947,
    "lat": 50.3980148,
    "lon": 30.6338091,
    "name": "Позняки"
  },
  {
    "id": 534470951,
    "lat": 50.3979547,
    "lon": 30.6334438,
    "name": "Позняки"
  },
  //#endregion Позняки
  //#region Харківська
  {
    "id": 1648543881,
    "lat": 50.4007631,
    "lon": 30.6512117,
    "name": "Харківська"
  },
  {
    "id": 1851357245,
    "lat": 50.4010884,
    "lon": 30.6529964,
    "name": "Харківська"
  },
  {
    "id": 1851357247,
    "lat": 50.4011444,
    "lon": 30.6533477,
    "name": "Харківська"
  },
  {
    "id": 1851357248,
    "lat": 50.4014496,
    "lon": 30.6528656,
    "name": "Харківська"
  },
  {
    "id": 1851357249,
    "lat": 50.4015003,
    "lon": 30.6531972,
    "name": "Харківська"
  },
  {
    "id": 8770211150,
    "lat": 50.3998519,
    "lon": 30.6508314,
    "name": "Харківська"
  },
  {
    "id": 10312828354,
    "lat": 50.4000145,
    "lon": 30.6504335,
    "name": "Харківська"
  },
  //#endregion Харківська
  //#region Вирлиця
  {
    "id": 932334504,
    "lat": 50.4034184,
    "lon": 30.6661893,
    "name": "Вирлиця"
  },
  {
    "id": 932334510,
    "lat": 50.4030023,
    "lon": 30.6658001,
    "name": "Вирлиця"
  },
  {
    "id": 932334512,
    "lat": 50.4030474,
    "lon": 30.6662733,
    "name": "Вирлиця"
  },
  {
    "id": 6371218589,
    "lat": 50.4033744,
    "lon": 30.6657483,
    "name": "Вирлиця"
  },
  //#endregion Вирлиця
  //#region Бориспільська
  {
    "id": 1608663343,
    "lat": 50.4041197,
    "lon": 30.6849565,
    "name": "Бориспільська"
  },
  {
    "id": 1608663346,
    "lat": 50.4042616,
    "lon": 30.6856417,
    "name": "Бориспільська"
  },
  {
    "id": 1610521333,
    "lat": 50.4034404,
    "lon": 30.6851746,
    "name": "Бориспільська"
  },
  {
    "id": 1610536969,
    "lat": 50.4034817,
    "lon": 30.6822299,
    "name": "Бориспільська"
  },
  {
    "id": 1610536987,
    "lat": 50.4035093,
    "lon": 30.6829752,
    "name": "Бориспільська"
  },
  //#endregion Бориспільська
  //#region Червоний Хутір
  {
    "id": 307975000,
    "lat": 50.4093003,
    "lon": 30.6943739,
    "name": "Червоний Хутір"
  },
  {
    "id": 1327857790,
    "lat": 50.409436,
    "lon": 30.6945978,
    "name": "Червоний Хутір"
  },
  {
    "id": 1327857798,
    "lat": 50.4099812,
    "lon": 30.6968511,
    "name": "Червоний Хутір"
  },
  {
    "id": 1327857829,
    "lat": 50.4089479,
    "lon": 30.6954336,
    "name": "Червоний Хутір"
  },
  {
    "id": 1327857886,
    "lat": 50.4096334,
    "lon": 30.6972033,
    "name": "Червоний Хутір"
  },
  //#endregion Червоний Хутір
];

const blueLineStations = [
  //#region Героїв Дніпра
  {
    "id": 6264613282,
    "lat": 50.5228562,
    "lon": 30.4987695,
    "name": "Героїв Дніпра"
  },
  {
    "id": 6264613283,
    "lat": 50.5228537,
    "lon": 30.499037,
    "name": "Героїв Дніпра"
  },
  //#endregion Героїв Дніпра
  //#region Оболонь
  {
    "id": 661433274,
    "lat": 50.5010221,
    "lon": 30.4974699,
    "name": "Оболонь"
  },
  {
    "id": 661433277,
    "lat": 50.5007732,
    "lon": 30.4989644,
    "name": "Оболонь"
  },
  {
    "id": 661433994,
    "lat": 50.5006545,
    "lon": 30.4974598,
    "name": "Оболонь"
  },
  {
    "id": 747746425,
    "lat": 50.5020915,
    "lon": 30.4975208,
    "name": "Оболонь"
  },
  {
    "id": 747746426,
    "lat": 50.5024019,
    "lon": 30.4975274,
    "name": "Оболонь"
  },
  {
    "id": 747746427,
    "lat": 50.5024494,
    "lon": 30.4989934,
    "name": "Оболонь"
  },
  {
    "id": 747746429,
    "lat": 50.5020933,
    "lon": 30.4989988,
    "name": "Оболонь"
  },
  //#endregion Оболонь
  //#region Мінська
  {
    "id": 751970848,
    "lat": 50.5131582,
    "lon": 30.499286,
    "name": "Мінська"
  },
  {
    "id": 933296453,
    "lat": 50.511407,
    "lon": 30.497834,
    "name": "Мінська"
  },
  {
    "id": 933296464,
    "lat": 50.5113847,
    "lon": 30.4992864,
    "name": "Мінська"
  },
  {
    "id": 933296466,
    "lat": 50.5128694,
    "lon": 30.4978104,
    "name": "Мінська"
  },
  {
    "id": 933296468,
    "lat": 50.5116497,
    "lon": 30.499294,
    "name": "Мінська"
  },
  {
    "id": 933296470,
    "lat": 50.5116015,
    "lon": 30.4978386,
    "name": "Мінська"
  },
  {
    "id": 933296474,
    "lat": 50.512853,
    "lon": 30.4992854,
    "name": "Мінська"
  },
  {
    "id": 933296475,
    "lat": 50.5131611,
    "lon": 30.4978137,
    "name": "Мінська"
  },
  //#endregion Мінська
  //#region Почайна
  {
    "id": 749160803,
    "lat": 50.4854387,
    "lon": 30.498395,
    "name": "Почайна"
  },
  {
    "id": 749161581,
    "lat": 50.4870406,
    "lon": 30.4983182,
    "name": "Почайна"
  },
  {
    "id": 749161986,
    "lat": 50.4870353,
    "lon": 30.4975269,
    "name": "Почайна"
  },
  {
    "id": 749163925,
    "lat": 50.4867274,
    "lon": 30.4983139,
    "name": "Почайна"
  },
  {
    "id": 5423208537,
    "lat": 50.4867312,
    "lon": 30.4975225,
    "name": "Почайна"
  },
  //#endregion Почайна
  //#region Тараса Шевченка
  {
    "id": 1676682656,
    "lat": 50.473578,
    "lon": 30.5041198,
    "name": "Тараса Шевченка"
  },
  {
    "id": 1676682658,
    "lat": 50.473317,
    "lon": 30.5045573,
    "name": "Тараса Шевченка"
  },
  {
    "id": 1676682659,
    "lat": 50.4735425,
    "lon": 30.5048988,
    "name": "Тараса Шевченка"
  },
  {
    "id": 2700043261,
    "lat": 50.4738146,
    "lon": 30.5044726,
    "name": "Тараса Шевченка"
  },
  //#endregion Тараса Шевченка
  //#region Контрактова площа
  {
    "id": 573838096,
    "lat": 50.4651888,
    "lon": 30.5168252,
    "name": "Контрактова площа"
  },
  {
    "id": 573838098,
    "lat": 50.4650491,
    "lon": 30.5166214,
    "name": "Контрактова площа"
  },
  {
    "id": 573838104,
    "lat": 50.4662298,
    "lon": 30.5124087,
    "name": "Контрактова площа"
  },
  {
    "id": 573838112,
    "lat": 50.4665161,
    "lon": 30.5121585,
    "name": "Контрактова площа"
  },
  {
    "id": 1166430811,
    "lat": 50.4652482,
    "lon": 30.5167248,
    "name": "Контрактова площа"
  },
  {
    "id": 1175709063,
    "lat": 50.465108,
    "lon": 30.5165202,
    "name": "Контрактова площа"
  },
  {
    "id": 1175709114,
    "lat": 50.4652944,
    "lon": 30.5161343,
    "name": "Контрактова площа"
  },
  {
    "id": 1233753918,
    "lat": 50.4666084,
    "lon": 30.5142043,
    "name": "Контрактова площа"
  },
  {
    "id": 1233753930,
    "lat": 50.4664074,
    "lon": 30.5145501,
    "name": "Контрактова площа"
  },
  {
    "id": 1297821993,
    "lat": 50.4661834,
    "lon": 30.51282,
    "name": "Контрактова площа"
  },
  {
    "id": 1297821997,
    "lat": 50.4661738,
    "lon": 30.5130007,
    "name": "Контрактова площа"
  },
  {
    "id": 1469178607,
    "lat": 50.4668243,
    "lon": 30.5133003,
    "name": "Контрактова площа"
  },
  {
    "id": 1528055001,
    "lat": 50.4651495,
    "lon": 30.5158384,
    "name": "Контрактова площа"
  },
  {
    "id": 2737027140,
    "lat": 50.4665692,
    "lon": 30.5134874,
    "name": "Контрактова площа"
  },
  {
    "id": 11724271467,
    "lat": 50.4668379,
    "lon": 30.5122353,
    "name": "Контрактова площа"
  },
  //#endregion Контрактова площа
  //#region Поштова площа
  {
    "id": 1355016691,
    "lat": 50.4589063,
    "lon": 30.5247202,
    "name": "Поштова площа"
  },
  {
    "id": 2439272990,
    "lat": 50.4597027,
    "lon": 30.5247767,
    "name": "Поштова площа"
  },
  //#endregion Поштова площа
  //#region Майдан Незалежності
  {
    "id": 1493568499,
    "lat": 50.4505516,
    "lon": 30.5250264,
    "name": "Майдан Незалежності"
  },
  {
    "id": 1578323663,
    "lat": 50.4501165,
    "lon": 30.5244434,
    "name": "Майдан Незалежності"
  },
  {
    "id": 1605526628,
    "lat": 50.4490136,
    "lon": 30.5233179,
    "name": "Майдан Незалежності"
  },
  {
    "id": 1605526633,
    "lat": 50.4492251,
    "lon": 30.5237893,
    "name": "Майдан Незалежності"
  },
  {
    "id": 1605526677,
    "lat": 50.4497441,
    "lon": 30.5233707,
    "name": "Майдан Незалежності"
  },
  {
    "id": 1605526690,
    "lat": 50.4499717,
    "lon": 30.5233962,
    "name": "Майдан Незалежності"
  },
  {
    "id": 1605526939,
    "lat": 50.450698,
    "lon": 30.5246548,
    "name": "Майдан Незалежності"
  },
  {
    "id": 4898192058,
    "lat": 50.4504872,
    "lon": 30.5238794,
    "name": "Майдан Незалежності"
  },
  {
    "id": 4898236403,
    "lat": 50.450281,
    "lon": 30.5236021,
    "name": "Майдан Незалежності"
  },
  {
    "id": 5666156579,
    "lat": 50.4496129,
    "lon": 30.523755,
    "name": "Майдан Незалежності"
  },
  //#endregion Майдан Незалежності
  //#region Площа Українських Героїв
  {
    "id": 1297629630,
    "lat": 50.4390859,
    "lon": 30.5166254,
    "name": "Площа Українських Героїв"
  },
  {
    "id": 1297629657,
    "lat": 50.439499,
    "lon": 30.5156196,
    "name": "Площа Українських Героїв"
  },
  {
    "id": 1297629722,
    "lat": 50.4396985,
    "lon": 30.5155987,
    "name": "Площа Українських Героїв"
  },
  {
    "id": 1297629750,
    "lat": 50.4394983,
    "lon": 30.5168037,
    "name": "Площа Українських Героїв"
  },
  {
    "id": 1297629757,
    "lat": 50.4392313,
    "lon": 30.5169391,
    "name": "Площа Українських Героїв"
  },
  {
    "id": 2667011149,
    "lat": 50.4392054,
    "lon": 30.5157926,
    "name": "Площа Українських Героїв"
  },
  {
    "id": 4093669829,
    "lat": 50.4395839,
    "lon": 30.5168985,
    "name": "Площа Українських Героїв"
  },
  //#endregion Площа Українських Героїв
  //#region Олімпійська
  {
    "id": 1874537503,
    "lat": 50.4320854,
    "lon": 30.5163618,
    "name": "Олімпійська"
  },
  {
    "id": 1874537504,
    "lat": 50.432135,
    "lon": 30.515922,
    "name": "Олімпійська"
  },
  {
    "id": 1874537506,
    "lat": 50.4322707,
    "lon": 30.5169194,
    "name": "Олімпійська"
  },
  {
    "id": 1874537507,
    "lat": 50.4323504,
    "lon": 30.5159211,
    "name": "Олімпійська"
  },
  {
    "id": 1874537508,
    "lat": 50.4324767,
    "lon": 30.5163705,
    "name": "Олімпійська"
  },
  //#endregion Олімпійська
  //#region Палац «Україна»
  {
    "id": 1438479231,
    "lat": 50.4206914,
    "lon": 30.5205839,
    "name": "Палац «Україна»"
  },
  {
    "id": 1438479232,
    "lat": 50.4207264,
    "lon": 30.5211042,
    "name": "Палац «Україна»"
  },
  {
    "id": 1438479239,
    "lat": 50.4209065,
    "lon": 30.5204435,
    "name": "Палац «Україна»"
  },
  {
    "id": 1438479241,
    "lat": 50.4209997,
    "lon": 30.5207228,
    "name": "Палац «Україна»"
  },
  //#endregion Палац «Україна»
  //#region Либідська
  {
    "id": 910576515,
    "lat": 50.4129341,
    "lon": 30.5233922,
    "name": "Либідська"
  },
  {
    "id": 910576520,
    "lat": 50.4136817,
    "lon": 30.5243879,
    "name": "Либідська"
  },
  {
    "id": 910576537,
    "lat": 50.4127605,
    "lon": 30.523624,
    "name": "Либідська"
  },
  {
    "id": 910576539,
    "lat": 50.4135442,
    "lon": 30.5240296,
    "name": "Либідська"
  },
  {
    "id": 910576544,
    "lat": 50.4130322,
    "lon": 30.5240605,
    "name": "Либідська"
  },
  {
    "id": 910576548,
    "lat": 50.4130759,
    "lon": 30.5242425,
    "name": "Либідська"
  },
  {
    "id": 1028124210,
    "lat": 50.413376,
    "lon": 30.5254768,
    "name": "Либідська"
  },
  {
    "id": 1028124238,
    "lat": 50.4131822,
    "lon": 30.5256082,
    "name": "Либідська"
  },
  //#endregion Либідська
  //#region Деміївська
  {
    "id": 1252590805,
    "lat": 50.4048147,
    "lon": 30.5176753,
    "name": "Деміївська"
  },
  {
    "id": 1252590807,
    "lat": 50.4044865,
    "lon": 30.517466,
    "name": "Деміївська"
  },
  {
    "id": 1427389038,
    "lat": 50.4046553,
    "lon": 30.5163614,
    "name": "Деміївська"
  },
  {
    "id": 1427389041,
    "lat": 50.4050822,
    "lon": 30.5165896,
    "name": "Деміївська"
  },
  //#endregion Деміївська
  //#region Голосіївська
  {
    "id": 1281903271,
    "lat": 50.3973123,
    "lon": 30.5093091,
    "name": "Голосіївська"
  },
  {
    "id": 1281903279,
    "lat": 50.3975917,
    "lon": 30.5104993,
    "name": "Голосіївська"
  },
  {
    "id": 1577100688,
    "lat": 50.3976728,
    "lon": 30.5086906,
    "name": "Голосіївська"
  },
  {
    "id": 1577100689,
    "lat": 50.3980504,
    "lon": 30.5098225,
    "name": "Голосіївська"
  },
  //#endregion Голосіївська
  //#region Васильківська
  {
    "id": 1436902362,
    "lat": 50.3936405,
    "lon": 30.4889183,
    "name": "Васильківська"
  },
  {
    "id": 1751014693,
    "lat": 50.3929249,
    "lon": 30.4868084,
    "name": "Васильківська"
  },
  {
    "id": 1751014698,
    "lat": 50.393188,
    "lon": 30.4865655,
    "name": "Васильківська"
  },
  {
    "id": 1879810609,
    "lat": 50.3934203,
    "lon": 30.4899316,
    "name": "Васильківська"
  },
  //#endregion Васильківська
  //#region Виставковий центр
  {
    "id": 1564306444,
    "lat": 50.3820491,
    "lon": 30.4776349,
    "name": "Виставковий центр"
  },
  {
    "id": 1564306455,
    "lat": 50.3822714,
    "lon": 30.4769727,
    "name": "Виставковий центр"
  },
  {
    "id": 8838223032,
    "lat": 50.381891,
    "lon": 30.4775365,
    "name": "Виставковий центр"
  },
  //#endregion Виставковий центр
  //#region Іподром
  {
    "id": 1954792348,
    "lat": 50.3757312,
    "lon": 30.4681637,
    "name": "Іподром"
  },
  {
    "id": 1954792349,
    "lat": 50.3763428,
    "lon": 30.4672239,
    "name": "Іподром"
  },
  {
    "id": 1984002199,
    "lat": 50.3770218,
    "lon": 30.4702223,
    "name": "Іподром"
  },
  //#endregion Іподром
  //#region Теремки
  {
    "id": 1337374363,
    "lat": 50.3662055,
    "lon": 30.4532522,
    "name": "Теремки"
  },
  {
    "id": 1337374367,
    "lat": 50.3666422,
    "lon": 30.4524334,
    "name": "Теремки"
  },
  {
    "id": 1337374370,
    "lat": 50.3668532,
    "lon": 30.4529621,
    "name": "Теремки"
  },
  {
    "id": 1337374381,
    "lat": 50.3666017,
    "lon": 30.4538586,
    "name": "Теремки"
  },
  {
    "id": 2522071790,
    "lat": 50.3672253,
    "lon": 30.4549012,
    "name": "Теремки"
  },
  {
    "id": 2522071791,
    "lat": 50.3675696,
    "lon": 30.4554063,
    "name": "Теремки"
  },
  //#endregion Теремки
];


//#endregion subway stops

//#region layers

//const luxMeds = L.layerGroup();
const schools = L.layerGroup();
//const biedronkas = L.layerGroup();
//const lidls = L.layerGroup();
//const malls = L.layerGroup();
const metroBlueLine = L.layerGroup();
const metroGreenLine = L.layerGroup();
const metroRedLine = L.layerGroup();

//#endregion layers

//#region icons
const mallIcon = L.IconMaterial.icon({
  icon: "local_mall",
  iconColor: "#FFF",
  markerColor: "rgba(255, 87, 51, 0.5)",
  //outlineColor: 'yellow',
  //outlineWidth: 1,
  iconSize: [31, 42], // Width and height of the icon
});

const schoolIcon = L.IconMaterial.icon({
  icon: "school",
  iconColor: "#000",
  markerColor: "rgba(255, 255, 0, 0.5)",
  outlineColor: "#000",
  outlineWidth: 1,
  iconSize: [31, 42], // Width and height of the icon
});

const makeSchoolIcon = (rank) => {
  return L.NumberIcon.icon({
    text: `${rank}`,
    iconColor: "#000",
    markerColor: "rgba(255, 255, 0, 0.5)",
    outlineColor: "#000",
    outlineWidth: 1,
    iconSize: [50, 64], // Width and height of the icon
  });
};

const lidlIcon = L.IconMaterial.icon({
  icon: "shopping_cart",
  iconColor: "#FFF",
  markerColor: "rgba(0, 0, 255, 0.5)",
  outlineColor: "#000",
  outlineWidth: 1,
  iconSize: [31, 42], // Width and height of the icon
});

const luxMedIcon = L.IconMaterial.icon({
  icon: "local_hospital",
  iconColor: "#FFF",
  markerColor: "#00ac35",
  outlineColor: "#000",
  outlineWidth: 1,
  iconSize: [31, 42], // Width and height of the icon
});

const redMetroStationIcon = L.divIcon({
  html: "<div style='background-color:#f00; color:#fff; font-size:12px; text-align:center; width:15px; height:15px;'>M</div>",
  iconSize: [15, 15],
  iconAnchor: [10, 10],
});

const greenMetroStationIcon = L.divIcon({
  html: "<div style='background-color:#0f0; color:#fff; font-size:12px; text-align:center; width:15px; height:15px;'>M</div>",
  iconSize: [15, 15],
  iconAnchor: [10, 10],
});

const blueMetroStationIcon = L.divIcon({
  html: "<div style='background-color:#00f; color:#fff; font-size:12px; text-align:center; width:15px; height:15px;'>M</div>",
  iconSize: [15, 15],
  iconAnchor: [10, 10],
});

//#endregion icons

//#region draw primitives
const drawLuxMed = (lat, lng) => {
  L.marker([lat, lng], { icon: luxMedIcon }).addTo(luxMeds);
  L.circle([lat, lng], {
    color: "transparent",
    fillColor: "#00ac35",
    fillOpacity: 0.3,
    radius: 1500,
  }).addTo(luxMeds);
};

const drawMall = (lat, lng) => {
  L.marker([lat, lng], { icon: mallIcon }).addTo(malls);
};

const drawLidl = (lat, lng) => {
  L.marker([lat, lng], { icon: lidlIcon }).addTo(lidls);
  L.circle([lat, lng], {
    color: "transparent",
    fillColor: "#015aa2",
    fillOpacity: 0.3,
    radius: 900,
  }).addTo(lidls);
};

const drawHouse = (lat, lng, rank) => {
  const icon = makeSchoolIcon(rank ?? 80);

  L.marker([lat, lng], { icon }).addTo(schools);

  L.circle([lat, lng], {
    color: "transparent",
    fillColor: "#fff200",
    fillOpacity: 0.3,
    radius: 500,
  }).addTo(schools);
};

const drawRedLineMetroStation = (lat, lng) => {
  L.marker([lat, lng], { icon: redMetroStationIcon }).addTo(metroRedLine);
};

const drawGreenLineMetroStation = (lat, lng) => {
  L.marker([lat, lng], { icon: greenMetroStationIcon }).addTo(metroGreenLine);
};

const drawBlueLineMetroStation = (lat, lng) => {
  L.marker([lat, lng], { icon: blueMetroStationIcon }).addTo(metroBlueLine);
};

//#endregion draw primitives

//#region layer content methods
const drawHouses = () => {
  // Капнист
  //drawHouse(50.457518, 30.437450, 30);
  // Борщагівська
  //drawHouse(50.448460, 30.469165, 23);
  // Havela 83d
  drawHouse(50.42768471257935, 30.42043054735181, '46/50');
  // Алекси Тихого
  //drawHouse(50.450133, 30.429801, 44);
  // Yaroslava Ivashkevycha St, 10
  //drawHouse(50.50499181598968, 30.45451828186324, 40);
  // Vasylenko 11
  drawHouse(50.4453642071018, 30.422396063642054, '48/41');

  // Heroyiv Kosmosu 1V
  drawHouse(50.43178710512602, 30.388514634334157, '43/50');
};

const drawLidls = () => {
  drawLidl(52.1972837, 20.8819242); // Władysława Jagiełły 6
  drawLidl(52.2088044, 20.9209835); // Plastyczna 12
  drawLidl(52.3055881, 21.0793137); // Malborska 45
  drawLidl(52.234969, 20.9762619); //  Wolska 19/25
  drawLidl(52.1812117, 21.0037798); // Wołoska 16
  drawLidl(52.2199509, 20.8952973); // Kopalniana 24
  drawLidl(52.2684999, 21.0611905); // Radzymińska 116
  drawLidl(52.2335538, 21.1125775); // Marii Rodziewiczówny 1
  drawLidl(52.2497079, 21.0342353); // Józefa Sierakowskiego 4
  drawLidl(52.204064, 21.0482004); // Czerniakowska 87A
  drawLidl(52.2885832, 20.9320583); // Jana Kasprowicza 117
  drawLidl(52.1863616, 21.0464363); // Aleja Gen. Władysława Sikorskiego 18
  drawLidl(52.3173287, 21.0374211); // Juranda ze Spychowa 32
  drawLidl(52.2600102, 20.9793484); // Ludwika Rydygiera 6
  drawLidl(52.2367352, 21.0215664); // Tamka 40
  drawLidl(52.2933257, 21.0816881); // Radzymińska 314
  drawLidl(52.2422648, 21.0989604); // Grochowska 47
  drawLidl(52.1443228, 21.0368207); // Rotmistrza Witolda Pileckiego 103
  drawLidl(52.2579807, 21.0415085); // Wileńska 14
  drawLidl(52.3180126, 20.9611604); // Myśliborska 94
  drawLidl(52.1913931, 20.9577727); // Aleja Krakowska 253
  drawLidl(52.2400665, 20.9140514); // Powstańców Śląskich 72
  drawLidl(52.1832138, 20.8933317); // Generała Kazimierza Sosnkowskiego 2
  drawLidl(52.2832435, 21.0325859); // Bolesławicka 2
  drawLidl(52.2700367, 20.9321717); // Josepha Conrada 1
  drawLidl(52.2769067, 21.0474759); // Borzymowska 26
  drawLidl(52.3078125, 21.0627736); // Przy Trasie 5
  drawLidl(52.2511906, 20.9388116); // Księcia Bolesława 1A
  drawLidl(52.1337226, 21.0515247); // Stryjeńskich 15J
  drawLidl(52.2221799, 21.2234775); // Jana Pawła II 1
  drawLidl(52.2300162, 21.0842088); // Jana Nowaka-Jeziorańskiego 35
  drawLidl(52.2229379, 21.137549); // Trakt Lubelski 367
  drawLidl(52.3629619, 21.0291185); // Płochocińska 202
  drawLidl(52.1347819, 21.0753806); // Jana Rosoła 18
  drawLidl(52.1643696, 21.1076486); // Zygmunta Vogla 45
  drawLidl(52.1672093, 21.0679442); // Aleja Rzeczy pospolitej 29E
  drawLidl(52.1733168, 20.9385316); // Aleja Krakowska 79
  drawLidl(52.2346654, 21.0917842); // Ostrobramska 97B
  drawLidl(52.1689982, 21.0400056); // Fort Służew 2
  drawLidl(52.3039983, 20.9865877); // Modlińska 35
  drawLidl(52.1090589, 21.0176217); // Puławska 540
  drawLidl(52.2584675, 21.1575124); // Strażacka 110
  drawLidl(52.1660707, 21.2052147); // Halna 35
  drawLidl(52.2066882, 21.1728052); // Mieczysława Pożaryskiego 31
  drawLidl(52.2249324, 21.0957414); // Generała Tadeusza Bora-Komorowskiego 14A
  drawLidl(52.3467972, 20.9505324); // Modlińska 324
  drawLidl(52.3235954, 20.9396392); // Światowida 53D
  drawLidl(52.2525086, 21.0649522); // Żupnicza 15
  drawLidl(52.3363492, 20.938096); // Odkryta 62
  //drawLidl(52.3277986, 20.9920833); //
};

const drawLuxmeds = () => {
  drawLuxMed(52.253192, 20.9843985); // Al. Jana Pawła II 78
  drawLuxMed(52.2078101, 20.9441119); // Al. Jerozolimskie 162
  drawLuxMed(52.227689, 21.0043344); // Al. Jerozolimskie 65/79
  drawLuxMed(52.2429147, 21.0849178); // Al. Stanów Zjednoczonych 72
  drawLuxMed(52.1560525, 21.0332535); // al. KEN 93 Komisji Edukacji Narodowej
  drawLuxMed(52.1915454, 20.9824614); // ul. 1 Sierpnia 8
  drawLuxMed(52.1415274, 21.0596486); // ul. Belgradzka 18
  drawLuxMed(52.1973001, 21.0461666); // ul. Bobrowiecka 1
  drawLuxMed(52.1837424, 20.9901021); // ul. Domaniewska 52
  drawLuxMed(52.2015386, 20.9674522); // ul. Grójecka 186
  drawLuxMed(52.2413317, 20.9327115); // ul. Górczewska 124
  drawLuxMed(52.2073929, 20.8814305); // ul. Herbu Oksza 26
  drawLuxMed(52.1634317, 21.0828457); // ul. Klimczaka 1
  drawLuxMed(52.1819716, 20.9706694); // ul. Komitetu Obrony Robotników 39
  drawLuxMed(52.1831601, 20.9636463); // ul. Komitetu Obrony Robotników 49
  drawLuxMed(52.1470233, 21.0584873); // ul. Migdałowa 4
  drawLuxMed(52.3062771, 20.986911); // ul. Modlińska 58
  drawLuxMed(52.3189336, 20.9571075); // ul. Myśliborska 95
  drawLuxMed(52.1829193, 20.9956423); // ul. Postępu 21C
  drawLuxMed(52.2305309, 20.9875495); // ul. Prosta 51
  drawLuxMed(52.2316092, 20.9802975); // ul. Przyokopowa 33
  drawLuxMed(52.2104304, 21.0224301); // ul. Puławska 15
  drawLuxMed(52.2807832, 21.0122657); // ul. Szernera 3
  drawLuxMed(52.1800068, 20.9885734); // ul. Taśmowa 7
  drawLuxMed(52.2501604, 20.9214379); // ul. Wrocławska 7A
  drawLuxMed(52.2910634, 20.9389945); // ul. Wrzeciono 10c
  drawLuxMed(52.1971534, 20.9826422); // ul. Żwirki i Wigury 39
};

const drawMetro = () => {
  for (const station of redLineStations) {
    drawRedLineMetroStation(station.lat, station.lon);
  }
  for (const station of greenLineStations) {
    drawGreenLineMetroStation(station.lat, station.lon);
  }
  for (const station of blueLineStations) {
    drawBlueLineMetroStation(station.lat, station.lon);
  }
};
//#endregion layer content methods

drawHouses();
//drawLidls();
//drawLuxmeds();
drawMetro();

const osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
});

const map = L.map("map", {
  center: [50.4504, 30.5245],
  zoom: 12,
  layers: [osmLayer, schools],
});

const baseLayers = {
  OpenStreetMap: osmLayer,
};

const overlays = {
  Houses: schools,
};

var layerControl = L.control
  .layers(baseLayers, overlays, {
    collapsed: false,
  })
  .addTo(map);

//layerControl.addOverlay(lidls, "Lidl");
//layerControl.addOverlay(luxMeds, "Lux Med");
//layerControl.addOverlay(malls, "Malls");
layerControl.addOverlay(metroRedLine, "Metro Red Line");
layerControl.addOverlay(metroGreenLine, "Metro Green Line");
layerControl.addOverlay(metroBlueLine, "Metro Blue Line");

