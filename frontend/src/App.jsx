import './App.css'
import { useReducer, createContext, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import Notfound from './pages/Notfound';
import Edit from './pages/Edit';
import axiosInstance from './util/axios';

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.data;
    case 'CREATE':
      return [action.data, ...state];
    case 'UPDATE':
      return state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      );
    case 'DELETE':
      return state.filter(
        (item) => String(item.id) !== String(action.id)
      );
    default:
      return state;
  }
};

export const DiaryStateContext = createContext();
// data state의 값을 변경시키는 상태 변화 함수들도 context를 통해서 공급하도록 설정
export const DiaryDispatchContext = createContext();

function App() {
  const [isLoading, setIsLoading] = useState(true);   // 서버에서 일기 데이터를 불러오기 전까지 pages 컴포넌트들은 렌더링되지 않고 데이터 로딩중이라는 페이지가 렌더링되도록 설정
  const [loadError, setLoadError] = useState(false);
  const [data, dispatch] = useReducer(reducer, []);

  useEffect(() => {
    axiosInstance.get('/diaries')   // DB에 저장된 일기 데이터 불러오기
      .then((res) => {
        dispatch({
          type: "INIT",
          data: res.data,
        });
      })
      .catch((error) => {
        console.error(error);
        setLoadError(true);
      })
      .finally(() => setIsLoading(false));
  }, []);

  // 새로운 일기 추가 (id는 DB에서 생성)
  const onCreate = async (createdDate, images, content) => {
    const res = await axiosInstance.post('/diaries', { createdDate, images, content });
    dispatch({
      type: "CREATE",
      data: res.data,
    });
  };

  // 기존 일기 수정
  const onUpdate = async (id, createdDate, images, content) => {   // 수정에 필요한 데이터들
    const res = await axiosInstance.put(`/diaries/${id}`, { createdDate, images, content });
    dispatch({
      type: "UPDATE",
      data: res.data,
    });
  };

  // 기존 일기 삭제
  const onDelete = async (id) => {
    await axiosInstance.delete(`/diaries/${id}`);
    dispatch({
      type: "DELETE",
      id,
    });
  };

  if (isLoading) {
    return <div>데이터 로딩중입니다 ...</div>;
  }

  if (loadError) {
    return <div>일기 데이터를 불러오지 못했어요. 잠시 후 새로고침해 주세요.</div>;
  }

  return (
    <>
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider
          value={{
            onCreate,
            onUpdate,
            onDelete,
          }}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/new' element={<New />} />
            <Route path='/diary/:id' element={<Diary />} />
            <Route path='/edit/:id' element={<Edit />} />
            <Route path='*' element={<Notfound />} />
          </Routes>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    </>
  )
}

export default App
