// Cloudinary에 저장된 이미지는 전체 URL, 로컬에 저장된 이미지는 파일명만 저장되어 있음
export const getImageUrl = (image) =>
  /^https?:\/\//.test(image) ? image : `${import.meta.env.VITE_SERVER_URL}/${image}`;
