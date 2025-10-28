import { useEffect, useState } from 'react'
import { NavLink } from "react-router";

import { IconChevronRight } from '@tabler/icons-react'
import Loader from './assets/loading.svg'

import './App.scss'
import Page from './components/Page/Page.jsx';
import Search from './components/Search/Search.jsx';

function App() {
  const [countries, setCountries] = useState([]);
  const [countryFlags, setCountryFlags] = useState([]);
  const [search, setSearch] = useState(``);

  const getCountries = async () => {
    const response = await fetch(`https://countriesnow.space/api/v0.1/countries`);
    const { data } = await response.json();
    return data;
  };

  const getCountryFlags = async () => {
    const res = await fetch(`https://countriesnow.space/api/v0.1/countries/flag/unicode`);
    const { data } = await res.json();
    return data;
  };

  const countryList = countries.filter(country => country.country
    .toLowerCase()
    .includes(search.toLowerCase()));

  const isLoading = countryList.length === 0;

  // todo tests
  // todo global state management - add flags to global store for reference

  useEffect(() => {
    getCountries().then(data => {
      setCountries(data.sort((a, b) => a.country.localeCompare(b.country)));
      getCountryFlags().then(flagData => {
        setCountryFlags(flagData);
      });
  });
  }, []);

  return (
    <Page>
      <div className="App">
        <div className="card">
          <div className="card__header">
            <h2 className="mt-0 mb-1">Countries</h2>
            <Search
              search={search}
              onSearch={setSearch}
            />
          </div>
          <div
            className={`card__body ${isLoading ? 'card__body--loading' : ''}`}
          >
            {!isLoading ? (
              <div className="countries">
                {countryList.map(country => (
                  <NavLink
                    key={country.country}
                    to={`/country/${country.country.toLowerCase().replace(/ /g, `-`)}`}
                    className="country"
                  >
                    <div className="country__details">
                      <span className="country__flag">
                        { countryFlags.find(flag => flag.iso3 === country.iso3)?.unicodeFlag }
                      </span>
                      <span className="country__name">
                        {country.country}
                      </span>
                    </div>
                    <IconChevronRight size={20} />
                  </NavLink>
                ))}
              </div>
            ) : (
              <img src={Loader} alt="Loading..." className="loader" />
            )}
          </div>
        </div>
      </div>
    </Page>
  )
}

export default App
