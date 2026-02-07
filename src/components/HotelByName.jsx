
import useFetch from "../useFetch"
const HotelByName = ({name}) => {
const { data, loading, error } = useFetch(`https://be-4-4-hw-2-q8ek.vercel.app/hotels/${name}`,);

console.log(data);

return data ? (<div>
    <h2>{data.name}</h2>
    <p><b>Location:</b> {data.location}</p>
    <p><b>Rating:</b> {data.rating}</p>
    <p><b>Price Range:</b> {data.priceRange}</p>
    

    </div>) : (loading && <p>Loading...</p>);
    
   

};

export default HotelByName