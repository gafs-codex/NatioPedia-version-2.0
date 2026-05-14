import { data, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function Regions() {
    const { regionName } = useParams();
    const [countries, setCountries] = useState([])
    useEffect(() => {
        const url = `https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,cca3`;
        fetch(url)
            .then(response => response.json())
            .then(data => {
                const mostPopulated = data.filter((country) => {
                    return country.region === regionName
                }).sort((a, b) => {
                    return b.population - a.population
                }).slice(0, 5)
                setCountries(mostPopulated)
            })

    }, [regionName])

    const populatedData = countries.map((country, index) => {
        return <div key={country.cca3} className="populated-card">
            <div className="populated-detail">

                <div style={{ marginBottom: "35px" }}>
                    <h3><span className="index">{index + 1}.</span>{country.name.common}</h3>
                    <p>Capital: {country.capital?.[0] || "NA"}</p>
                    <p>Population: {country.population.toLocaleString()}</p>
                </div>
                <Link to={`/country/${country.name.common}`} className="read-link">
                    READ FULL ENTRY
                </Link>
            </div>
            <div className="populated-image">
                <img src={country.flags.png} alt={country.name.common} />
            </div>
        </div>
    })

    return (
        <div className="region-detail">
            <h1 className="reg-head">{regionName}</h1>
            <p className="reg-par">Top 5 most populated nations</p>

            <div className="collection-grid">
                {populatedData}
            </div>
        </div>
    )
}
export default Regions;