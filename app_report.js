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

let scenario = [
  { id:1, title:"カノヨ街", author:"七篠K", players:"4人", time:15, difficulty:"高", played:true, memo:"現代日本が舞台の和風アドベンチャー，秘匿HOあり" },
  { id:2, title:"オルターエゴ", author:"茶々丸", players:"2人", time:4, difficulty:"低", played:true, memo:"現代日本が舞台のクローズド，秘匿HOあり" },
  { id:3, title:"勇者に世界は救えない", author:"もとみや", players:"2人", time:15, difficulty:"低〜高", played:true, memo:"近世ファンタジー世界が舞台，結末の分岐あり" },
  { id:4, title:"半透明の月", author:"品口凸凹", players:"1〜3人", time:20, difficulty:"高", played:true, memo:"島が舞台，選択によって時間が変わる" },
  { id:5, title:"墜落するサルヴァトーレ", author:"うみのみくも，竹裏とと", players:"4人", time:12, difficulty:"中", played:true, memo:"現代日本が舞台のシティ，個別HOあり" },
];

app.get("/scenario", (req, res) => {
  res.render('scenario_list', {data: scenario} );
});

app.get("/scenario/create", (req, res) => {
  res.redirect('/public/scenario_new.html');
});

app.get("/scenario/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( scenario, number ) ) return res.status(404).send('該当するシナリオがありません');
  const detail = scenario[ number ];
  res.render('scenario_detail', {id: number, data: detail} );
});

app.post("/scenario", (req, res) => {
  let id = 1;
  for( const row of scenario ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const title = req.body.title;
  const author = req.body.author;
  const players = req.body.players;
  const time = Number( req.body.time );
  const difficulty = req.body.difficulty;
  const played = req.body.played === "true";
  const memo = req.body.memo;
  scenario.push( { id: id, title: title, author: author, players: players, time: time, difficulty: difficulty, played: played, memo: memo } );
  res.redirect('/scenario');
});

app.get("/scenario/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( scenario, number ) ) return res.status(404).send('該当するシナリオがありません');
  const detail = scenario[ number ];
  res.render('scenario_edit', {id: number, data: detail} );
});

app.post("/scenario/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( scenario, number ) ) return res.status(404).send('該当するシナリオがありません');
  scenario[number].title = req.body.title;
  scenario[number].author = req.body.author;
  scenario[number].players = req.body.players;
  scenario[number].time = Number( req.body.time );
  scenario[number].difficulty = req.body.difficulty;
  scenario[number].played = req.body.played === "true";
  scenario[number].memo = req.body.memo;
  res.redirect('/scenario/' + number);
});

app.get("/scenario/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( scenario, number ) ) return res.status(404).send('該当するシナリオがありません');
  scenario.splice( number, 1 );
  res.redirect('/scenario');
});

let task = [
  { id:1, subject:"Webプログラミング", title:"基本的なデータ表示のWebアプリ開発", deadline:"2026-12-27", status:"作業中", memo:"仕様書はMarkdown" },
  { id:2, subject:"アジャイルワーク1", title:"結合課題レポート", deadline:"2026-12-08", status:"提出済", memo:"" },
  { id:3, subject:"英語表現2c", title:"スピーチ関連資料", deadline:"2026-12-17", status:"提出済", memo:"" },
  { id:4, subject:"英語表現2c", title:"講義のフィードバック", deadline:"2026-12-20", status:"提出済", memo:"" },
  { id:5, subject:"英語表現2c", title:"レポート課題⑬", deadline:"2026-12-24", status:"提出済", memo:"" },
];

app.get("/task", (req, res) => {
  res.render('task_list', {data: task} );
});

app.get("/task/create", (req, res) => {
  res.redirect('/public/task_new.html');
});

app.get("/task/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( task, number ) ) return res.status(404).send('該当する課題がありません');
  const detail = task[ number ];
  res.render('task_detail', {id: number, data: detail} );
});

app.post("/task", (req, res) => {
  let id = 1;
  for( const row of task ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const subject = req.body.subject;
  const title = req.body.title;
  const deadline = req.body.deadline;
  const status = req.body.status;
  const memo = req.body.memo;
  task.push( { id: id, subject: subject, title: title, deadline: deadline, status: status, memo: memo } );
  res.redirect('/task');
});

app.get("/task/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( task, number ) ) return res.status(404).send('該当する課題がありません');
  const detail = task[ number ];
  res.render('task_edit', {id: number, data: detail} );
});

app.post("/task/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( task, number ) ) return res.status(404).send('該当する課題がありません');
  task[number].subject = req.body.subject;
  task[number].title = req.body.title;
  task[number].deadline = req.body.deadline;
  task[number].status = req.body.status;
  task[number].memo = req.body.memo;
  res.redirect('/task/' + number);
});

app.get("/task/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !hasData( task, number ) ) return res.status(404).send('該当する課題がありません');
  task.splice( number, 1 );
  res.redirect('/task');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
