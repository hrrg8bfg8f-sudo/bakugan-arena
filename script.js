
const bakugans = [
  {
    name: "Драго",
    element: "Пиррус",
    power: 500,
    attack: "Огненный удар",
    emoji: "🐉"
  },
  {
    name: "Тигрера",
    element: "Хаос",
    power: 450,
    attack: "Световой клинок",
    emoji: "🐯"
  },
  {
    name: "Прейас",
    element: "Аквос",
    power: 480,
    attack: "Водяной поток",
    emoji: "🦈"
  },
  {
    name: "Скайресс",
    element: "Вентус",
    power: 470,
    attack: "Штормовой вихрь",
    emoji: "🐲"
  }
];

function showBakugans() {
  console.log("НАШИ БАКУГАНЫ!");

  bakugans.forEach(bakugan => {
    console.log(
      `${bakugan.emoji} ${bakugan.name} | ${bakugan.element} | ${bakugan.power} G`
    );
  });
}

function battle(first, second) {
  console.log("⚔️ НАЧАЛО БИТВЫ!");

  console.log(`${first.name}: ${first.attack}`);
  console.log(`${second.name}: ${second.attack}`);

  if (first.power > second.power) {
    console.log(`🏆 Победитель: ${first.name}!`);
  } else if (second.power > first.power) {
    console.log(`🏆 Победитель: ${second.name}!`);
  } else {
    console.log("🤝 Ничья!");
  }
}

showBakugans();
battle(bakugans[0], bakugans[2]);
