function createTownObjects(array) {
  for (let line of array) {
    const townObj = {};
    townObj.town = line.split(' | ')[0];
    townObj.latitude = Number(line.split(' | ')[1]).toFixed(2);
    townObj.longitude = Number(line.split(' | ')[2]).toFixed(2);
    console.log(townObj);
  }
}

createTownObjects([
  'Sofia | 42.696552 | 23.32601',
  'Beijing | 39.913818 | 116.363625',
]);
// { town: 'Sofia', latitude: '42.70', longitude: '23.33' }
// { town: 'Beijing', latitude: '39.91', longitude: '116.36' }
createTownObjects(['Plovdiv | 136.45 | 812.575']);
// { town: 'Plovdiv', latitude: '136.45', longitude: '812.58' }
