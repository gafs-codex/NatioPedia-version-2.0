import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Afghanistan from '../assets/afghanistan.png'
function FeaturedCountries() {
    const [countries, setCountries] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const url = `https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,cca3`;
        fetch(url)
            .then(response => response.json())
            .then(data => {
                const sorted = data.sort((a, b) => {
                    return a.name.common.localeCompare(b.name.common)
                }).slice(0, 60)
                console.log(data)
                setCountries(sorted)
                setLoading(false)
            })
            .catch(error => {
                setError("Failed to load countries")
                setLoading(false)
            })
    }, [])
    if (loading) {
        return <p>Loading countries</p>
    }
    if (error) {
        return <p>{error}</p>
    }

    const countryData = countries.map((country) => {
        return <div key={country.cca3} className="country-card">
            <img src={country.name.common === "Afghanistan" ? Afghanistan : country.flags.png} alt={country.name.common} />
            <span>{country.region}</span>
            <h2>{country.name.common}</h2>
            <p>Captial of {country.capital?.[0] || "N/A"}, with population of {country.population.toLocaleString()}</p>
            <Link className="read-link" >READ FULL ENTRY</Link>
        </div>
    })

    return (
        <div className="country-container">
            {countryData}
        </div>
    )


}
export default FeaturedCountries;