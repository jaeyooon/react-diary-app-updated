import Button from "../components/Button";
import Editor from "../components/Editor";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { DiaryDispatchContext } from "../App";
import usePageTitle from "../hooks/usePageTitle";
import { showErrorAlert } from "../util/show-error-alert";

const New = () => {
  const { onCreate } = useContext(DiaryDispatchContext);
  const nav = useNavigate();

  usePageTitle("새 일기 쓰기");

  const onSubmit = async (input) => {
    try {
      await onCreate(
        input.createdDate.getTime(),
        input.images,
        input.content,
      );
      nav('/', { replace: true });    // DB에 저장이 끝난 뒤 홈으로 이동
    } catch (error) {
      console.error(error);
      showErrorAlert("일기를 저장하지 못했어요.");
    }
  };

  return (
    <div>
      <Header
        title={"새 일기 쓰기"}
        leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로 가기"} type={"DEFAULT"} />}
      />
      <Editor onSubmit={onSubmit} />
    </div>
  );
};

export default New;