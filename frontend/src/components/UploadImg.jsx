import React from 'react';
import Dropzone from 'react-dropzone';
import { LuImageUp } from "react-icons/lu";
import axiosInstance from '../util/axios';
import { getImageUrl } from '../util/get-image-url';
import { HiOutlineBellAlert } from "react-icons/hi2";
import Swal from "sweetalert2";

const uploadImage = ({ images, onImageChange }) => {
  
  const handleDrop = async (files) => {
    if (files.length === 0) return;

    let formData = new FormData();
    formData.append('file', files[0]);    // Content-Type(multipart/form-data)은 axios가 자동으로 설정

    try {
      const response = await axiosInstance.post('/uploads/image', formData)
      onImageChange([...images, response.data.fileName]);   // 원래 있던 이미지에 추가를 해줌
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "이미지 업로드에 실패했어요.",
        text: typeof error.response?.data === 'string' ? error.response.data : '',
        confirmButtonColor: "#0eb1d2",
        confirmButtonText: "확인",
      });
    }
  }

  const handleDelete = (image) => {
    const currentIndex = images.indexOf(image);
    let newImages = [...images];
    newImages.splice(currentIndex, 1);
    onImageChange(newImages);
  }

  return (
    <div className='flex flex-col gap-4'>
      
      <Dropzone onDrop={handleDrop} accept={{ 'image/*': [] }} multiple={false}>
        {({getRootProps, getInputProps}) => (
          <section
            className='h-[100px] rounded-md border-2 border-dashed border-amber-300 flex items-center justify-center'
          >
            <div {...getRootProps()}>
              <input {...getInputProps()} />
              <div className='flex flex-col justify-center items-center text-xl text-blue-900'>
                <LuImageUp />
                <p>클릭 또는 드래그하여 이미지를 업로드 해주세요:-)</p>
              </div>
            </div>
          </section>
        )}
      </Dropzone>
      
      <div>
        <div className={images.length !== 0 ? 'flex-grow h-[250px] border border-slate-200 flex items-center justify-center overflow-x-scroll overflow-y-hidden rounded-md' : 'hidden'}>
          {images.map(image => (
            <div key={image} onClick={() => handleDelete(image)}>
              <img
                className='min-w-[200px] h-[250px]'
                src={getImageUrl(image)}
                alt={image}
              />
            </div>
          ))}
        </div>
        <p className={images.length !== 0 ? 'flex justify-center items-center my-2 text-xl text-sky-500' : 'hidden'}>
          <HiOutlineBellAlert className='mx-1'/>
          이미지를 클릭하면 삭제할 수 있어요!
        </p>
      </div>    
    </div>
  )
}

export default uploadImage;