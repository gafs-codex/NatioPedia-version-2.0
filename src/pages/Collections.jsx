import { useState, useEffect } from "react";

function Collections() {
    const [countries, setCountries] = useState([])

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,flags,region,subregion,population,capital,cca3,currencies,timezones,latlng")
            .then(response => response.json())
            .then(data => setCountries(data))
    }, [])


    return (
        <div className="center">
            <h1>Browse the archive</h1>
            
            <div>
            
            </div>
        </div>
    )
}
export default Collections;