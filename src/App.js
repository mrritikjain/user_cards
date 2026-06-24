import "./styles.css";
import { useState, useEffect } from "react";
export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState();
  const [genderFilter, setGenderFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 6;
  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();
      setUsers(data.users);
      console.log(data.users);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  // Filter Users
  let filteredUsers =
    genderFilter === "all"
      ? users
      : users.filter((user) => user.gender === genderFilter);

  let sortedUsers = [...filteredUsers];

  if (sort === "asc") {
    sortedUsers.sort((a, b) => a.firstName.localeCompare(b.firstName));
  }

  if (sort === "desc") {
    sortedUsers.sort((a, b) => b.firstName.localeCompare(a.firstName));
  }
  let lastUserindex = currentPage * userPerPage;
  let firstUserindex = lastUserindex - userPerPage;
  const currentUsers = sortedUsers.slice(firstUserindex, lastUserindex);
  const totalPages = Math.ceil(sortedUsers.length / userPerPage);
  return (
    <>
      {loading ? (
        <h2>Your data is loading...</h2>
      ) : (
        <div className="users">
          <h2 className="heading">User List</h2>
          <div className="topbar">
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">Sort</option>
              <option value="asc">A to Z</option>
              <option value="desc">Z to A</option>
            </select>
            <select
              value={genderFilter}
              onChange={(e) => {
                setGenderFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="users-container">
            {currentUsers.map((user) => (
              <div key={user.id} className="user">
                <img src={user.image} alt={user.firstName} />

                <h2>
                  {user.firstName} {user.lastName}
                </h2>

                <p>Email: {user.email}</p>

                <div>
                  <h2>Age: {user.age}</h2>
                  <h2>{user.gender}</h2>
                </div>
              </div>
            ))}
          </div>
          {/* Pagination */}
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={currentPage === index + 1 ? "active" : ""}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
