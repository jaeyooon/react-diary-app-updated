// URL 파라미터를 통해서 하나의 일기 데이터를 context로부터 꺼내오는 작업을 하는 커스텀 훅
import { useContext, useState, useEffect} from "react";
import { DiaryStateContext } from "../App";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const useDiary = (id) => {
  const data = useContext(DiaryStateContext);   // 전체 일기 데이터 불러오기
  const [curDiaryItem, setCurDiaryItem] = useState();   // 현재 일기 데이터 state
  const nav = useNavigate();

  useEffect(() => {
      const currentDiaryItem = data.find((item) => String(item.id) === String(id));
  
      if (!currentDiaryItem) {
        Swal.fire({
          icon: "error",
          title: "존재하지 않는 일기입니다.",
          confirmButtonText: "확인",
          confirmButtonColor: "#0eb1d2",
        }).then((res) => {
          if (res.isConfirmed) {
            nav("/", { replace: true })
          }
        })
      };
  
      setCurDiaryItem(currentDiaryItem);
  }, [id]);
  
  return curDiaryItem;
};

export default useDiary;