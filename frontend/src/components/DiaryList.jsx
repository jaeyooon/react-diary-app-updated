import Button from "./Button";
import DiaryItem from "./DiaryItem";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const DiaryList = ({ data }) => {
  const nav = useNavigate();

  const [sortType, setSortType] = useState("latest");

  const onChangeSortType = (e) => {
    setSortType(e.target.value);
  };

  const getSortedData = () => {
    return data.toSorted((a, b) => {  // sort 메서드와 달리 원본 배열은 그대로 놔두고 정렬된 새로운 배열을 반환함. 
      if (sortType === 'oldest') {
        return Number(a.createdDate) - Number(b.createdDate);
      } else {
        return Number(b.createdDate) - Number(a.createdDate);
      }
    });
  };

  const sortedData = getSortedData();

  return (
    <div className="DiaryList">
      <div className="menu-bar my-4 flex gap-2">
        <select onChange={onChangeSortType} className="bg-slate-200 rounded-md px-3 py-2 text-xl cursor-pointer">
          <option value={"latest"}>최신순</option>
          <option value={"oldest"}>오래된 순</option>
        </select>
        <Button onClick={() => nav("/new")} text={"새 일기 쓰기"} type={"POSITIVE"} />
      </div>
      <div className="list-wrapper grid grid-cols-2 sm:grid-cols-3 gap-3 pb-2 border-b-2 border-dotted border-gray-200">
        {sortedData.map((item) => <DiaryItem key={item.id} {...item} />)}
      </div>
    </div>
  );
};

export default DiaryList;