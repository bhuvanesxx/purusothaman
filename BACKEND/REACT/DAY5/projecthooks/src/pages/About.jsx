import { useNavigate } from 'react-router-dom'
const About = () => {

 const navigate = useNavigate();
 const navigateup = useNavigate();

    const handlechange = () => {
        navigateup('/Students')
    }

 

  return (
   <>
   
 <div className="flex flex-col justify-center items-center h-screen gap-6">

  <h1 className="text-4xl font-bold text-blue-600">
    About Us
  </h1>

  <p className="text-gray-600 text-lg">
    This is the About page
  </p>

  <div className="flex gap-4">

    <button
      onClick={() => navigate(-1)}
      className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300 hover:scale-105"
    >
      ← Go Back
    </button>

    <button
      onClick={handlechange}
      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300 hover:scale-105"
    >
      Next Page Move →
    </button>

  </div>
</div>
</>

  )
}

export default About
