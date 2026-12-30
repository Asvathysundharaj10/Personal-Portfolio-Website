
import { useEffect, useState } from "react";

function AdminDashboard() {

  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <h2>Total Messages: {contacts.length}</h2>

      {contacts.map((item) => (
        <div key={item._id}>
          <h3>Name: {item.name}</h3>
          <p>Email: {item.email}</p>
          <p>Subject: {item.subject}</p>
          <p>Message: {item.message}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
