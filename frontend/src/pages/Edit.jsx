import { useParams, useNavigate} from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { DiaryDispatchContext, DiaryStateContext} from "../App";
import Header from "../components/Header";
import Button from "../components/Button";
import Editor from "../components/Editor";
import Swal from "sweetalert2";
import useDiary from "../hooks/useDiary";
import usePageTitle from "../hooks/usePageTitle";

const Edit = () => {
  const params = useParams();
  const nav = useNavigate();    //📌navigate 함수는 컴포넌트가 마운트된 이후에만 동작할 수 있음
  const { onDelete, onUpdate } = useContext(DiaryDispatchContext);
  usePageTitle(`${params.id}번 일기 수정`);
  
  const curDiaryItem = useDiary(params.id);

  const onClickDelete = () => {
    Swal.fire({
      icon: "warning",
      title: "일기를 정말 삭제할까요?",
      text: "삭제된 일기는 복구할 수 없어요.",
      showCancelButton: true,
      confirmButtonColor: "#0eb1d2",
      confirmButtonText: "확인",
      cancelButtonText: "취소",
    }).then((res) => {
      if (res.isConfirmed) {
        onDelete(params.id);
        nav("/", { replace: true });
      };
    });
  };

  const onSubmit = (input) => {
    Swal.fire({
      icon: "warning",
      title: "일기를 정말 수정할까요?",
      showCancelButton: true,
      confirmButtonColor: "#0eb1d2",
      confirmButtonText: "확인",
      cancelButtonText: "취소",
    }).then((res) => {
      if (res.isConfirmed) {
        onUpdate(
          params.id,
          input.createdDate.getTime(),    // 타임스탬프 형식으로 변환
          input.images,
          input.content
        );
        nav('/', { replace: true });
      }
    });
  };

  return (
    <div>
      {
        curDiaryItem &&
        <div>
          <Header
            title={"일기 수정하기"}
            leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로 가기"} type={"DEFAULT"} />}
            rightChild={<Button onClick={onClickDelete} text={"삭제하기"} type={"NEGATIVE"} />}
          />
          <Editor initData={curDiaryItem} onSubmit={onSubmit} />
        </div>
      }
      {
        !curDiaryItem &&
        <div>
        </div>
      }
      
    </div>
  );
};

export default Edit;