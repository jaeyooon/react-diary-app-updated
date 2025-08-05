import './App.css'
import { useReducer, useRef, createContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import Notfound from './pages/Notfound';
import Edit from './pages/Edit';

const mockData = [
  {
    id: 1,
    createdDate: new Date("2025-06-23").getTime(),
    images: [],
    content: "1번 일기 내용",
  },
  {
    id: 2,
    createdDate: new Date("2025-06-22").getTime(),
    images: [],
    content: "2번 일기 내용",
  },
  {
    id: 3,
    createdDate: new Date("2025-07-05").getTime(),
    images: [],
    content: "3번 일기 내용",
  },
];

function reducer(state, action) {
  switch (action.type) {
    case 'CREATE':
      return [action.data, ...state];
    case 'UPDATE':
      return state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      );
    case 'DELETE':
      return state.filter((item) => String(item.id) !== String(action.id));
    default:
      return state;
  }
};

export const DiaryStateContext = createContext();
// data state의 값을 변경시키는 상태 변화 함수들도 context를 통해서 공급하도록 설정
export const DiaryDispatchContext = createContext();

function App() {
  const [data, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(4);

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
