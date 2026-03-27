import { useState, useEffect } from "react"
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createSession, getSessions, reset, deleteSession } from '../features/sessions/sessionSlice'
import { toast } from 'react-toastify'
import SessionCard from "../components/SessionCard"
import robot from '../assets/robot.webp'

const ROLES = [
  "MERN Stack Developer",
  "MEAN Stack Developer",
  "Full Stack Python",
  "Full Stack Java",
  "Frontend Developer",
  "Backend Developer",
  "Data Scientist",
  "Data Analyst",
  "Machine Learning Engineer",
  "DevOps Engineer",
  "Cloud Engineer (AWS/Azure/GCP)",
  "Cybersecurity Engineer",
  "Blockchain Developer",
  "Mobile Developer (iOS/Android)",
  "Game Developer",
  "UI/UX Designer",
  "QA Automation Engineer",
  "Product Manager"
];

const LEVELS = ["Junior", "Mid-Level", "Senior"];
const TYPES = [
  { label: 'Oral only', value: 'oral-only' },
  { label: 'Coding Mix', value: 'coding-mix' }
];
const COUNTS = [5, 10, 15];

const Dashboard = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const { sessions, isLoading, isGenerating, isError, message } = useSelector((state) => state.sessions);

  const isProcessing = isGenerating;

  const [formData, setFormData] = useState({
    role: user?.preferredRole || ROLES[0],
    level: LEVELS[0],
    interviewType: TYPES[1].value,
    count: COUNTS[0],
  });

  useEffect(() => {
    dispatch(getSessions());
  }, [dispatch]);

  useEffect(() => {
    if (isError && message) {
      toast.error(message);
      dispatch(reset());
    }
  }, [isError, message, dispatch]);

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(createSession(formData));
  }

  const viewSession = (session) => {
    if (session.status === 'completed') {
      navigate(`/review/${session._id}`);
    } else if (session.status === 'in-progress') {
      navigate(`/interview/${session._id}`);
    } else {
      toast.info('Session not ready yet')
    }
  }

  const handleDelete = (e, sessionId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this session?')) {
      dispatch(deleteSession(sessionId));
      toast.error('Session Deleted')
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-black text-white py-10">

      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* HEADER */}

       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-800 pb-8">

  {/* LEFT SIDE */}
  <div className="flex items-center gap-6">

    {/* ROBOT IMAGE */}
    <img
      src={robot}
      alt="AI Robot"
      className="w-40 h-40 object-contain"
    />

    {/* TEXT */}
    <div>
      <h1 className="text-4xl font-black tracking-tight">
        Welcome,
        <span className="ml-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
          {user?.name?.split(' ')[0] || "User"}
        </span>
      </h1>

      <p className="text-gray-400 mt-2 text-lg">
        Ready for your technical prep?
      </p>
    </div>

  </div>

  {/* TOTAL SESSIONS */}
  <div className="bg-[#111] border border-gray-800 rounded-2xl px-6 py-4 text-center shadow-lg">

    <p className="text-sm text-gray-400 uppercase tracking-widest">
      Total Sessions
    </p>

    <p className="text-3xl font-black text-white">
      {sessions.length}
    </p>

  </div>

</div>


        {/* NEW INTERVIEW CARD */}

        <div className="bg-[#111] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden">
<div className="bg-gradient-to-r from-sky-500 to-blue-700 px-8 py-5">

            <h2 className="text-lg font-bold text-white flex items-center">
              <span className="w-2 h-6 bg-white rounded-full mr-3"></span>
              New Interview
            </h2>

          </div>

          <form
            onSubmit={onSubmit}
            className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end"
          >

            {/* ROLE */}

<div className="space-y-2">
  <label className="text-sm text-white font-semibold tracking-wide">
    Role
  </label>

  <select
    name="role"
    value={formData.role}
    onChange={onChange}
    className="w-full bg-[#121212] text-white border border-gray-600 rounded-xl p-3 text-sm 
    focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
  >
    {ROLES.map((role) => (
      <option key={role}>{role}</option>
    ))}
  </select>
</div>


{/* LEVEL */}

<div className="space-y-2">
  <label className="text-sm text-white font-semibold tracking-wide">
    Level
  </label>

  <select
    name="level"
    value={formData.level}
    onChange={onChange}
    className="w-full bg-[#121212] text-white border border-gray-600 rounded-xl p-3 text-sm 
    focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
  >
    {LEVELS.map((level) => (
      <option key={level}>{level}</option>
    ))}
  </select>
</div>


{/* LENGTH */}

<div className="space-y-2">
  <label className="text-sm text-white font-semibold tracking-wide">
    Length
  </label>

  <select
    name="count"
    value={formData.count}
    onChange={onChange}
    className="w-full bg-[#121212] text-white border border-gray-600 rounded-xl p-3 text-sm 
    focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
  >
    {COUNTS.map((count) => (
      <option key={count} value={count}>
        {count} Questions
      </option>
    ))}
  </select>
</div>


{/* TYPE */}

<div className="space-y-2">
  <label className="text-sm text-white font-semibold tracking-wide">
    Type
  </label>

  <select
    name="interviewType"
    value={formData.interviewType}
    onChange={onChange}
    className="w-full bg-[#121212] text-white border border-gray-600 rounded-xl p-3 text-sm 
    focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
  >
    {TYPES.map((type) => (
      <option key={type.value} value={type.value}>
        {type.label}
      </option>
    ))}
  </select>
</div>


{/* BUTTON */}

<button
  type="submit"
  disabled={isProcessing}
  className={`h-[48px] rounded-xl font-semibold text-white flex items-center justify-center gap-2 
  transition-all shadow-lg hover:shadow-blue-500/40
  ${isProcessing
    ? "bg-gray-700 cursor-not-allowed"
    : "bg-gradient-to-r from-sky-500 to-blue-700 hover:scale-105"}
  `}
>

  {isProcessing ? (
    <>
      <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
      Generating...
    </>
  ) : (
    "Start Interview"
  )}

</button>
          </form>

        </div>



        {/* INTERVIEW HISTORY */}

        <div className="space-y-6">

          <h2 className="text-2xl font-black flex items-center">

            <span className="w-10 h-10 bg-[#111] border border-gray-700 rounded-xl flex items-center justify-center mr-3">
              📊
            </span>

            Interview History

          </h2>

          {isLoading && sessions.length === 0 ? (

            <div className="flex justify-center py-20">
              <div className="animate-spin h-12 w-12 border-t-2 border-b-2 border-blue-500 rounded-full"></div>
            </div>

          ) : sessions.length === 0 ? (

            <div className="bg-[#111] border border-gray-800 rounded-3xl py-20 text-center">
              <p className="text-gray-400 font-bold text-lg">
                No sessions yet.
              </p>
            </div>

          ) : (

            <div className="space-y-4">
              {sessions.map((session) => (
                <SessionCard
                  key={session._id}
                  session={session}
                  onClick={viewSession}
                  onDelete={handleDelete}
                />
              ))}
            </div>

          )}

        </div>

      </div>

    </div>

  )
}

export default Dashboard