import "./styles.css";
import { useState, useEffect } from "react";
export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState();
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

  let lastUserindex = currentPage * userPerPage;
  let firstUserindex = lastUserindex - userPerPage;
  const currentUsers = users.slice(firstUserindex, lastUserindex);
  const totalPages = Math.ceil(users.length / userPerPage);
  return (
    <>
      {loading ? (
        <h2>Your data is loading...</h2>
      ) : (
        <div className="users">
          <div className="topbar">
            <select name="sort" id="sort">
              <option value="asc">Sort A to Z</option>
              <option value="Dsc">Sort Z to A</option>
            </select>
            <select name="filter" id="filter">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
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
