
//Добавьте несколько напитков в коллекцию drinks (лучше 5-6). (Она создастся - как только вы добавите туда документы).

//Пусть у напитков будут поля цена, крепость, и прочие на ваше усмотрение.


//db.drinks.insertMany([
//  {
//    name: "Coca-Cola",
//    price: 1.5,
//    strength: 0,
//    volume: 500,
//    type: "Soft Drink"
//  },
//  {
//    name: "Pepsi",
//    price: 1.4,
//    strength: 0,
//    volume: 500,
//    type: "Soft Drink"
//  },
//  {
//    name: "Heineken Beer",
//    price: 2.8,
//    strength: 5,
//    volume: 500,
//    type: "Beer"
//  },
//  {
//    name: "Red Wine Merlot",
//    price: 12.5,
//    strength: 13,
//    volume: 750,
//    type: "Wine"
//  },
//  {
//    name: "Whiskey Jameson",
//    price: 25.0,
//    strength: 40,
//    volume: 700,
//    type: "Whiskey"
//  },
//  {
//    name: "Espresso",
//    price: 2.0,
//    strength: 0,
//    volume: 60,
//    type: "Coffee"
//  }
//]);

//Выведите самый дорогой напиток
//sort({ price: -1 }) — сортировка по цене по убыванию.

//limit(1) — берём только первый документ (самый дорогой).

//db.drinks.find().sort({price: -1}).limit(1);

//Выведите топ три самых дешевых напитка
//db.drinks.find().sort({price: 1}).limit(3);

//Выведите название самого крепкого напитка.
db.drinks.find({}, {name: 1, strength: 1, _id: 0}).sort({strength: -1}).limit(1);