import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { logout, reset } from "../features/auth/authSlice"

const Header = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate("/login");
  }

  const isActive = (path) => location.pathname === path;

  return (

<header className="bg-black/95 backdrop-blur-md text-white shadow-2xl sticky top-0 z-50 border-b border-gray-800 py-2">

<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">

{/* LOGO */}

<Link to="/" className="flex items-center space-x-2 group shrink-0">

<div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-3 py-1 rounded-lg font-black text-white text-md tracking-wider">
AI
</div>

<span className="text-lg sm:text-xl font-black tracking-tight uppercase text-white group-hover:text-blue-400 transition-colors">
Interviewer
</span>

</Link>

{/* DESKTOP NAV */}

<nav className="hidden md:flex items-center space-x-6">

{user ? (

<>
<Link
to="/about"
className={`text-sm font-bold uppercase tracking-widest transition-all ${
isActive('/about')
? 'text-blue-400 border-b-2 border-blue-400'
: 'text-white-400 hover:text-blue-400 border-b-2 border-transparent'
}`}
>
About
</Link>
<Link
to="/"
className={`text-sm font-bold uppercase tracking-widest transition-all ${
isActive('/')
? 'text-blue-400 border-b-2 border-blue-400'
: 'text-white-400 hover:text-blue-400 border-b-2 border-transparent'
}`}
>
Dashboard
</Link>

<Link
to="/profile"
className={`text-sm font-bold uppercase tracking-widest transition-all ${
isActive('/profile')
? 'text-blue-400 border-b-2 border-blue-400'
: 'text-white-400 hover:text-blue-400 border-b-2 border-transparent'
}`}
>
Profile
</Link>

<div className="flex items-center space-x-2 bg-[#111] px-4 py-1.5 rounded-full border border-gray-800">
<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>

<span className="text-xs font-bold text-white uppercase">
{user?.name?.split(' ')[0] || "User"}
</span>
</div>

<button
onClick={onLogout}
className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-90 text-white text-xs font-black uppercase tracking-widest py-2.5 px-5 rounded-xl transition duration-300 shadow-lg active:scale-95"
>
Logout
</button>

</>

) : (

<div className="flex space-x-6">

<Link
to="/login"
className={`text-sm font-bold uppercase tracking-widest transition-all ${
isActive('/login')
? 'text-blue-400 border-b-2 border-blue-400'
: 'text-white-400 hover:text-blue-400 border-b-2 border-transparent'
}`}
>
Login
</Link>

<Link
to="/register"
className={`text-sm font-bold uppercase tracking-widest transition-all ${
isActive('/register')
? 'text-blue-400 border-b-2 border-blue-400'
: 'text-white-400 hover:text-blue-400 border-b-2 border-transparent'
}`}
>
Register
</Link>

</div>

)}

</nav>

{/* MOBILE MENU BUTTON */}

<button
onClick={() => setIsMenuOpen(!isMenuOpen)}
className="md:hidden p-2 rounded-lg bg-[#111] border border-gray-800 text-gray-400 hover:text-blue-400 transition-colors"
>

<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">

{isMenuOpen ? (

<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
d="M6 18L18 6M6 6l12 12" />

) : (

<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
d="M4 6h16M4 12h16M4 18h16" />

)}

</svg>

</button>

</div>

</header>

  )
}

export default Header