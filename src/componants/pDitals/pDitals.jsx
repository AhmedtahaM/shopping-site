import axios from 'axios'
import { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Lodar from '../lodar/lodar'
import Slider from 'react-slick'
import { cartContext } from '../../Context/cartContext/cartContext'
import toast from 'react-hot-toast'

export default function PDitals() {
const [det, setDet] = useState({})
let {id} = useParams()

function getD(){
  axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
  .then((data)=>setDet(data.data.data))
  .catch((error)=>console.log(error))
}
console.log(det)
 

useEffect(() =>{
  document.title="Product"
  },[]);


  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,};

useEffect(() => {
  getD();
}, []);
console.log(id)

const [isVisible, setIsVisible] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setIsVisible(false);
  } ,  3000   ); 

  return () => clearTimeout(timer);
}, []);

const { addToCart} =useContext (cartContext)
const {setNoumber} = useContext (cartContext)


async function addtoCartBtn(id) {
let{data} = await addToCart(id);
toast.success(data.message ,{
  position:"top-right" ,
  style: {background:"#008000"},
});
setNoumber(data.numOfCartItems)
}
console.log(det.id)
  return (

<div>
    { isVisible?   <Lodar/>  :  
      <div className="mt-6">
      <div className='container12 '>
      
      <div className="row1 lg:flex-row md:flex-col">
      <div className=' lg:w-1/4 w-full'>
      
      <Slider {...settings}>
                  {det.images?.map((image, index) => (
                    <img key={index} src={image} alt={det.title ?? `Slide ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} className="w-full h-[40vh] max-h-72 lg:h-72 object-contain" />
                  ))}
                </Slider>
      </div>
      <div className='w-full lg:w-3/4 md:w-auto p-3 flex flex-col lg:block'>
      <h1 className=' text-2xl'>
        {det.title}
      </h1>
      <p className="order-last">
        {det.description}
      </p>
      <div className='row1 justify-between'>
        <strong>{det.price} EGP</strong>
        <p><i className="fa-solid fa-star text-yellow-500"></i>  { det.ratingsAverage }  </p>
      </div>
      <div>  <button type="submit" id='submit'  onClick={() => addtoCartBtn(det.id)}   className="focus:outline-none text-white w-full sm:w-auto sm:px-10 min-h-[2.75rem] bg-green-400 hover:bg-green-500 active:bg-green-600 focus-visible:ring-4 focus-visible:ring-green-300 font-medium rounded-lg text-sm px-5 py-3 me-2 mb-2 dark:bg-green-500 dark:hover:bg-green-500 dark:focus:ring-green-500"> + add</button> </div>
      </div>
      </div>
    </div>
  </div>
 }
  </div>
  )
}
