

import { useContext, useEffect, useState } from "react"

import axios from 'axios'
import Lodar from "../lodar/lodar"
import { Link } from "react-router-dom"
import { cartContext } from "../../Context/cartContext/cartContext"
import toast from "react-hot-toast"
import { Wishcontext } from "../../Context/wishContext/wishContext"

export default function ProdactHome({ withSearch = false }) {
  const [prodacte, setProdacte] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [query, setQuery] = useState("")
  const {setNoumber} = useContext (cartContext)
  function predact() {
    axios.get(`https://ecommerce.routemisr.com/api/v1/products`)

      .then((data) => setProdacte(data.data.data))
      .catch((err) => console.log(err))
      .finally(() => setLoaded(true))
  }

  // filter the products already loaded (no new API call)
  const search = query.trim().toLowerCase()
  const visibleProducts = search
    ? prodacte.filter((product) => product.title.toLowerCase().includes(search))
    : prodacte
  useEffect(() => {

    predact();

  }, [])
 
  
  const {addToWish}=  useContext(Wishcontext)
  async function Addwish(id){
  let {data}= await addToWish(id)
  
  toast.success(data.message ,{
    position:"top-right" ,
 style: {background:"#008000"},
  icon:'❤'
  });
  }

  const { addToCart} =useContext (cartContext)

  async function addtoCartBtn(i){
    let{data}= await  addToCart(i)
    toast.success(data.message ,{
     position:"top-right" ,
     style: {background:"#008000"},
   });
   setNoumber(data.numOfCartItems)
   
     }
  return (

    <div className="container1">
    <h1 className="sr-only">Products</h1>
    {withSearch && (
      <div className="px-2 sm:px-4 pt-4">
        <label htmlFor="product-search" className="sr-only">Search products by name</label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products by name / ابحث باسم المنتج"
          className="w-full p-2.5 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 focus:outline-none focus:ring-2"
        />
      </div>
    )}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 p-2 sm:p-4">
      {!loaded ? (
        <div className="col-span-full flex flex-col items-center py-10">
          <Lodar/>
          <p>Loading...</p>
        </div>
      ) : visibleProducts.length > 0 ? (
        visibleProducts.map((product) => (
          <div className="flex flex-col h-full bg-white rounded-lg border-2 border-transparent p-2 sm:p-3 transition duration-200 hover:border-green-500 hover:shadow-xl hover:shadow-green-300" key={product._id}>
            <div className="relative">
              <Link to={`/productDetails/${product._id}`} className="block">
                <div className="aspect-square w-full overflow-hidden rounded bg-gray-50 flex items-center justify-center">
                  <img src={product.imageCover} alt={product.title} loading="lazy" className="w-full h-full object-contain" />
                </div>
                <div className="mt-2 min-h-[3.25rem]">
                  <h3 className="text-xs text-gray-500 truncate">{product.category.name}</h3>
                  <h5 className="text-sm font-semibold truncate">{product.title.split(' ').slice(0, 2).join(' ')}</h5>
                </div>
                <div className="flex justify-between items-center gap-2 mt-2">
                  <strong className="text-sm sm:text-base">{product.price} EGP</strong>
                  <p className="flex items-center gap-1 text-sm">
                    {product.ratingsAverage}
                    <i className="fa-solid fa-star text-yellow-500"></i>
                  </p>
                </div>
              </Link>
              <button
                type="button"
                aria-label="Add to wishlist"
                onClick={() => Addwish(product.id)}
                className="absolute top-1 right-1 flex items-center justify-center h-10 w-10 rounded-full bg-white/90 shadow text-xl transition hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
              >
                <i className="fa-solid fa-heart" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => addtoCartBtn(product.id)}
              className="relative z-10 mt-4 w-full min-h-[2.5rem] py-2 px-3 rounded bg-green-500 hover:bg-green-600 active:bg-green-700 text-white text-sm font-medium transition focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
            >
              + Add
            </button>
          </div>
        ))
      ) : (
        <div className="col-span-full flex flex-col items-center py-10 text-gray-600">
          <p>{prodacte.length === 0 ? "No products found" : "No products match your search"}</p>
        </div>
      )}
    </div>
  </div>
);
}
