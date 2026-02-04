export const Section=(props)=>{
   
   
     return(
        <>
        <div>
            
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden p-4 max-w-sm mx-auto transition transform hover:-translate-y-1 hover:shadow-lg">
            <img className="w-full h-64 object-cover rounded-md" src={props.data.image} alt="rose"/> 
            <p className="text-lg font-semibold mt-2">{ props.data.flower_name}</p>
            <p className="text-green-600 font-bold">{props.data.price}</p>
            <p className="text-red-600 font-bold">{props.data.description}</p>
          
        </div>
        
        </>

    )
}