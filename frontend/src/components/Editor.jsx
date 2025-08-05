import Button from "./Button";
import { useState, useEffect } from "react";
import UploadImg from "./UploadImg";
import { useNavigate } from "react-router-dom";

const getStringedDate = (targetDate) => {   // Date 객체를 문자열로 변환하는 함수
  // 날짜 -> YYYY-MM-DD
  let year = targetDate.getFullYear();
  let month = targetDate.getMonth() + 1;
  let date = targetDate.getDate();

  if (month < 10) {
    month = `0${month}`;
  }
  if (date < 10) {
    date = `0${date}`;
  }

  return `${year}-${month}-${date}`;
};

const Editor = ({initData, onSubmit}) => {

  const [input, setInput] = useState({
    createdDate : new Date(),
    images : [],
    content: "",
  });

  const nav = useNavigate();

  useEffect(() => {
    if (initData) {
      setInput({
        ...initData,
        createdDate: new Date(Number(initData.createdDate)),    // 타임스탬프 형태로 되어있는 것을 Date 객체 형태로 변환
      });
    }
  }, [initData]);

  const onChangeInput = (e) => {

    let name = e.target.name;
    let value = e.target.value;

    if (name === "createdDate") {
      value = new Date(value);
    }

    setInput({
      ...input,
      [name]: value,
    });
  };

  const handleImage = (newImage) => {
    setInput({
      ...input,
      images: newImage
    })
  };

  const onSubmitButtonClick = async (e) => {
    onSubmit(input);
  };

  return (
    <div className="Editor">
      <section className="date_section mb-4">
        <p className="text-xl font-bold py-3">오늘의 날짜</p>
        <input name="createdDate" onChange={onChangeInput} value={getStringedDate(input.createdDate)} className="bg-slate-100 text-xl rounded-md px-3 py-1 my-2" type="date" />
      </section>
      <section className="image_section mb-4">
      <p className="text-xl font-bold py-3">오늘 하루 n 컷</p>
        <UploadImg images={input.images} onImageChange={handleImage} />
      </section>
      <section className="content_section mb-4">
        <p className="text-xl font-bold py-3">오늘의 일기</p>
        <textarea name="content" value={input.content} onChange={onChangeInput} className="bg-slate-100 text-xl rounded-md p-4 my-2 w-full min-h-50 resize-y box-border" placeholder="오늘은 어땠나요?" />
      </section>
      <section className="button_section flex justify-between mb-4">
        <Button onClick={()=>{nav(-1)}} text={"취소하기"} type={"DEFAULT"}/>
        <Button onClick={onSubmitButtonClick} text={"작성완료"} type={"UPLOAD"} />
      </section>
    </div>
  );
};

export default Editor;