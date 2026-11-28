/* Original local question bank; loaded without requests or external libraries. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.QuizData=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const topics = {
  newyear: [
    {
      question: "Когда отмечают Новый год?",
      answers: ["31 декабря", "1 января", "25 декабря", "14 января"],
      correct: 1,
      image: "images/velvet-v01/newyear-1.webp",
      description: "Новый год празднуется в ночь с 31 декабря на 1 января.",
    },
    {
      question: "Какой символ Нового года?",
      answers: ["Елка", "Сосна", "Береза", "Кедр"],
      correct: 0,
      image: "images/velvet-v01/newyear-2.webp",
      description: "Ёлка — главный символ Нового года.",
    },
    {
      question: "Кто приносит подарки на Новый год?",
      answers: ["Санта Клаус", "Дед Мороз", "Снегурочка", "Гном"],
      correct: 1,
      image: "images/velvet-v01/newyear-3.webp",
      description: "Подарки приносит Дед Мороз!",
    },
    {
      question: "Что обычно загадывают в новогоднюю ночь?",
      answers: ["Желание", "Погоду", "Сон", "Песню"],
      correct: 0,
      image: "images/velvet-v01/newyear-4.webp",
      description: "В новогоднюю ночь принято загадывать желания.",
    },
    {
      question: "Что символизирует бой курантов?",
      answers: ["Конец года", "Начало весны", "Полдень", "Рождество"],
      correct: 0,
      image: "images/velvet-v01/newyear-5.webp",
      description: "Бой курантов — символ наступления нового года.",
    },
  ],
  winter: [
    {
      question: "Какое время года самое холодное?",
      answers: ["Осень", "Весна", "Зима", "Лето"],
      correct: 2,
      image: "images/velvet-v01/winter-1.webp",
      description: "Зима — самое холодное время года.",
    },
    {
      question: "Что падает с неба зимой?",
      answers: ["Листья", "Снег", "Дождь", "Цветы"],
      correct: 1,
      image: "images/velvet-v01/winter-2.webp",
      description: "Зимой с неба падает снег.",
    },
    {
      question: "Какое животное впадает в спячку?",
      answers: ["Медведь", "Волк", "Заяц", "Лиса"],
      correct: 0,
      image: "images/velvet-v01/winter-3.webp",
      description: "Медведь спит зимой до весны.",
    },
    {
      question: "Что дети лепят зимой?",
      answers: ["Замок", "Снеговика", "Домик", "Лужу"],
      correct: 1,
      image: "images/velvet-v01/winter-4.webp",
      description: "Конечно же снеговика!",
    },
    {
      question: "Что нужно надевать зимой?",
      answers: ["Пальто", "Шорты", "Купальник", "Футболку"],
      correct: 0,
      image: "images/velvet-v01/winter-5.webp",
      description: "Пальто и шапка — лучшие друзья зимой!",
    },
  ],
  russia: [
    {
      question: "Кто помощница Деда Мороза?",
      answers: ["Снегурочка", "Эльф", "Санта", "Белочка"],
      correct: 0,
      image: "images/velvet-v01/russia-1.webp",
      description: "Снегурочка — внучка и помощница Деда Мороза.",
    },
    {
      question: "Где живёт Дед Мороз в России?",
      answers: ["В Москве", "В Великом Устюге", "В Санкт-Петербурге", "В Сочи"],
      correct: 1,
      image: "images/velvet-v01/russia-2.webp",
      description: "Дед Мороз живёт в Великом Устюге.",
    },
    {
      question: "Что пьют под бой курантов?",
      answers: ["Сок", "Шампанское", "Молоко", "Чай"],
      correct: 1,
      image: "images/velvet-v01/russia-3.webp",
      description: "Под бой курантов обычно открывают шампанское.",
    },
    {
      question: "Какой салат традиционно готовят на Новый год?",
      answers: ["Цезарь", "Оливье", "Греческий", "Крабовый"],
      correct: 1,
      image: "images/velvet-v01/russia-4.webp",
      description: "Салат Оливье — новогодняя классика!",
    },
    {
      question: "Прозвище Деда Мороза?",
      answers: ["Красный нос", "Синий глаз", "Желтый палец", "Белое ухо"],
      correct: 0,
      image: "images/velvet-v01/russia-5.webp",
      description: "Дед Мороз — Красный нос!",
    },
  ],
  history: [
    {
      question:
        "Откуда пошла традиция - украшать новогодние ёлки разноцветными шарами?",
      answers: [
        "Так приказал царь",
        "Из-за неурожая яблок",
        "Из-за ошибки звездочета",
        "Проголосовали",
      ],
      correct: 1,
      image: "images/velvet-v01/history-1.webp",
      description:
        "В старину все ёлочные украшения были съедобными. Особенно красиво смотрелись на зеленых ветках румяные вкусные яблочки. Но однажды яблоки не уродись, и нечем было нарядить ёлки. Тогда стеклодувы решили временно заменить спелые фрукты тонкими стеклянными шарами. Такая затея пришлась всем по душе, и стала традицией.",
    },
    {
      question:
        "Какой из русских царей придумал праздновать Новый год зимой, 1 января?",
      answers: ["Иван Грозный", "Екатерина II", "Пётр I", "Александр II"],
      correct: 2,
      image: "images/velvet-v01/history-2.webp",
      description:
        "Царь Пётр повелел считать Новый год повсеместно с первого января. Так в указе и написал: «В честь Нового года учинять украшения из елей, детей забавлять, на санках катать с гор».",
    },
    {
      question: "Какой головной убор носит снеговик?",
      answers: ["Таз", "Ведро", "Шапка", "Кепка"],
      correct: 1,
      image: "images/velvet-v01/history-3.webp",
      description:
        "Старое ведро на голове - символ достатка в доме. Если хозяева выбросили старое ведро, значит, у них есть возможность приобрести новое.",
    },
    {
      question:
        "Как называется русский старинный, но нестареющий танец у новогодней ёлки?",
      answers: ["Ча-ча-ча", "Вальс", "Полька", "Хоровод"],
      correct: 3,
      image: "images/velvet-v01/history-4.webp",
      description:
        "В России традиция водить хороводы восходит к древней Руси, где этот танец был частью славянского обряда поклонения Солнцу",
    },
    {
      question: "Что готовили для Деда Мороза в стародавние времена?",
      answers: ["Сдобный пирог", "Печенье", "Овсяный кисель", "Мороженое"],
      correct: 2,
      image: "images/velvet-v01/history-5.webp",
      description:
        "Издавна крестьяне выносили на порог своего дома блюдо овсяного киселя, чтобы задобрить Морозушко — и, по словам Деда Мороза, это было его любимое кушанье.",
    },
  ],
};


const categories = [
 {id:'newyear',title:'Новый год',art:'paper-art-tree'},
 {id:'winter',title:'Зима',art:'paper-art-snowman'},
 {id:'russia',title:'Новый год в России',art:'paper-art-gifts'},
 {id:'history',title:'История',art:'paper-art-quiz'}
];
return {topics,categories};
});
