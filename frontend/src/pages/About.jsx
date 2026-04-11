import React from "react";
import robot from "../assets/robot.webp";

const About = () => {
return ( <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-black text-white py-10">


  <div className="max-w-6xl mx-auto px-6 space-y-12">

    {/* HEADER */}
    <div className="flex flex-col md:flex-row items-center gap-8 border-b border-gray-800 pb-8">

      <img
        src={robot}
        alt="AI Robot"
        className="w-40 h-40 object-contain"
      />

      <div>
        <h1 className="text-4xl font-black tracking-tight">
          About <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">AI Interviewer</span>
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Your personal AI-powered interview preparation assistant
        </p>
      </div>

    </div>

    {/* INTRO */}
    <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-xl">
      <p className="text-gray-300 leading-relaxed text-lg">
        AI Interviewer is an intelligent platform designed to simulate real-world interview experiences.
        It helps students and job seekers practice technical and HR interviews in a realistic environment,
        improving confidence, communication, and problem-solving skills.

        <br /><br />

        The system not only asks questions but also evaluates your answers in real-time, providing
        detailed feedback on technical knowledge, communication clarity, and confidence level.
      </p>
    </div>

    {/* FEATURES */}
    <div className="bg-[#111] border border-gray-800 rounded-3xl shadow-xl overflow-hidden">

      <div className="bg-gradient-to-r from-sky-500 to-blue-700 px-8 py-5">
        <h2 className="text-lg font-bold"> Features</h2>
      </div>

      <div className="p-8 grid md:grid-cols-2 gap-6 text-gray-300">

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
          AI-generated interview questions
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
          Real-time interview simulation
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
          Instant feedback & performance tracking
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
           Personalized interview experience
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
           Question-wise detailed feedback
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
           Evaluation of communication & confidence
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
           Performance analytics across sessions
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
          Continuous improvement suggestions
        </div>

        <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-700">
           Option to choose Oral-only or Oral + Coding interviews
        </div>

      </div>

    </div>

    {/* HOW IT WORKS */}
    <div className="bg-[#111] border border-gray-800 rounded-3xl shadow-xl overflow-hidden">

      <div className="bg-gradient-to-r from-sky-500 to-blue-700 px-8 py-5">
        <h2 className="text-lg font-bold"> How It Works</h2>
      </div>

      <div className="p-8 space-y-4 text-gray-300">

        <p>1. Select your role, difficulty level, and interview type (Oral or Coding Mix)</p>
        <p>2. Start a real-time AI-driven interview session</p>
        <p>3. Answer questions via text or voice</p>
        <p>4. Receive instant feedback for each response</p>
        <p>5. Analyze your performance and improve over time</p>

      </div>

    </div>

    {/* WHY USE */}
    <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-xl">

      <h2 className="text-xl font-bold mb-4">Why Use AI Interviewer?</h2>

      <p className="text-gray-300 leading-relaxed">
        Practicing interviews in a realistic environment is the key to success. 
        AI Interviewer provides a safe space to make mistakes, learn, and improve.

        <br /><br />

        Unlike traditional platforms, this system gives:
        <br />• Feedback for each question
        <br />• Analysis of technical correctness
        <br />• Evaluation of confidence and communication
        <br />• Personalized improvement suggestions

        <br /><br />

        This helps users not only prepare answers but also develop the confidence 
        needed to succeed in real interviews.
      </p>

    </div>

    {/* FEEDBACK SYSTEM */}
    <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-xl">

      <h2 className="text-xl font-bold mb-4">Smart Feedback System</h2>

      <p className="text-gray-300 leading-relaxed">
        Our AI evaluates every response and provides detailed feedback including:
        <br /><br />
        • Technical accuracy of your answer  
        <br />• Clarity and structure of explanation  
        <br />• Confidence level during answering  
        <br />• Suggestions to improve your response  
        <br /><br />
        This ensures that users continuously improve with every session they take.
      </p>

    </div>

  </div>

</div>


);
};

export default About;
