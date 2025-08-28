const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); 

// Database connection configuration
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "aplicatie_anunturi_imobiliare",
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the MySQL database.");
});

// Login route
app.post("/login-submit-data", (req, res) => {
  const sql = "SELECT * FROM Utilizator WHERE Email = ? AND Parola = ?";

  db.query(sql, [req.body.email, req.body.password], (err, data) => {
    if (err) {
      return res.json("Error");
    }
    if (data.length > 0) {
      return res.json("Success");
    } else {
      return res.json("Fail");
    }
  });
});

// Signup route
app.post("/signup-submit-data", (req, res) => {
  const sql =
    "INSERT INTO Utilizator (Nume, Email, Parola) VALUES  ('" +
    req.body.name +
    "', '" +
    req.body.email +
    "', '" +
    req.body.password +
    "')";

  db.query(sql, (err, data) => {
    if (err) {
      console.error("Error executing query:", err);
      return res.status(500).json({ error: "Database query error" });
    }
    return res.status(200).json({ message: "User created successfully", data });
  });
});

// contact_us route
app.post("/contact-submit", (req, res) => {
  console.log("Received a request on /contact-submit");
  console.log("Request body:", req.body);

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    console.error("Missing required fields");
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql = "INSERT INTO contact_us (name, email, message, date) VALUES (?, ?, ?, NOW())";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("Database query error:", err.message);
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    console.log("Data inserted successfully:", result);
    return res.status(200).json({ message: "Message submitted successfully", data: result });
  });
});

app.post("/search-properties", (req, res) => {
  const filters = req.body;

  let sql = `
    SELECT anunturi.*, 
           proprietati.tip_proprietate, 
           proprietati.locatie, 
           proprietati.pret, 
           proprietati.etaj, 
           proprietati.nr_camere, 
           GROUP_CONCAT(photos.photo_url) AS photos
    FROM anunturi
    JOIN proprietati ON anunturi.id_proprietate = proprietati.id_proprietate
    LEFT JOIN announcement_photos AS photos ON anunturi.id_anunt = photos.id_anunt
    WHERE 1=1`;

  let params = [];

  if (filters.tip_proprietate) {
    sql += " AND proprietati.tip_proprietate = ?";
    params.push(filters.tip_proprietate);
  }

  if (filters.tip_anunt) {
    sql += " AND anunturi.tip_anunt = ?";
    params.push(filters.tip_anunt);
  }

  if (filters.locatie) {
    sql += " AND proprietati.locatie LIKE ?";
    params.push(`%${filters.locatie}%`);
  }

  if (filters.price) {
    sql += " AND proprietati.pret <= ?";
    params.push(filters.price);
  }

  if (filters.nr_camere) {
    sql += " AND proprietati.nr_camere = ?";
    params.push(filters.nr_camere);
  }

  sql += `
    AND (
      proprietati.pret > (
        SELECT AVG(p.pret) 
        FROM proprietati p 
        WHERE p.locatie = proprietati.locatie
        AND p.tip_proprietate = proprietati.tip_proprietate
      )
      OR (proprietati.tip_proprietate = 2 AND proprietati.pret <= (
        SELECT AVG(p.pret) 
        FROM proprietati p 
        WHERE p.locatie = proprietati.locatie
        AND p.tip_proprietate = 2
      ))
    )`;

  sql += " ORDER BY anunturi.data DESC LIMIT 5";

  // Execute the query with the filters applied
  db.query(sql, params, (err, result) => {
    if (err) {
      console.error("Error executing query:", err.message);
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    return res.status(200).json(result); 
  });
});


// Update price route
app.put("/update-price", (req, res) => {
  const { propertyId, newPrice } = req.body;

  const sql = "UPDATE proprietati SET pret = ? WHERE id_proprietate = ?";
  db.query(sql, [newPrice, propertyId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ message: "Price updated successfully" });
    } else {
      return res.status(400).json({ error: "Property not found or not authorized to update" });
    }
  });
});


// anunturi cu locatia craiova
app.post("/get-agency-announcements", (req, res) => {
  const sql = `
    SELECT 
      anunturi.id_anunt, 
      anunturi.titlu, 
      anunturi.descriere, 
      utilizator.nume AS utilizator, 
      proprietati.locatie, 
      proprietati.pret
    FROM 
      anunturi
    JOIN 
      utilizator ON anunturi.UtilizatorID = utilizator.UtilizatorID
    JOIN 
      proprietati ON anunturi.id_proprietate = proprietati.id_proprietate
    WHERE 
      proprietati.locatie = 'Craiova';  
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error executing query:", err.message);
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    return res.status(200).json(result);
  });
});


// Get all users
app.get("/get-all-users", (req, res) => {
  const sql = "SELECT * FROM utilizator";  

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    return res.status(200).json(result);  
  });
});

// Delete user by name
app.delete("/delete-user", (req, res) => {
  const { userId } = req.body;  

  if (!userId) {
    return res.status(400).json({ error: "User name is required." });
  }

  const sql = "DELETE FROM utilizator WHERE  nume = ?";  

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Error deleting user", details: err.message });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ message: "User deleted successfully" });
    } else {
      return res.status(404).json({ error: "User not found" });
    }
  });
});


// Update user name by name
app.put("/update-user-name", (req, res) => {
  const { userId, newName } = req.body;

  if (!userId || !newName) {
    return res.status(400).json({ error: "User name and new name are required." });
  }

  const sql = "UPDATE utilizator SET nume = ? WHERE nume = ?";  

  db.query(sql, [newName, userId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ message: "User name updated successfully" });
    } else {
      return res.status(404).json({ error: "User not found" });
    }
  });
});

// Delete message by email
app.delete("/delete-message", (req, res) => {
  const { email } = req.body;  

  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }

  const sql = "DELETE FROM contact_us WHERE email = ?";  

  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Error deleting message", details: err.message });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ message: "Message deleted successfully" });
    } else {
      return res.status(404).json({ error: "Message not found" });
    }
  });
});

// Get users with at least one announcement
app.get("/get-users-with-announcements", (req, res) => {
  const sql = `
    SELECT utilizator.UtilizatorID, utilizator.nume, utilizator.Email
    FROM utilizator
    WHERE EXISTS (
      SELECT 1
      FROM anunturi
      WHERE anunturi.UtilizatorID = utilizator.UtilizatorID
    );
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    return res.status(200).json(result);  
  });
});

