import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { HiOutlineTrash } from "react-icons/hi";
import { useContext } from "react";
import { DiaryDispatchContext } from "../App";
import ImageSlider from "./ImageSlider";
import Swal from "sweetalert2";
import { showErrorAlert } from "../util/show-error-alert";

const DiaryItem = ({id, createdDate, images, content}) => {
  const nav = useNavigate();
  const { onDelete } = useContext(DiaryDispatchContext);

  const onClickDelete = () => {
    Swal.fire({
      icon: "warning",
      title: "일기를 정말 삭제할까요?",
      text: "삭제된 일기는 복구할 수 없어요.",
      showCancelButton: true,
      confirmButtonColor: "#0eb1d2",
      confirmButtonText: "확인",
      cancelButtonText: "취소",
    }).then(async (res) => {
      if (!res.isConfirmed) return;
      try {
        await onDelete(id);
      } catch (error) {
        console.error(error);
        showErrorAlert("일기를 삭제하지 못했어요.");
      }
    })
  };

  const icon = ["🌻", "🌼", "🌸", "💐", "🌵"]
  const randomIndex = Math.floor(Math.random() * icon.length);
  let randomIcon = icon[randomIndex];

  
  return (
    <div className="DiaryItem flex flex-col items-center">
      <div
        onClick={() => nav(`/diary/${id}`)}
        className="img_section"
      >
        {images.length !== 0 ?
          <ImageSlider images={images} />
          :
          <div className="rounded-md w-[203px] sm:w-[181px] h-32 bg-amber-100 flex items-center justify-center">
            <p className="text-[18px]">{randomIcon}</p>
          </div>
        }
      </div>
      <div
        onClick={() => nav(`/diary/${id}`)}
        className="info_section cursor-pointer"
      >
        <div className="created_date font-bold text-2xl">
          {new Date(createdDate).toLocaleDateString()}
        </div>
        <div className="content text-lg">{content.length > 10 ? `${content.slice(0, 10)} ...` : content}</div>
      </div>
      <div className="button_section w-[203px] flex justify-between py-1.5 sm:w-[181px]">
        <Button text={"수정"} type={"DEFAULT"} onClick={() => nav(`/edit/${id}`)} />
        <button onClick={onClickDelete} className="cursor-pointer px-2">
          <HiOutlineTrash className="text-2xl text-sky-700" />
        </button>
      </div>
    </div>
  );
};

export default DiaryItem;