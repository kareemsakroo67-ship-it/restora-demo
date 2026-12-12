/* RESTORA demo data. Sample menu and sample orders. */
const MENU_SEED = [
  {id:'m1',name:'Baba Ghanoush',cat:'Mezze',price:95,nameAr:'بابا غنوج',catAr:'مقبلات',available:true},
  {id:'m2',name:'Hummus with Tahini',cat:'Mezze',price:85,nameAr:'حمص بالطحينة',catAr:'مقبلات',available:true},
  {id:'m3',name:'Stuffed Vine Leaves',cat:'Mezze',price:110,nameAr:'ورق عنب',catAr:'مقبلات',available:true},
  {id:'m4',name:'Fattoush',cat:'Mezze',price:90,nameAr:'فتوش',catAr:'مقبلات',available:true},
  {id:'m5',name:'Mixed Grill',cat:'Grill',price:380,nameAr:'مشاوي مشكلة',catAr:'مشويات',available:true},
  {id:'m6',name:'Kofta',cat:'Grill',price:240,nameAr:'كفتة',catAr:'مشويات',available:true},
  {id:'m7',name:'Shish Tawook',cat:'Grill',price:220,nameAr:'شيش طاووق',catAr:'مشويات',available:true},
  {id:'m8',name:'Lamb Chops',cat:'Grill',price:420,nameAr:'ريش ضاني',catAr:'مشويات',available:true},
  {id:'m9',name:'Molokhia & Rice',cat:'Mains',price:150,nameAr:'ملوخية بالأرز',catAr:'أطباق رئيسية',available:true},
  {id:'m10',name:'Koshari',cat:'Mains',price:90,nameAr:'كشري',catAr:'أطباق رئيسية',available:true},
  {id:'m11',name:'Grilled Sea Bass',cat:'Mains',price:320,nameAr:'قشر بياض مشوي',catAr:'أطباق رئيسية',available:true},
  {id:'m12',name:'Chicken Tagine',cat:'Mains',price:210,nameAr:'طاجن فراخ',catAr:'أطباق رئيسية',available:true},
  {id:'m13',name:'Om Ali',cat:'Desserts',price:110,nameAr:'أم علي',catAr:'حلويات',available:true},
  {id:'m14',name:'Basbousa',cat:'Desserts',price:80,nameAr:'بسبوسة',catAr:'حلويات',available:true},
  {id:'m15',name:'Rice Pudding',cat:'Desserts',price:70,nameAr:'رز بلبن',catAr:'حلويات',available:false},
  {id:'m16',name:'Karkade',cat:'Drinks',price:45,nameAr:'كركديه',catAr:'مشروبات',available:true},
  {id:'m17',name:'Fresh Mango Juice',cat:'Drinks',price:65,nameAr:'عصير مانجو',catAr:'مشروبات',available:true},
  {id:'m18',name:'Turkish Coffee',cat:'Drinks',price:40,nameAr:'قهوة تركي',catAr:'مشروبات',available:true},
  {id:'m19',name:'Mint Lemonade',cat:'Drinks',price:55,nameAr:'ليمون بالنعناع',catAr:'مشروبات',available:true}
];
const TABLES_SEED = [
  {id:'T1',seats:2},{id:'T2',seats:2},{id:'T3',seats:4},{id:'T4',seats:4},
  {id:'T5',seats:4},{id:'T6',seats:6},{id:'T7',seats:6},{id:'T8',seats:2},
  {id:'T9',seats:4},{id:'T10',seats:4},{id:'T11',seats:8},{id:'T12',seats:8}
];
/* Two tables already seated, one closed bill earlier today. */
const ORDERS_SEED = [
  {id:'o1',table:'T3',guests:2,openedAt:'12:35',closedAt:null,
   items:[{mid:'m2',name:'Hummus with Tahini',price:85,qty:1,status:'served'},
          {mid:'m5',name:'Mixed Grill',price:380,qty:1,status:'prep'},
          {mid:'m17',name:'Fresh Mango Juice',price:65,qty:2,status:'served'}]},
  {id:'o2',table:'T7',guests:4,openedAt:'13:10',closedAt:null,
   items:[{mid:'m3',name:'Stuffed Vine Leaves',price:110,qty:2,status:'ready'},
          {mid:'m6',name:'Kofta',price:240,qty:2,status:'new'},
          {mid:'m16',name:'Karkade',price:45,qty:4,status:'served'}]},
  {id:'o3',table:'T9',guests:3,openedAt:'11:50',closedAt:'12:40',paid:true,
   items:[{mid:'m9',name:'Molokhia & Rice',price:150,qty:2,status:'served'},
          {mid:'m13',name:'Om Ali',price:110,qty:2,status:'served'},
          {mid:'m18',name:'Turkish Coffee',price:40,qty:3,status:'served'}]}
];
const SERVICE_RATE = 0.12;
