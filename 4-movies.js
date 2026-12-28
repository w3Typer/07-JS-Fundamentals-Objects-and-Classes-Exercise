function storeAndPrintMoviesInfo(initialArr) {
  let listOfMovies = [];
  let moviesArr = [];
  for (let i = 0; i < initialArr.length; i++) {
    let entry = initialArr[i].split(' ');
    let movieObj = {};
    // movieObj.name = '';
    // movieObj.date = '';
    // movieObj.director = '';
    if (entry[0] === 'addMovie') {
      movieObj.name = entry.slice(1).join(' ');
      listOfMovies.push(movieObj.name);
      moviesArr.push(movieObj);
    } else if (entry.includes('directedBy')) {
      let index = entry.indexOf('directedBy');
      let movieName = entry.slice(0, index).join(' ');
      let directorName = entry.slice(index + 1).join(' ');
      if (listOfMovies.includes(movieName)) {
        moviesArr.map((movie) => {
          if (movie.name === movieName) {
            movie.director = directorName;
          }
        });
      }
    } else if (entry.includes('onDate')) {
      let index = entry.indexOf('onDate');
      let movieName = entry.slice(0, index).join(' ');
      let date = entry.slice(index + 1).join(' ');
      if (listOfMovies.includes(movieName)) {
        moviesArr.map((movie) => {
          if (movie.name === movieName) {
            movie.date = date;
          }
        });
      }
    }
  }

  for (let movie of moviesArr) {
    if (movie.name && movie.date && movie.director) {
      console.log(JSON.stringify(movie));
    }
  }
}

storeAndPrintMoviesInfo([
  'addMovie Fast and Furious',
  'addMovie Godfather',
  'Inception directedBy Christopher Nolan',
  'Godfather directedBy Francis Ford Coppola',
  'Godfather onDate 29.07.2018',
  'Fast and Furious onDate 30.07.2018',
  'Batman onDate 01.08.2018',
  'Fast and Furious directedBy Rob Cohen',
]);
// {"name":"Fast and Furious","date":"30.07.2018","director":"Rob Cohen"}
// {"name":"Godfather","director":"Francis Ford Coppola","date":"29.07.2018"}
storeAndPrintMoviesInfo([
  'addMovie The Avengers',
  'addMovie Superman',
  'The Avengers directedBy Anthony Russo',
  'The Avengers onDate 30.07.2010',
  'Captain America onDate 30.07.2010',
  'Captain America directedBy Joe Russo',
]);
//{"name":"The Avengers","director":"Anthony Russo","date":"30.07.2010"}
