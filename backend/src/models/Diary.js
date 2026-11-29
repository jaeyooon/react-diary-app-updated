const mongoose = require('mongoose');

const diarySchema = new mongoose.Schema(
  {
    createdDate: { type: Number, required: true },  // 일기 날짜(타임스탬프)
    images: { type: [String], default: [] },        // 이미지 URL(또는 로컬 파일명) 목록
    content: { type: String, default: '' },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,     // 프론트에서 사용하던 id 필드로 내보냄
      versionKey: false,
      transform: (doc, ret) => {
        delete ret._id;
      },
    },
  }
);

module.exports = mongoose.model('Diary', diarySchema);
