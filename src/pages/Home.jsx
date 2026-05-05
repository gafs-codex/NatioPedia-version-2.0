import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import FeaturedCountries from "../components/FeaturedCountries";
import Afghanistan from '../assets/afghanistan.png'
function Home() {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");
    const [filtered, setFiltered] = useState([]);

    useEffect(() => {
        const url = `https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,cca3`;
        fetch(url)
            .then(response => response.json())
            .then(data => setCountries(data))
    }, [])


    useEffect(() => {
        if (search === "") {
            setFiltered([])
        }
        else {
            const results = countries.filter((country) => {
                return country.name.common.toLowerCase().includes(search.toLowerCase())
            })
            setFiltered(results)
        }
    }, [search, countries])

    const countryData = filtered.map((country) => {
        return <div key={country.cca3} className="country-card">
            <img src={country.name.common === "Afghanistan" ? Afghanistan : country.flags.png} alt={country.name.common} />
            <span>{country.region}</span>
            <h2>{country.name.common}</h2>
            <p>Captial of {country.capital?.[0] || "N/A"}, with population of {country.population.toLocaleString()}</p>
            <Link className="read-link" to={`/country/${country.name.common}`} >READ FULL ENTRY</Link>
        </div>
    })
    return (
        <div className="main">
            <h1>The Grand  <br /><span className="semi-head"><i>Archive of Nations</i></span></h1>
            <p className="p-center">Every nation has a story worth telling. Explore the history, culture and people of countries around the world.</p>
            <div className="input-container">
                <input
                    type="text"
                    placeholder="Search your country"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>


            <div className="country-box">
                {search && <div className="country-container">{countryData}</div>}
                {!search && <FeaturedCountries key={countries.map(country => country.cca3)} />}
            </div>
        </div>
    )
}
export default Home;

// https://restcountries.com/v3.1