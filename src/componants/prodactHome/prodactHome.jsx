import { useContext, useEffect, useState } from "react"

import axios from 'axios'
import Lodar from "../lodar/lodar"
import { Link, useSearchParams } from "react-router-dom"
import { cartContext } from "../../Context/cartContext/cartContext"
import toast from "react-hot-toast"
import { Wishcontext } from "../../Context/wishContext/wishContext"

const inputClass = "w-full p-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 focus:outline-none focus:ring-2"

export default function ProdactHome({ withSearch = false }) {
  const [prodacte, setProdacte] = useState([])
  const [loaded, setLoaded] = useState(false)
  // the search text lives in the address (?q=...) so the header search can open it with a term
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get("q") ?? ""
  const [category, setCategory] = useState("")
  const [brand, setBrand] = useState("")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [sort, setSort] = useState("default")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const {setNoumber} = useContext (cartContext)
  function predact() {
    axios.get(`https://ecommerce.routemisr.com/api/v1/products`)

      .then((data) => setProdacte(data.data.data))
      .catch((err) => console.log(err))
      .finally(() => setLoaded(true))
  }

  function setQuery(value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set("q", value)
      else next.delete("q")
      return next
    }, { replace: true })
  }

  // all filtering works on the products already loaded (no new API call)
  const categoryNames = [...new Set(prodacte.map((p) => p.category?.name).filter(Boolean))].sort()
  const brandNames = [...new Set(prodacte.map((p) => p.brand?.name).filter(Boolean))].sort()

  const search = query.trim().toLowerCase()
  const min = minPrice === "" ? null : Number(minPrice)
  const max = maxPrice === "" ? null : Number(maxPrice)

  let visibleProducts = prodacte.filter((product) => {
    if (search) {
      const inName = (product.title ?? "").toLowerCase().includes(search)
      const inBrand = (product.brand?.name ?? "").toLowerCase().includes(search)
      if (!inName && !inBrand) return false
    }
    if (category && product.category?.name !== category) return false
    if (brand && product.brand?.name !== brand) return false
    if (min !== null && !(product.price >= min)) return false
    if (max !== null && !(product.price <= max)) return false
    return true
  })
  if (sort === "low") visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price)
  if (sort === "high") visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price)

  const activeFilterCount = [category, brand, minPrice, maxPrice].filter((v) => v !== "").length + (sort !== "default" ? 1 : 0)
  const anyFilterOn = activeFilterCount > 0 || query !== ""

  function clearFilters() {
    setCategory("")
    setBrand("")
    setMinPrice("")
    setMaxPrice("")
    setSort("default")
    setQuery("")
  }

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
        <label htmlFor="product-search" className="sr-only">Search products by name or brand</label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or brand / ابحث بالاسم أو الماركة"
          className="w-full p-2.5 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 focus:outline-none focus:ring-2"
        />

        <div className="flex items-center justify-between gap-2 mt-3">
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-controls="product-filters"
            className="md:hidden px-3 py-2 text-sm font-medium rounded-lg border border-gray-300 bg-white text-gray-900"
          >
            {filtersOpen ? "Hide filters" : "Filters"}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""} / فلاتر
          </button>
          {anyFilterOn && (
            <button
              type="button"
              onClick={clearFilters}
              className="px-3 py-2 text-sm font-medium rounded-lg text-green-800 underline"
            >
              Clear filters / امسح الفلاتر
            </button>
          )}
        </div>

        <div
          id="product-filters"
          className={`${filtersOpen ? "grid" : "hidden"} md:grid mt-3 grid-cols-2 md:grid-cols-5 gap-2 sm:gap-3`}
        >
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
            Category
            <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {categoryNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
            Brand
            <select className={inputClass} value={brand} onChange={(e) => setBrand(e.target.value)}>
              <option value="">All brands</option>
              {brandNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
            Min price (EGP)
            <input type="number" min="0" inputMode="numeric" className={inputClass} value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="0" />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
            Max price (EGP)
            <input type="number" min="0" inputMode="numeric" className={inputClass} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Any" />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-gray-700">
            Sort by price
            <select className={inputClass} value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Default order</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        {loaded && prodacte.length > 0 && (
          <p className="mt-3 text-xs text-gray-600" aria-live="polite">
            Showing {visibleProducts.length} of {prodacte.length} products
          </p>
        )}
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
        <div className="col-span-full flex flex-col items-center gap-3 py-10 text-gray-600">
          <p>{prodacte.length === 0 ? "No products found" : "No products match your search or filters"}</p>
          {prodacte.length > 0 && anyFilterOn && (
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-green-500 hover:bg-green-600 text-white"
            >
              Clear filters / امسح الفلاتر
            </button>
          )}
        </div>
      )}
    </div>
  </div>
);
}
