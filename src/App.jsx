import { Header } from "./Component/Header";
import { Section } from "./Component/Section";
import { flower_array } from "./Component/Data";
// import React from "react";
// import Searchbar from "./Component/Searchbar";
import { useState } from "react";
import Searchbar from "./Component/Searchbar";
import { Link } from "react-router";

function App() {
  const [searchText, setSearchText] = useState("");
  const [filterdata,setfilterdata]=useState(flower_array)


  
    const handelInputChange=(text) => {
    setSearchText(text);
    if(text.trim()===""){
      setfilterdata(flower_array);
    }

  }

  const searchData= () => {
   const  filterflower=flower_array.filter((res)=>
     res.flower_name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
  
  );
  setfilterdata(filterflower);
};

  return (
    <>
   
     

        <h2 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-pink-400 via-red-400 to-yellow-400 text-transparent bg-clip-text" >Flower List</h2>
        <Searchbar searchText={searchText}
        onInputchange={handelInputChange}
        searchData={searchData}/>
      
      <div className="flowers flowers grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
          {filterdata.map((obj,i) => {
            return <Link  key={obj.id} to={`/products/${obj.id}/${obj.title.split(" ").join("-")}`}> <Section data={obj} /> </Link>
         
})}

      </div>
     
      
    
    </>
  );
}


export default App;
