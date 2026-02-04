import React from 'react'

const Searchbar = ({searchText,onInputchange, searchData}) => {
  const getvalue = (e) => {
    const text = e.target.value;
    onInputchange(text);
  };
  return (
   <>
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 my-6">
      <input type="text" onChange={getvalue} value={searchText}className="w-[400px] px-4 py-2 ... w-72 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
/>
      <button onClick={searchData} className="bg-blue-500 text-white px-6 py-2 rounded-md shadow-md hover:bg-blue-600 hover:shadow-lg transition duration-200 ease-in-out">search</button>
      </div>
   </>
  )
}

export default Searchbar
