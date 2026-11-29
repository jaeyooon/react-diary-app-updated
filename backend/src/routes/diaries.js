const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Diary = require('../models/Diary');

// 요청 body에서 저장할 필드만 꺼냄
const pickFields = ({ createdDate, images, content }) => ({ createdDate, images, content });

// 잘못된 형식의 id로 요청하면 404로 응답
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).send('일기를 찾을 수 없습니다.');
  }
  next();
});

// 전체 일기 조회
router.get('/', async (req, res) => {
  const diaries = await Diary.find().sort({ createdDate: -1 });
  res.json(diaries);
});

// 새 일기 저장
router.post('/', async (req, res) => {
  const diary = await Diary.create(pickFields(req.body));
  res.status(201).json(diary);
});

// 일기 수정
router.put('/:id', async (req, res) => {
  const diary = await Diary.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!diary) return res.status(404).send('일기를 찾을 수 없습니다.');
  res.json(diary);
});

// 일기 삭제
router.delete('/:id', async (req, res) => {
  const diary = await Diary.findByIdAndDelete(req.params.id);
  if (!diary) return res.status(404).send('일기를 찾을 수 없습니다.');
  res.sendStatus(204);
});

module.exports = router;
