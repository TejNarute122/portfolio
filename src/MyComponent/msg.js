import React, { useEffect, useState } from "react";
import "./msg.css";

const Msg = () => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    fetch("http://localhost:5000/api/contacts")
      .then((res) => res.json())
      .then((data) => {
        setContacts(data);
        setFilteredContacts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching contacts:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this message?");
    if (!confirmDelete) return;

    fetch(`http://localhost:5000/api/contacts/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          const updated = contacts.filter((contact) => contact.id !== id);
          setContacts(updated);
          const filtered = updated.filter((contact) =>
            contact.name.toLowerCase().includes(searchTerm.toLowerCase())
          );
          setFilteredContacts(filtered);
        } else {
          alert("Failed to delete the message.");
        }
      })
      .catch((err) => {
        console.error("Error deleting message:", err);
        alert("Error deleting the message.");
      });
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    const filtered = contacts.filter((contact) =>
      contact.name.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredContacts(filtered);
    setCurrentPage(1); // Reset to first page on search
  };

  const totalPages = Math.ceil(filteredContacts.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredContacts.slice(indexOfFirstRecord, indexOfLastRecord);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <div className="msg-container">
      <h2>All Contact Messages</h2>
      <input
        type="text"
        placeholder="Search by name..."
        className="search-input"
        value={searchTerm}
        onChange={handleSearch}
      />

      {loading ? (
        <p className="loading-text">Loading...</p>
      ) : filteredContacts.length === 0 ? (
        <p className="loading-text">No messages found.</p>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="msg-table">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.map((contact, index) => (
                  <tr key={contact.id}>
                    <td>{(currentPage - 1) * recordsPerPage + index + 1}</td>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.message}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(contact.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination-controls">
            <button onClick={goToPreviousPage} disabled={currentPage === 1}>
              ⬅ Prev
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button onClick={goToNextPage} disabled={currentPage === totalPages}>
              Next ➡
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Msg;
