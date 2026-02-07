import "./App.css"
import Hotels from "./components/Hotels";
import HotelByName from "./components/HotelByName";
import AddHotelForm from "./components/AddHotelForm";

export default function App(){
  return <main>

    <AddHotelForm/>

    <Hotels />

    <HotelByName name="New Hotel 1"/>

    

  </main>;
}