import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import EmployeeCard from "../components/EmployeeCard";
import FilterDropdown from "../components/FilterDropdown";
import "../styles/Home.css";

function Home() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      });
  }, []);

  const cities = [
    ...new Set(
      employees.map((employee) => employee.address.city)
    ),
  ];

  const filteredEmployees = employees.filter((employee) => {
    const matchName = employee.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCity =
      city === "" ||
      employee.address.city === city;

    return matchName && matchCity;
  });

  return (
    <div className="container">
      <h1>Employee Directory</h1>

      <div className="controls">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterDropdown
          cities={cities}
          city={city}
          setCity={setCity}
        />
      </div>

      {loading ? (
        <h2>Loading...</h2>
      ) : filteredEmployees.length === 0 ? (
        <h2>No Results Found</h2>
      ) : (
        <div className="grid">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
            />
          ))}
        </div>
      )}
    </div>
  );
}


export default Home;