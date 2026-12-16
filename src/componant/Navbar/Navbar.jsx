import { useContext, useEffect, useRef, useState } from "react";
import "./Navbar.css"
import { NavLink, Link, useNavigate } from "react-router-dom";
import { acountContext } from "../../Context/AcountContext";
import { cartContext } from "../../Context/cartContext/cartContext";

function Navbar() {
const {token , setToken } =    useContext(acountContext)
const { noumber } =    useContext(cartContext)
let navigate =   useNavigate()

function logout() {
    localStorage.removeItem('token');
    setToken(null)
    navigate("/login")
}

let [NavBar , setNavBar] = useState(false);

const changeSize =()=>
{
    if(window.scrollY > 50)
    {
        setNavBar(true)
    }
    else
    {
        setNavBar(false)
    }
 
}

window.addEventListener(' ',changeSize)


    let [menuOpen, setMenuOpen] = useState(true);
    const menuButtonRef = useRef(null)
    const menuListRef = useRef(null)

    // close the phone menu when the visitor taps outside it
    useEffect(() => {
        function closeIfOutside(e) {
            const inButton = menuButtonRef.current && menuButtonRef.current.contains(e.target)
            const inList = menuListRef.current && menuListRef.current.contains(e.target)
            if (!inButton && !inList) setMenuOpen(true)
        }
        document.addEventListener('mousedown', closeIfOutside)
        document.addEventListener('touchstart', closeIfOutside)
        return () => {
            document.removeEventListener('mousedown', closeIfOutside)
            document.removeEventListener('touchstart', closeIfOutside)
        }
    }, [])

    // header search: opens the products page with the typed words as the search
    const [headerSearch, setHeaderSearch] = useState("")
    function submitHeaderSearch(e) {
        e.preventDefault()
        const term = headerSearch.trim()
        setMenuOpen(true)
        setHeaderSearch("")
        navigate(term ? `/products?q=${encodeURIComponent(term)}` : "/products")
    }

    // close the phone menu after a link or button inside it is tapped
    function closeAfterTap(e) {
        if (e.target.closest('a, button')) setMenuOpen(true)
    }
    return (
        <nav  className={NavBar ? 'scrole':"noScrole"}>
            <ul className="">
                <li>

                    <Link className=" text-3xl font-bold ps-2  start-0 inline text-black" to=""> <i className="fa-solid fa-cart-shopping text-green-800" />fresh cart</Link>
                </li>
            </ul>
            <div className="menu   flex lg:hidden   " ref={menuButtonRef}
                onClick={() => {
                    setMenuOpen(!menuOpen)
                }}
            >
                <span></span>
                <span></span>
                <span></span>
            </div >
            <div className=" row1  ps-4 lg:ps-32">
            <ul ref={menuListRef} onClick={closeAfterTap} className={menuOpen ? "hidden lg:flex " : " "}>

<li className="lg:hidden w-full">
    <form role="search" onSubmit={submitHeaderSearch} className="flex gap-2">
        <label htmlFor="header-search" className="sr-only">Search products by name or brand</label>
        <input id="header-search" type="search" value={headerSearch} onChange={(e) => setHeaderSearch(e.target.value)}
            placeholder="Search products / ابحث عن منتج"
            className="flex-1 min-w-0 p-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
        <button type="submit" className="px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm font-medium">Search</button>
    </form>
</li>

{token ? <>
    <li>
    <NavLink className=" rounded  ms-1 flex-col lg:ms-0  w-auto  lg:flex  lg:mb-0 font-bold " to="">home</NavLink>
</li>
<li>
    <NavLink className=" rounded  ms-1 flex-col lg:ms-0 w-auto  lg:flex  lg:mb-0 font-bold " to="cart">cart</NavLink>
</li>
<li>
    <NavLink className=" rounded  ms-1 lg:ms-0 flex-col w-auto  lg:flex  lg:mb-0 font-bold " to="Wishlist">Wish list </NavLink>
</li>
<li>
    <NavLink className=" rounded  ms-1 lg:ms-0 flex-col w-auto  lg:flex  lg:mb-0 font-bold " to="products">Product</NavLink>
</li>
<li>
    <NavLink className=" rounded  ms-1 lg:ms-0 flex-col w-auto  lg:flex  lg:mb-0 font-bold " to="Categories">Categories</NavLink>
</li>
<li>
    <NavLink className=" rounded  ms-1 lg:ms-0 flex-col w-auto  lg:flex  lg:mb-0 font-bold " to="brands">Brands</NavLink>
</li>

<li className="lg:ms-96  row1 flex-row">
<span >
    <span className=" rounded  ms-1  flex-col   w-auto  lg:flex  lg:mb-0 font-bold " > {noumber} </span>
    <span className=" rounded  ms-1  flex-col   w-auto  lg:flex  lg:mb-0 font-bold " > <i className="fa-solid fa-cart-shopping text-2xl" /> </span>
</span>
<span>
    <button onClick={logout} className=" rounded  ms-1  flex-col   lg:flex  lg:mb-0 font-bold " >logout</button>
</span>
</li>

</>:<>
    <li>
    <NavLink className=" rounded  ms-1 lg:ms-0 flex-col w-auto  lg:flex  lg:mb-0 font-bold " to="login">login</NavLink>
</li>
<li>
    <NavLink className=" rounded  ms-1 lg:ms-0 flex-col w-auto  lg:flex  lg:mb-0 font-bold " to="register">register</NavLink>
</li>

</>}
</ul>
            </div>
        </nav>


        









    )
}

export default Navbar; 
