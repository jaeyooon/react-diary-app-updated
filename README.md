### 🌻 리액트 일기장(업데이트)  
<div align=center> 
  <img src="https://img.shields.io/badge/JavaScript-yellow?style=for-the-badge&logo=javascript&logoColor=white"> 
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/tailwindcss-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=white">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white">
</div><br/>

> 📌 frontend 폴더는 **Vercel** 이용하여 배포 & backend 폴더는 **Render**를 이용하여 배포하였습니다.  
>    
> 👉 https://react-my-diary.vercel.app/  

- 이미지 업로드를 포함한 일기 추가, 수정, 삭제, 상세보기 기능
- 월별 일기 데이터 정렬(최신순 / 오래된 순)
- **MongoDB 이용하여 일기 데이터 보관**
  > 💡 이미지 파일은 Cloudinary에 저장, 이미지 주소(글자)만 저장
- **Cloudinary 에 이미지 파일 저장**
  > 💡 Render 디스크에 저장하면 재배포할 때 지워지고, DB에 이미지를 넣으면 무겁고 비효율적이므로 이미지 전용 저장소인 Cloudinary에 저장!
- sweetalert2를 이용하여 알림창 구현
- 페이지별 타이틀 설정 & Favicon & 오픈 그래프 태그 설정
  - Favicon 아이콘 출처  
    <a href="https://www.flaticon.com/kr/" title="아이콘 출처">Freepik - Flaticon</a>
- 반응형 웹 디자인 구현<br><br/>
  ![Image](https://github.com/user-attachments/assets/6ac0fe3a-7260-41ab-9655-d28499a9493c)


  
> ✅ **Claude Code**를 통해 배포환경에서 이미지 업로드 기능이 제대로 작동하지 않는 문제를 해결하였습니다.  
> - 이전에 배포환경에서 업로드 기능이 제대로 되지 않았던 이유는 백엔드에서 이미지를 저장하는 경로를 잘못 설정했기 떄문임을 알게 되었습니다.
> - 추가적으로 프론트엔드에서 백엔드에 업로드된 이미지를 요청했을때 응답받은 이미지 주소 형태와 요청한 주소 형태가 일치하지 않아 오류가 났을 것이라는 점도 알게 되었습니다.
> - 위 두가지 문제가 발생하지 않았더라도 Render는 재시작하거나 다시 배포하면 디스크가 초기화된다는 한계점이 있었으므로 Cloudinary와 같은 외부 클라우드 스토리지와의 연동이 필요했음을 알게되었습니다.

---

- 이미지 업로드를 포함한 일기 추가, 수정, 상세보기 예시는 아래와 같습니다.
  - 이미지를 포함한 일기 추가 및 상세보기<br><br/>
    ![Image](https://github.com/user-attachments/assets/4985afd0-b6e3-419a-803e-e34f1aa0b546) 
  - 이미지를 포함한 일기 수정
    - 새로운 이미지 추가<br><br/>
      ![Image](https://github.com/user-attachments/assets/5e8e426e-e4b1-4f06-88a3-b6a9e5885992)
    - 기존 이미지 삭제(이미지를 클릭해서 삭제할 수 있도록 함)<br><br/>
      ![Image](https://github.com/user-attachments/assets/3796d543-02c1-452e-be92-f43cc16fe8ca)
  - 이미지를 포함하지 않고 일기를 추가하는 경우 다이어리 목록들이 나오는 홈 화면에서 노란 배경에 5개의 아이콘이 랜덤하게 나오도록 함<br><br/>
    ![Image](https://github.com/user-attachments/assets/e89d0d48-fb99-4386-9bb1-726b1985014b)
  
