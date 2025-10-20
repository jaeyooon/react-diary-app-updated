const express = require('express');
const path = require('path');
const app = express();

// CORS
const cors = require('cors');
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN;

app.use(cors({
  origin: FRONTEND_ORIGIN,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

app.use('/uploads', require('./routes/uploads'));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));   // 클라이언트에서 요청하면 uploads 폴더 안에 있는 정적인 파일(이미지)을 제공해주는 미들웨어 등록 & 절대경로 사용

app.get('/', (req, res, next) => {
  setImmediate(() => { next(new Error('it is an error!')) });
  res.send('Express on Vercel');
});

app.post('/', (req, res) => {
  console.log(req.body);
  res.json(req.body);
})

app.use((error, req, res, next) => {    // 에러 처리기
  res.status(error.status || 500);
  res.send(error.message || '서버에서 에러가 났습니다.');
})

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`${port}번에서 실행이 되었습니다.`);
});     // express 앱 실행

module.exports = app;