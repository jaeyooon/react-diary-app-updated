const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, '../../uploads');

// 폴더 없으면 생성
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '../../uploads')
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`)
  }
})

const upload = multer({ storage: storage }).single('file')

router.post('/image', async (req, res, next) => {
  upload(req, res, err => {
    if (err) {
      console.error('Multer upload error:', err);
      return next(err); // 에러 핸들러로 전달
    }
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    return res.json({ fileName: req.file.filename })
  })
})

module.exports = router;