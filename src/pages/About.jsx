function About() {
    return (
        <div className="about">
            <header className="about-header">
                <span>About this archive</span>
                <h1>NatioPedia</h1>
                <p>A digital encyclopedia dedicated to documenting the geography, history and cultural heritage of every sovereign nation on earth.</p>
            </header>

            <section className="about-section">
                <div className="about-card">
                    <h2>The Project</h2>
                    <p>
                        NatioPedia was built as a personal project to explore the world's nations in one place.
                        From the landlocked nations of Central Asia to the island states of the Pacific,
                        every country has a story worth telling. This archive brings those stories together —
                        combining factual data with historical and cultural summaries to give each nation
                        the documentation it deserves.
                    </p>
                </div>

                <div className="about-card">
                    <h2>Data Sources</h2>
                    <p>
                        All country data including flags, population, capital cities, currencies,
                        languages, coordinates and timezones is sourced from the REST Countries API.
                        Historical and cultural summaries are pulled from the Wikipedia REST API,
                        providing detailed extracts on each nation's background and heritage.
                    </p>
                </div>

                <div className="about-card">
                    <h2>Built With</h2>
                    <ul>
                        <li>React — UI and component architecture</li>
                        <li>React Router — page navigation and dynamic routing</li>
                        <li>REST Countries API — country data and statistics</li>
                        <li>Wikipedia API — history and culture summaries</li>
                        <li>CSS — custom styling and responsive design</li>
                        <li>React Icons — iconography</li>
                    </ul>
                </div>

                <div className="about-card">
                    <h2>Features</h2>
                    <ul>
                        <li>Search any country in real time</li>
                        <li>View detailed country profiles including flag, capital, population, area, currency, language, coordinates and timezone</li>
                        <li>Read historical and cultural summaries for each country</li>
                        <li>Browse featured countries on the homepage</li>
                        <li>Fully responsive for mobile and tablet</li>
                    </ul>
                </div>
            </section>

            <section className="about-developer">
                <h2>Developer</h2>
                <p>
                    Built by <strong>Gafmuiz</strong>. This project was developed as part of a
                    personal portfolio to demonstrate skills in React, API integration,
                    dynamic routing and responsive design.
                </p>
                <a href="https://github.com/gafs-codex" target="_blank">View on GitHub</a>
            </section>
        </div>
    )
}

export default About;