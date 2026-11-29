const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;

// Cloudinary 환경변수가 있으면 Cloudinary에, 없으면(로컬 개발) uploads 폴더에 저장
const useCloudinary = Boolean(process.env.CLOUDINARY_CLOUD_NAME);
const uploadDir = path.join(__dirname, '../../uploads');

if (useCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
} else {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = useCloudinary
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (req, file, cb) => cb(null, uploadDir),
      filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
    });

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },   // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) return cb(null, true);
    const error = new Error('이미지 파일만 업로드할 수 있습니다.');
    error.status = 400;
    cb(error);
  },
}).single('file');

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'diary' }, (error, result) => (error ? reject(error) : resolve(result)))
      .end(buffer);
  });

router.post('/image', (req, res, next) => {
  upload(req, res, async (err) => {
    if (err) {
      if (err instanceof multer.MulterError) err.status = 400;
      return next(err);
    }
    if (!req.file) return res.status(400).send('파일이 없습니다.');

    if (!useCloudinary) {
      return res.json({ fileName: req.file.filename });
    }

    try {
      const result = await uploadToCloudinary(req.file.buffer);
      res.json({ fileName: result.secure_url });   // 전체 이미지 URL
    } catch (error) {
      next(error);
    }
  });
});

module.exports = router;
