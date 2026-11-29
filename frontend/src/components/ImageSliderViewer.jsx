import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { getImageUrl } from '../util/get-image-url';

const ImageSliderViewer = ({images}) => {
  return (
    <Carousel className="w-[203px] sm:w-80 flex items-center" autoPlay showThumbs={false} infiniteLoop>
      {images.map(image => (
        <div key={image}>
          <img src={getImageUrl(image)}
            alt={image}
            className='rounded-md w-[203px] h-32 sm:w-80 sm:h-48'
          />
        </div>
      ))}

    </Carousel>
  )
}

export default ImageSliderViewer;