"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

function hasData( list, number ) {
  return Number.isInteger( number ) && number >= 0 && number < list.length;
}

let movie = [
  { id:1, title:"千と千尋の神隠し", director:"宮崎駿", year:2001, genre:"アニメ", rating:5, memo:"何度観ても面白い" },
  { id:2, title:"君の名は。", director:"新海誠", year:2016, genre:"アニメ", rating:4, memo:"映像と音楽がきれい" },
  { id:3, title:"ショーシャンクの空に", director:"フランク・ダラボン", year:1994, genre:"ドラマ", rating:5, memo:"終盤の展開が良い" },
  { id:4, title:"バック・トゥ・ザ・フューチャー", director:"ロバート・ゼメキス", year:1985, genre:"SF", rating:4, memo:"伏線の回収が気持ちいい" },
  { id:5, title:"インセプション", director:"クリストファー・ノーラン", year:2010, genre:"SF", rating:3, memo:"一度では理解しきれなかった" },
];

app.get("/movie", (req, res) => {
  res.render('movie_list', {data: movie} );
});

app.get("/movie/create", (req, res) => {
  res.redirect('/public/movie_new.html');
});

app.get("/movie/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( movie, number ) ) return res.status(404).send('該当する映画がありません');
  const detail = movie[ number ];
  res.render('movie_detail', {id: number, data: detail} );
});

app.post("/movie", (req, res) => {
  let id = 1;
  for( const row of movie ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const title = req.body.title;
  const director = req.body.director;
  const year = Number( req.body.year );
  const genre = req.body.genre;
  const rating = Number( req.body.rating );
  const memo = req.body.memo;
  movie.push( { id: id, title: title, director: director, year: year, genre: genre, rating: rating, memo: memo } );
  res.redirect('/movie');
});

app.get("/movie/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( movie, number ) ) return res.status(404).send('該当する映画がありません');
  const detail = movie[ number ];
  res.render('movie_edit', {id: number, data: detail} );
});

app.post("/movie/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( movie, number ) ) return res.status(404).send('該当する映画がありません');
  movie[number].title = req.body.title;
  movie[number].director = req.body.director;
  movie[number].year = Number( req.body.year );
  movie[number].genre = req.body.genre;
  movie[number].rating = Number( req.body.rating );
  movie[number].memo = req.body.memo;
  res.redirect('/movie/' + number);
});

app.get("/movie/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( movie, number ) ) return res.status(404).send('該当する映画がありません');
  movie.splice( number, 1 );
  res.redirect('/movie');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
