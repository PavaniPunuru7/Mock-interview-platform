import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { login, googleLogin, reset } from '../features/auth/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google'

const Login = () => {

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const { email, password } = formData

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth)

  useEffect(() => {

    if (isError) {
      toast.error(message)
      dispatch(reset())
    }

    if (isSuccess || user) {
      navigate('/')
      dispatch(reset())
    }

  }, [user, isError, isSuccess, message, navigate, dispatch])


  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }


  const onSubmit = (e) => {
    e.preventDefault()

    const userData = {
      email,
      password
    }

    dispatch(login(userData))
  }


  const handleGoogleSuccess = (credentialResponse) => {

    if (credentialResponse.credential) {
      dispatch(googleLogin(credentialResponse.credential))
    } else {
      toast.error('Something went wrong. Please try again.')
    }

  }


  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-screen bg-black'>
        <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500'></div>
      </div>
    )
  }


  return (

<div className='flex justify-center items-center min-h-screen bg-black sm:px-6 py-10 text-white'>

  <div className='w-full max-w-md bg-[#111111] p-6 sm:p-10 border border-white/20 rounded-2xl shadow-xl'>

    <div className='text-center mb-8'>

      <h2 className='text-xs font-black uppercase tracking-[0.3em] bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2'>
        AI Interviewer
      </h2>

      <h1 className='text-3xl sm:text-4xl font-black leading-tight'>
        Welcome <span className='bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent'>Back</span>
      </h1>

      <p className='text-white mt-3 text-sm sm:text-base px-2'>
        Sign in to sharpen your technical skills
      </p>

    </div>


    <form onSubmit={onSubmit} className='grid grid-cols-1 gap-4'>


      {/* EMAIL */}

      <div className='space-y-1'>
        <label className='text-[10px] font-bold uppercase text-white ml-1'>
          Email
        </label>

        <input
          type="email"
          name="email"
          value={email}
          className='w-full p-3 bg-[#1a1a1a] border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all'
          placeholder='pavani@gmail.com'
          onChange={onChange}
          required
        />
      </div>


      {/* PASSWORD */}

      <div className='space-y-1'>
        <label className='text-[10px] font-bold uppercase text-white ml-1'>
          Password
        </label>

        <input
          type="password"
          name="password"
          value={password}
          className='w-full p-3 bg-[#1a1a1a] border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all'
          placeholder='********'
          onChange={onChange}
          required
        />
      </div>


      {/* LOGIN BUTTON */}

      <button
        type="submit"
        className='w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-3.5 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg mt-4 active:scale-[0.98]'
      >
        Login to Account
      </button>

    </form>


    {/* SOCIAL LOGIN */}

    <div className="my-8 flex items-center">

      <div className="flex-grow border-t border-white/20"></div>

      <span className="mx-4 text-white text-[10px] font-black tracking-widest uppercase">
        Social Login
      </span>

      <div className="flex-grow border-t border-white/20"></div>

    </div>


    <div className="w-full flex items-center justify-center">

      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={() => toast.error('Google login failed')}
        theme="outline"
        size="large"
        width="100%"
        text="continue_with"
      />

    </div>


    {/* REGISTER LINK */}

    <p className="mt-8 text-center text-sm text-white">

      New here?

      <Link
        to="/register"
        className="font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hover:opacity-80"
      >
        {" "}Create an account
      </Link>

    </p>

  </div>

</div>

  )
}

export default Login