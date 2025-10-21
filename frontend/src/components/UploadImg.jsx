import React from 'react';
import Dropzone from 'react-dropzone';
import { LuImageUp } from "react-icons/lu";
import axiosInstance from '../util/axios';
import { HiOutlineBellAlert } from "react-icons/hi2";

const uploadImage = ({ images, onImageChange }) => {
  
  const handleDrop = async (files) => {
    let formData = new FormData();

    const config = {
      header: { 'content-type': 'multipart/form-data' }
    };

    formData.append('file', files[0]);

    try {
      const response = await axiosInstance.post('/uploads/image', formData, config)
      onImageChange([...images, response.data.fileName]);   // 원래 있던 이미지에 추가를 해줌
    } catch (error) {
      console.error(error);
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
      
      <Dropzone onDrop={handleDrop}>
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
                src={`${import.meta.env.VITE_SERVER_URL}/${image}`}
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