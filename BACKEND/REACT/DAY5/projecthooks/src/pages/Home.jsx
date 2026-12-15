import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigateMove = useNavigate()

  const handleclick = () => {
    navigateMove('/about')
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex justify-center items-center p-6">

        <div className="max-w-3xl text-center">

          <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
            Welcome to <span className="text-blue-600">Student Portal</span>
          </h1>

          <p className="text-lg text-gray-600 leading-8 mb-8">
            Your journey to knowledge and success starts here.
            Explore our student community, discover new opportunities
            and make your learning experience better.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-xl font-bold text-blue-600 mb-2">
                📚 Learning
              </h2>
              <p className="text-gray-500">
                Improve your knowledge and skills.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-xl font-bold text-purple-600 mb-2">
                🎓 Students
              </h2>
              <p className="text-gray-500">
                Connect with student communities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-xl font-bold text-green-600 mb-2">
                🚀 Success
              </h2>
              <p className="text-gray-500">
                Build your future with confidence.
              </p>
            </div>

          </div>

          <button
            onClick={handleclick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition duration-300 hover:scale-105 active:scale-95"
          >
            Explore More →
          </button>

        </div>
      </div>
    </>
  )
}

export default Home