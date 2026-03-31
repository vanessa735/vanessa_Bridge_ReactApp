import { FaUser, FaCalendarAlt, FaTag } from "react-icons/fa";

function Card() {
  return (
    <div className="max-w-sm bg-white rounded-2xl shadow-xl p-6 
                    hover:shadow-2xl hover:-translate-y-2 
                    transition duration-300 group">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-gradient-to-r from-blue-400 to-purple-500 
                        p-3 rounded-full text-white 
                        group-hover:scale-110 transition">
          <FaUser />
        </div>
        <h2 className="text-xl font-bold text-gray-800 
                       group-hover:text-blue-600 transition">
          Vanessa Iradukunda
        </h2>
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-5 leading-relaxed 
                    group-hover:text-gray-700 transition">
        I found this exercise exciting because it helped me understand how to 
        build reusable React components and style them beautifully using Tailwind CSS.
      </p>

      {/* Tag */}
      <div className="flex items-center gap-2 mb-4">
        <FaTag className="text-blue-500 group-hover:text-purple-500 transition" />
        <span className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full 
                         group-hover:bg-purple-100 group-hover:text-purple-700 transition">
          Tailwind Setup
        </span>
      </div>

      {/* Date */}
      <div className="flex items-center gap-2 text-gray-400 text-sm mb-5">
        <FaCalendarAlt className="group-hover:text-blue-500 transition" />
        <span>March 31, 2026</span>
      </div>

      {/* Button */}
      <button className="w-full py-2 rounded-xl 
                         bg-gradient-to-r from-blue-500 to-purple-500 
                         text-white font-semibold 
                         hover:from-purple-500 hover:to-blue-500 
                         transition duration-300">
        View More
      </button>

    </div>
  );
}

export default Card;