// Get users with properties larger than 35 sqm
app.get("/get-users-with-large-properties", (req, res) => {
  const sql = `
    SELECT utilizator.nume, utilizator.Email
    FROM utilizator
    WHERE EXISTS (
      SELECT 1 
      FROM anunturi 
      WHERE anunturi.UtilizatorID = utilizator.UtilizatorID
      AND EXISTS (
        SELECT 1
        FROM proprietati
        WHERE proprietati.id_proprietate = anunturi.id_proprietate
        AND proprietati.suprafata > 35
      )
    )
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    return res.status(200).json(result);  
  });
});

// Get all messages from users with posted announcements
app.get("/get-messages-from-users-with-announcements", (req, res) => {
  const sql = `
    SELECT contact_us.name, contact_us.email, contact_us.message, contact_us.date
    FROM contact_us
    WHERE contact_us.email IN (
      SELECT utilizator.Email
      FROM utilizator
      WHERE EXISTS (
        SELECT 1
        FROM anunturi
        WHERE anunturi.UtilizatorID = utilizator.UtilizatorID
      )
    )
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database query error", details: err.message });
    }

    return res.status(200).json(result);  
  });
});


// Endpoint pentru a obține titlurile anunțurilor cu 2 camere postate de agenții
app.get("/get-announcements-with-2-rooms-from-agency", (req, res) => {
  const query = `
    SELECT a.titlu
    FROM anunturi a
    JOIN utilizator u ON a.UtilizatorID = u.UtilizatorID
    JOIN proprietati p ON a.id_proprietate = p.id_proprietate
    WHERE u.tip_utilizator = 'agentie' AND p.nr_camere = 2;
  `;

  db.query(query, (error, results) => {
    if (error) {
      res.status(500).json({ message: "Error fetching announcements: " + error.message });
    } else {
      res.status(200).json(results);
    }
  });
});

// Endpoint pentru a obține utilizatorii care au postat anunțuri cu mai mult de 3 camere
app.get("/get-users-with-announcements-with-more-than-3-rooms", (req, res) => {
  const query = `
    SELECT u.nume
    FROM utilizator u
    JOIN anunturi a ON u.UtilizatorID = a.UtilizatorID
    JOIN proprietatI p ON a.id_proprietate = p.id_proprietate
    WHERE p.nr_camere >=3;
  `;

  db.query(query, (error, results) => {
    if (error) {
      res.status(500).json({ message: "Error fetching users: " + error.message });
    } else {
      res.status(200).json(results);
    }
  });
});


// Endpoint pentru a obține anunțurile agențiilor cu proprietăți mai mari de 50 mp
app.get("/get-announcements-from-agencies-with-large-properties", (req, res) => {
  const query = `
    SELECT a.titlu, p.suprafata
    FROM anunturi a
    JOIN utilizator u ON a.UtilizatorID = u.UtilizatorID
    JOIN proprietati p ON a.id_proprietate = p.id_proprietate
    WHERE u.tip_utilizator = 'agentie' AND p.suprafata > 50;
  `;

  db.query(query, (error, results) => {
    if (error) {
      res.status(500).json({ message: "Error fetching announcements: " + error.message });
    } else {
      res.status(200).json(results);
    }
  });
});

// Endpoint pentru a obține utilizatorii care au postat anunțuri cu prețuri mai mari decât media prețurilor proprietăților
app.get("/get-users-with-expensive-announcements", (req, res) => {
  const query = `
    SELECT u.nume, u.Email
    FROM utilizator u
    WHERE u.UtilizatorID IN (
      SELECT a.UtilizatorID
      FROM anunturi a
      JOIN proprietati p ON a.id_proprietate = p.id_proprietate
      WHERE p.pret > (SELECT AVG(p2.pret) FROM proprietati p2)
    );
  `;

  db.query(query, (error, results) => {
    if (error) {
      console.error("Error executing query:", error);  
      res.status(500).json({ message: "Error fetching users: " + error.message });
    } else {
      res.status(200).json(results);  
    }
  });
});


// Endpoint pentru a obține utilizatorii și proprietățile lor
app.get("/get-users-and-properties", (req, res) => {
  const query = `
    SELECT u.nume, p.locatie, p.pret
    FROM utilizator u
    JOIN anunturi a ON u.UtilizatorID = a.UtilizatorID
    JOIN proprietatI p ON a.id_proprietate = p.id_proprietate;
  `;

  db.query(query, (error, results) => {
    if (error) {
      console.error("Error executing query:", error);  
      return res.status(500).json({ message: "Error fetching users and properties: " + error.message });
    }
    res.status(200).json(results);  
  });
});


// Start the server
app.listen(8081, () => {
  console.log("Server is listening on port 8081");
});
