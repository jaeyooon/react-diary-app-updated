import ImageSlider from "./ImageSlider";

const Viewer = ({images, content}) => {

  const icon = ["🌻", "🌼", "🌸", "💐", "🌵"]
  const randomIndex = Math.floor(Math.random() * icon.length);
  let randomIcon = icon[randomIndex];

  return (
    <div className="Viewer">
      <section className="img_section w-full mb-[50px] flex flex-col items-center text-center">
        <h4 className="text-xl font-bold m-4">오늘 하루 n 컷</h4>
        <div className="w-[220px]">
          {images.length !== 0 ?
            <ImageSlider images={images} />
          :
            <div className="rounded-md w-[220px] h-32 bg-amber-100 flex items-center justify-center">
            <p className="text-[18px]">{randomIcon}</p>
            </div>
          }
          
        </div>
      </section>
      <section className="content_section flex flex-col items-center w-full mb-[50px]">
        <h4 className="text-xl font-bold m-4">오늘의 일기</h4>
        <div className="content-wrapper w-full bg-slate-100 rounded-md break-all break-words">    {/* 일기 내용이 길어지더라도 자연스럽게 줄바꿈이 되도록 word-break: keep all, overflow-wrap: break-word 속성 추가*/}
          <p className="p-5 text-xl leading-8">{content}</p>
        </div>
      </section>
    </div>
  )
};

export default Viewer;