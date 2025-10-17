import { useState, useContext } from "react";
import { DiaryStateContext } from "../App";

import Button from "../components/Button";
import DiaryList from "../components/DiaryList";
import Header from "../components/Header";
import usePageTitle from "../hooks/usePageTitle";

const getMonthlyData = (pivotDate, data) => {
  const beginTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth(),
    1,    // 해당 월의 0시 0분 0초
    0,
    0,
    0
  ).getTime();  // 타임 스탬프 형태로 저장

  const endTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth() + 1,
    0,   // 이전 달의 마지막 날
    23,
    59,
    59
  ).getTime();

  return data.filter(   // 📌 이번 달에 해당하는 일기 데이터만 추출
    (item) =>
      beginTime <= item.createdDate && item.createdDate <= endTime
  );
};

const Home = () => {
  const data = useContext(DiaryStateContext);
  const [pivotDate, setPivotDate] = useState(new Date());
  usePageTitle("MY 다이어리");

  const monthlyData = getMonthlyData(pivotDate, data);

  const onIncreaseMonth = () => {
    setPivotDate(
      new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1)
    );
  };
  const onDecreaseMonth = () => {
    setPivotDate(
      new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1)
    );
  };

  return (
    <div>
      <Header 
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`}
        leftChild={<Button onClick={onDecreaseMonth} text={"<"} type={"DEFAULT"} />}
        rightChild={<Button onClick={onIncreaseMonth} text={">"} type={"DEFAULT"} />}
      />
      <DiaryList data={monthlyData} />
    </div>
  );
};

export default Home;