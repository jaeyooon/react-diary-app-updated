import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { getImageUrl } from '../util/get-image-url';

const ImageSlider = ({images}) => {
  return (
    <Carousel className="w-[203px] sm:w-[181px]" autoPlay showThumbs={false} infiniteLoop>
      {images.map(image => (
        <div key={image}>
          <img src={getImageUrl(image)}
            alt={image}
            className='rounded-md w-[203px] sm:w-[181px] h-32'
          />
        </div>
      ))}

    </Carousel>
  )
}

export default ImageSlider