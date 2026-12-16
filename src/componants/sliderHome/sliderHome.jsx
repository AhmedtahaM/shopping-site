import axios from 'axios'
import  { useEffect, useState } from 'react'
 import Slider from "react-slick";

export default function SliderHome() {
  const [slid, setSlid] = useState([])

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

 function set(){

  
  axios.get(`https://ecommerce.routemisr.com/api/v1/categories`)

  .then((data) => setSlid(data.data.data))
  .catch((err) => console.log(err))


}
console.log(slid)
 
useEffect(() => {
  set()


}, []);


  return (
    <div>
<div className="hidden sm:block">
 <Slider {...settings}>
{ slid.map((category)=> 
  
  <div  key={category._id}>
    <img src={category.image} alt={category.name} loading="lazy" className='h-1002'  />
    <h3>{category.name}</h3>
  </div>
  
  )}


    </Slider>
</div>

    <div className="grid grid-cols-2 gap-3 p-2 sm:hidden">
      {slid.map((category) =>
        <div key={category._id} className="flex flex-col rounded bg-white overflow-hidden shadow-sm">
          <img src={category.image} alt={category.name} loading="lazy" className="w-full h-32 object-cover" />
          <h3 className="p-2 text-center text-base font-semibold break-words">{category.name}</h3>
        </div>
      )}
    </div>

    </div>
  )
}
