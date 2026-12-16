import React from 'react'
import img1 from "../../assets/photo/bag.jpg"
import img2 from "../../assets/photo/sher.jpg"
import img3 from "../../assets/photo/ring.jpg"
import img5 from "../../assets/photo/up.jpg"
import img6 from "../../assets/photo/down.jpg"
import Slider from 'react-slick'

export default function Slider2() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,

  };



  return (
    <>
    <div className="container1 pb-3 sm:pb-8 ">
    <div className="inear ">
      <div className=" flex lg:flex-row flex-col" >
      <div  className='container12  ' >
       <Slider {...settings}  className=' w-full md:w-1/2 md:ms-40'><div className=' '>
      
       <img src={img1} className='w-100' alt="Fresh cart banner 1"/>
      </div>
      
      <div>
        <img src={img2} className='w-100' alt="Fresh cart banner 2" loading="lazy"/>
      </div>
      <div>
        <img src={img3} className='w-100' alt="Fresh cart banner 3" loading="lazy"/>
      </div>
      

    </Slider>
</div>

  <div className=' container1 w-full md:w-96 grid grid-cols-2 gap-2 md:block'>

      <div>
        <img src={img5} alt="Fresh cart offer 1" loading="lazy"/>
      </div>
      <div>
        <img src={img6} alt="Fresh cart offer 2" loading="lazy"/>
      </div>
    
    </div>
      </div>
    </div>
    </div>
    
    </>
  )
}
