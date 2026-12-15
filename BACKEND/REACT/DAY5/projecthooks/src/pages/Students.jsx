import { useNavigate } from 'react-router-dom'

const Students = () => {

  const navigate = useNavigate()

  return (
    <>
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">

        <div className="bg-white p-10 rounded-2xl shadow-xl w-96 text-center">

          <h1 className="text-4xl font-bold text-blue-600 mb-4">
            Students Details
          </h1>

          <p className="text-gray-500 text-lg mb-8">
            Welcome to the Students page
          </p>

          <div className="bg-blue-50 p-5 rounded-xl mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Student Portal
            </h2>
            <p className="text-gray-600 mt-2">
              View and manage student information.
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition duration-300 hover:scale-105"
          >
            ← Go Back
          </button>

        </div>
      </div>
    </>
  )
}

export default Students
