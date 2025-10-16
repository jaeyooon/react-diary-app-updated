import './App.css'
import { useReducer, useRef, createContext, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import Notfound from './pages/Notfound';
import Edit from './pages/Edit';

function reducer(state, action) {
  let nextState;

  switch (action.type) {
    case 'INIT':
      return action.data;
    case 'CREATE':
      {
        nextState = [action.data, ...state];
        break;
      }
    case 'UPDATE':
      {
        nextState = state.map((item) =>
          String(item.id) === String(action.data.id)
            ? action.data
            : item
        );
        break;
      }
    case 'DELETE':
      {
        nextState = state.filter(
          (item) => String(item.id) !== String(action.id)
        );
        break;
      }
    default:
      return state;
  }

  localStorage.setItem("diary", JSON.stringify(nextState));   // 로컬 스토리지에 변경된 데이터 보관
  return nextState;
};

export const DiaryStateContext = createContext();
// data state의 값을 변경시키는 상태 변화 함수들도 context를 통해서 공급하도록 설정
export const DiaryDispatchContext = createContext();

function App() {
  const [isLoading, setIsLoading] = useState(true);   // App 컴포넌트의 일기 데이터 state의 초기값이 설정되기 이전까지 isLoading state의 값을 통해 pages 컴포넌트들은 렌더링되지 않고 데이터 로딩중이라는 페이지가 렌더링되도록 설정
  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(0);

  useEffect(() => {
    const storedData = localStorage.getItem("diary");   // 저장된 일기 데이터 꺼내옴(문자열 형태로 저장되어 있음)
    if (!storedData) {
      setIsLoading(false);
      return;
    }

    const parsedData = JSON.parse(storedData);    // 문자열 형태로 저장되어있는 데이터를 객체 형태로 변환
    if (!Array.isArray(parsedData)) {   // parsedData가 배열이 아닐 때의 예외처리
      setIsLoading(false);
      return;
    }

    let maxId = 0;
    parsedData.forEach((item) => {
      if (Number(item.id) > maxId) {
        maxId = Number(item.id)
      }
    })

    idRef.current = maxId + 1;    // 새로운 일기가 생성될 때에도 기존의 일기 데이터의 id 값과 겹치지 않도록!

    dispatch({
      type: "INIT",
      data: parsedData,
    });
    setIsLoading(false);
  }, []);

  // 새로운 일기 추가
  const onCreate = (createdDate, images, content) => {
    // 새로운 일기 추가하는 기능
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        createdDate,
        images,
        content,
      },
    });
  };

  // 기존 일기 수정
  const onUpdate = (id, createdDate, images, content) => {   // 수정에 필요한 데이터들
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createdDate,
        images,
        content
      }
    });
  };

  // 기존 일기 삭제
  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id,
    });
  };

  if (isLoading) {
    return <div>데이터 로딩중입니다 ...</div>;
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
