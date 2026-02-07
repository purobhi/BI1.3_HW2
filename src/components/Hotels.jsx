
import useFetch from "../useFetch"
import { useState } from "react";
const Hotels = () => {
  const [successMessage,setSuccessMessage] = useState("")
const { data, loading, error } = useFetch("https://be-4-4-hw-2-q8ek.vercel.app/hotels",);

//console.log(data);

const handleDelete = async (hotelId) => {

  try{

    const response = await fetch(`https://be-4-4-hw-2-q8ek.vercel.app/hotels/${hotelId}` , 
      {method: "DELETE"},
    );

    if(!response.ok){
      throw "Failed to delete hotel."
    }

    const data = await response.json()
    if(data){

      setSuccessMessage("Hotel deleted successfully.")
      window.location.reload()

    }

  } catch(error){

    console.log(error)

  }

}

return(
    <div>
      <h2>All Hotels</h2>
       <ul>
  {data?.map((hotel) => (
    <li key={hotel._id}>{hotel.name}{" "}<button onClick={()=>handleDelete(hotel._id)}>Delete</button></li>
  ))}
</ul>

<p>{successMessage}</p>

    </div>
);
};

export default Hotels