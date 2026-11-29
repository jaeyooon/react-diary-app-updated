require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 4000;

// CLIENT_URL에 프론트 주소를 넣으면 그 주소에서 온 요청만 허용 (쉼표로 여러 개 가능)
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((url) => url.trim())
  : '*';

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Diary API 서버가 정상 동작 중입니다.');
});

app.use('/uploads', require('./routes/uploads'));
app.use('/diaries', require('./routes/diaries'));

// 로컬 개발 시 uploads 폴더 안의 이미지를 제공 (절대경로 사용)
app.use(express.static(path.join(__dirname, '../uploads')));

app.use((error, req, res, next) => {    // 에러 처리기
  console.error(error);
  if (error.name === 'ValidationError' || error.name === 'CastError') {   // 잘못된 요청 데이터
    error.status = 400;
  }
  res.status(error.status || 500);
  res.send(error.status ? error.message : '서버에서 에러가 났습니다.');
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB 연결 완료');
    app.listen(port, () => {
      console.log(`${port}번에서 실행이 되었습니다.`);
    });
  })
  .catch((error) => {
    console.error('MongoDB 연결 실패:', error.message);
    process.exit(1);
  });
