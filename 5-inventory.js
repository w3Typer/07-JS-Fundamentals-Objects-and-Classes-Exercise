function printHeroInfo(dataArr) {
  let heroRegister = [];
  for (let i = 0; i < dataArr.length; i++) {
    let hero = dataArr[i].split(' / ')[0];
    let level = dataArr[i].split(' / ')[1];
    let items = dataArr[i].split(' / ')[2];
    let heroObj = {
      name: hero,
      level: Number(level),
      items: items.split(', '),
    };
    heroRegister.push(heroObj);
  }
  // console.log(heroRegister);
  let heroRegisterSorted = heroRegister.sort((a, b) => a.level - b.level);
  // console.log(heroRegisterSorted);
  for (let hero of heroRegisterSorted) {
    console.log(`Hero: ${hero.name}`);
    console.log(`level => ${hero.level}`);
    console.log(`items => ${hero.items.join(', ')}`);
  }
}

printHeroInfo([
  'Isacc / 25 / Apple, GravityGun',
  'Derek / 12 / BarrelVest, DestructionSword',
  'Hes / 1 / Desolator, Sentinel, Antara',
]);
// Hero: Hes
// level => 1
// items => Desolator, Sentinel, Antara
// Hero: Derek
// level => 12
// items => BarrelVest, DestructionSword
// Hero: Isacc
// level => 25
// items => Apple, GravityGun

printHeroInfo([
  'Batman / 2 / Banana, Gun',
  'Superman / 18 / Sword',
  'Poppy / 28 / Sentinel, Antara',
]);
// Hero: Batman
// level => 2
// items => Banana, Gun
// Hero: Superman
// level => 18
// items => Sword
// Hero: Poppy
// level => 28
// items => Sentinel, Antara
