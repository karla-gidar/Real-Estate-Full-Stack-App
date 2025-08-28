import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import './App.css';

function ManageAnnouncements() {
  const [propertyId, setPropertyId] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [announcementId, setAnnouncementId] = useState(""); 
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState([]); 
  const [users, setUsers] = useState([]);  
  const [usersWithAnnouncements, setUsersWithAnnouncements] = useState([]); 
  const [usersWithLargeProperties, setUsersWithLargeProperties] = useState([]);  
  const [messages, setMessages] = useState([]);  
  const [userNameToDelete, setUserNameToDelete] = useState("");  
  const [userNameToUpdate, setUserNameToUpdate] = useState("");  
  const [newUserName, setNewUserName] = useState("");  
  const [emailToDeleteMessage, setEmailToDeleteMessage] = useState(""); 
  const [announcementsWithTwoRooms, setAnnouncementsWithTwoRooms] = useState([]);
  const [usersWithMoreThan3Rooms, setUsersWithMoreThan3Rooms] = useState([]);
  const [announcementsFromAgenciesWithLargeProperties, setAnnouncementsFromAgenciesWithLargeProperties] = useState([]);
  const [usersWithExpensiveAnnouncements, setUsersWithExpensiveAnnouncements] = useState([]);
  const [usersAndProperties, setUsersAndProperties] = useState([]);






  const handlePropertyIdChange = (e) => {
    setPropertyId(e.target.value);
  };

  const handlePriceChange = (e) => {
    setNewPrice(e.target.value);
  };

  const handleAnnouncementIdChange = (e) => {
    setAnnouncementId(e.target.value);
  };

  const handleUserNameToDeleteChange = (e) => {
    setUserNameToDelete(e.target.value);
  };

  const handleUserNameToUpdateChange = (e) => {
    setUserNameToUpdate(e.target.value);
  };

  const handleNewUserNameChange = (e) => {
    setNewUserName(e.target.value);
  };

  const handleEmailToDeleteMessageChange = (e) => {
    setEmailToDeleteMessage(e.target.value);
  };


  const fetchUsersAndProperties = () => {
    axios
      .get("http://localhost:8081/get-users-and-properties")  
      .then((response) => {
        console.log("Fetched users and properties:", response.data);  
        setUsersAndProperties(response.data);  
        setMessage("");  
      })
      .catch((error) => {
        console.error("Error fetching users and properties:", error); 
        setMessage("Error fetching users and properties: " + error.message);
      });
  };

  useEffect(() => {
    fetchUsersAndProperties();  
  }, []);

  const fetchUsersWithExpensiveAnnouncements = () => {
    axios
      .get("http://localhost:8081/get-users-with-expensive-announcements")
      .then((response) => {
        console.log("Fetched users:", response.data);  
        setUsersWithExpensiveAnnouncements(response.data);
        setMessage("");  
      })
      .catch((error) => {
        setMessage("Error fetching users: " + error.message); 
      });
  };
  

  const fetchAnnouncementsFromAgenciesWithLargeProperties = () => {
    axios
      .get("http://localhost:8081/get-announcements-from-agencies-with-large-properties")
      .then((response) => {
        setAnnouncementsFromAgenciesWithLargeProperties(response.data);
      })
      .catch((error) => {
        setMessage("Error fetching announcements: " + error.message);
      });
  };

  const fetchUsersWithMoreThan3Rooms = () => {
    axios
      .get("http://localhost:8081/get-users-with-announcements-with-more-than-3-rooms")
      .then((response) => {
        setUsersWithMoreThan3Rooms(response.data);
      })
      .catch((error) => {
        setMessage("Error fetching users: " + error.message);
      });
  };

  const fetchAnnouncementsWithTwoRooms = () => {
    axios
      .get("http://localhost:8081/get-announcements-with-2-rooms-from-agency")
      .then((response) => {
        setAnnouncementsWithTwoRooms(response.data); 
      })
      .catch((error) => {
        setMessage("Error fetching announcements: " + error.message);
      });
  };


  const handleUpdatePrice = () => {
    if (!propertyId || !newPrice) {
      setMessage("Please provide both property ID and new price.");
      return;
    }

    axios
      .put("http://localhost:8081/update-price", { propertyId, newPrice })
      .then((response) => {
        setMessage("Price updated successfully!");
      })
      .catch((error) => {
        setMessage("Error updating price: " + error.message);
      });
  };


  const handleDeleteUser = () => {
    if (!userNameToDelete) {
      setMessage("Please provide a user name to delete.");
      return;
    }

    axios
      .delete("http://localhost:8081/delete-user", { data: { userId: userNameToDelete } })
      .then((response) => {
        setMessage("User deleted successfully!");
        fetchUsers();  
      })
      .catch((error) => {
        setMessage("Error deleting user: " + error.message);
      });
  };

  const handleUpdateUserName = () => {
    if (!userNameToUpdate || !newUserName) {
      setMessage("Please provide a user name and a new name.");
      return;
    }

    axios
      .put("http://localhost:8081/update-user-name", { userId: userNameToUpdate, newName: newUserName })
      .then((response) => {
        setMessage("User name updated successfully!");
        fetchUsers();  
      })
      .catch((error) => {
        setMessage("Error updating user name: " + error.message);
      });
  };

  // Fetch agency announcements on component mount
  useEffect(() => {
    axios
      .post("http://localhost:8081/get-agency-announcements", {})
      .then((response) => {
        setAnnouncements(response.data);  
      })
      .catch((error) => {
        setMessage("Error fetching agency announcements: " + error.message);
      });

    fetchUsers();  
    fetchUsersWithAnnouncements();  
    fetchUsersWithLargeProperties();  
    fetchMessagesFromUsersWithAnnouncements();  
  }, []);  

  // Fetch all users
  const fetchUsers = () => {
    axios
      .get("http://localhost:8081/get-all-users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        setMessage("Error fetching users: " + error.message);
      });
  };

  // Fetch users with at least one announcement
  const fetchUsersWithAnnouncements = () => {
    axios
      .get("http://localhost:8081/get-users-with-announcements")
      .then((response) => {
        setUsersWithAnnouncements(response.data);
      })
      .catch((error) => {
        setMessage("Error fetching users with announcements: " + error.message);
      });
  };

  // Fetch users with properties larger than 35 sqm
  const fetchUsersWithLargeProperties = () => {
    axios
      .get("http://localhost:8081/get-users-with-large-properties")
      .then((response) => {
        setUsersWithLargeProperties(response.data);
      })
      .catch((error) => {
        setMessage("Error fetching users with large properties: " + error.message);
      });
  };

  // Fetch messages from users with announcements
  const fetchMessagesFromUsersWithAnnouncements = () => {
    axios
      .get("http://localhost:8081/get-messages-from-users-with-announcements")
      .then((response) => {
        setMessages(response.data);
      })
      .catch((error) => {
        setMessage("Error fetching messages: " + error.message);
      });
  };

  // Delete message by email
  const handleDeleteMessage = () => {
    if (!emailToDeleteMessage) {
      setMessage("Please provide an email to delete the message.");
      return;
    }

    axios
      .delete("http://localhost:8081/delete-message", { data: { email: emailToDeleteMessage } })
      .then((response) => {
        setMessage("Message deleted successfully!");
      })
      .catch((error) => {
        setMessage("Error deleting message: " + error.message);
      });
  };

  return (
    <div>
      <nav className="navbar">
        <div className="container">
          <div className="logo-container">
            <img src="/log.png" alt="Elite Residences Logo" className="logo-img" />
            <h1 className="logo">Elite Residences</h1>
          </div>
          <ul className="nav-links">
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/">Logout</Link></li>
          </ul>
        </div>
      </nav>

      <h1>Manage Your Announcements</h1>
      <div>
        <h3>Update Price</h3>
        <label>
          Property ID:
          <input
            type="text"
            value={propertyId}
            onChange={handlePropertyIdChange}
            placeholder="Enter Property ID"
          />
        </label>
        <br />
        <label>
          New Price:
          <input
            type="number"
            value={newPrice}
            onChange={handlePriceChange}
            placeholder="Enter New Price"
          />
        </label>
        <br />
        <button onClick={handleUpdatePrice}>Update Price</button>
      </div>

      {/* New Functionalities for User Management */}
      <div>
        <h3>Delete User</h3>
        <label>
          User Name:
          <input
            type="text"
            value={userNameToDelete}
            onChange={handleUserNameToDeleteChange}
            placeholder="Enter User Name"
          />
        </label>
        <br />
        <button onClick={handleDeleteUser}>Delete User</button>
      </div>

      <div>
        <h3>Update User Name</h3>
        <label>
          User Name:
          <input
            type="text"
            value={userNameToUpdate}
            onChange={handleUserNameToUpdateChange}
            placeholder="Enter User Name"
          />
        </label>
        <br />
        <label>
          New Name:
          <input
            type="text"
            value={newUserName}
            onChange={handleNewUserNameChange}
            placeholder="Enter New Name"
          />
        </label>
        <br />
        <button onClick={handleUpdateUserName}>Update User Name</button>
      </div>

      {/* Delete Message Section */}
      <div>
        <h3>Delete Message by Email</h3>
        <label>
          Email:
          <input
            type="email"
            value={emailToDeleteMessage}
            onChange={handleEmailToDeleteMessageChange}
            placeholder="Enter Email"
          />
        </label>
        <br />
        <button onClick={handleDeleteMessage}>Delete Message</button>
      </div>

      {/* List of All Users */}
      <div>
        <h3>All Users</h3>
        {users.length > 0 ? (
          <ul>
            {users.map((user) => (
              <li key={user.UtilizatorID}>
                {user.Nume} - {user.Email}
              </li>
            ))}
          </ul>
        ) : (
          <p>No users available.</p>
        )}
      </div>

      {/* List of Users with at least one Announcement */}
      <div>
        <h3>Users with at least one Announcement</h3>
        {usersWithAnnouncements.length > 0 ? (
          <ul>
            {usersWithAnnouncements.map((user) => (
              <li key={user.UtilizatorID}>
                {user.Nume} - {user.Email}
              </li>
            ))}
          </ul>
        ) : (
          <p>No users with announcements available.</p>
        )}
      </div>

      <div>
      <h3>Users with Announcements with More Than 3 Rooms</h3>
      <button onClick={fetchUsersWithMoreThan3Rooms}>Get Users</button>

      {/* Show error message if any */}
      {message && <p>{message}</p>}

      {/* List of users with more than 3 rooms */}
      <div>
        {usersWithMoreThan3Rooms.length > 0 ? (
          <ul>
            {usersWithMoreThan3Rooms.map((user, index) => (
              <li key={index}>{user.nume}</li>
            ))}
          </ul>
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>

      <div>
        <h3>Announcements from Agencies with 2 Rooms</h3>
        <button onClick={fetchAnnouncementsWithTwoRooms}>Get Announcements</button>
        {announcementsWithTwoRooms.length > 0 ? (
        <ul>
        {announcementsWithTwoRooms.map((announcement, index) => (
        <li key={index}>{announcement.titlu}</li>
        ))}
        </ul>
        ) : (
        <p>No announcements found.</p>
        )}
      </div>

      {/* List of Users with properties larger than 35 sqm */}
      <div>
        <h3>Users with Properties Larger Than 35 sqm</h3>
        {usersWithLargeProperties.length > 0 ? (
          <ul>
            {usersWithLargeProperties.map((user) => (
              <li key={user.UtilizatorID}>
                {user.Nume} - {user.Email}
              </li>
            ))}
          </ul>
        ) : (
          <p>No users with large properties available.</p>
        )}
      </div>

      {/* List of Messages from Users with Announcements */}
      <div>
        <h3>Messages from Users with Announcements</h3>
        {messages.length > 0 ? (
          <ul>
            {messages.map((message, index) => (
              <li key={index}>
                <strong>{message.name}</strong> ({message.email}): {message.message} - {message.date}
              </li>
            ))}
          </ul>
        ) : (
          <p>No messages available.</p>
        )}
      </div>

      <div>
      <h3>Users with Expensive Announcements</h3>
      <button onClick={fetchUsersWithExpensiveAnnouncements}>Get Users</button>

      {/* Show message if there's an error */}
      {message && <p>{message}</p>}

      {/* List the users */}
      <div>
        {usersWithExpensiveAnnouncements.length > 0 ? (
          <ul>
            {usersWithExpensiveAnnouncements.map((user, index) => (
              <li key={index}>
                {user.nume} - {user.email}
              </li>
            ))}
          </ul>
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>

<div>
  <h3>Announcements from Agencies with Properties Larger Than 50 sqm</h3>
  <button onClick={fetchAnnouncementsFromAgenciesWithLargeProperties}>Get Announcements</button>
  {announcementsFromAgenciesWithLargeProperties.length > 0 ? (
    <ul>
      {announcementsFromAgenciesWithLargeProperties.map((announcement, index) => (
        <li key={index}>{announcement.titlu} - {announcement.suprafata} sqm</li>
      ))}
    </ul>
  ) : (
    <p>No announcements found.</p>
  )}
</div>



<div>
      <h3>Users and Their Properties</h3>
      {/* Show message if there's an error */}
      {message && <p>{message}</p>}

      {/* List the users and properties */}
      <div>
        {usersAndProperties.length > 0 ? (
          <ul>
            {usersAndProperties.map((item, index) => (
              <li key={index}>
                <strong>{item.nume}</strong> - {item.adresa} | Price: {item.pret} $
              </li>
            ))}
          </ul>
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>


      {/* Announcements List */}
      <div>
        <h3>Announcements List</h3>
        {announcements.length > 0 ? (
          <ul>
            {announcements.map((announcement) => (
              <li key={announcement.id_anunt}>
                <strong>{announcement.titlu}</strong> - {announcement.descriere}
                <br />
                <em>Location: {announcement.locatie}</em> | Price: {announcement.pret}
                <br />
                <span>Posted by: {announcement.utilizator}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No agency announcements available.</p>
        )}
      </div>

      {/* Message Section */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default ManageAnnouncements;
