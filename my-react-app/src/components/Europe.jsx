import { useEffect, useState } from "react"
import CountryShow from "./Country";
import '../App.css'

export default function EuCountries(){

    const [europe, setEurope] = useState([]);

    useEffect(()=>{
        fetch("https://restcountries.com/v3.1/region/europe")
        .then(res => res.json())
        .then(data => setEurope(data))
    },[])

    const [data, setData]=useState([])

    function visitedCountries(e){
        // alert("1")
        console.log(e.name.common)
        const countries = [...data, e]
        setData(countries)
    }
      
    return(<>
    <div>
        
            {data.length}
        
    </div>
      <div>{europe.length}</div>
        <div className="grid">
            {
        europe.map(country => <CountryShow key={country.ccn3} europ={country} visitedCountries={visitedCountries}></CountryShow>)
        }
        </div>
        
    </>)
}