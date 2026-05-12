import { useState } from 'react';

const carpools = [
  { id: 1, route: "Pondok Labu → Sudirman", driver: "Budi Santoso", seats: 3, time: "07:30", price: 25000 },
  { id: 2, route: "Depok → Kuningan", driver: "Siti Rahayu", seats: 2, time: "08:00", price: 20000 },
  { id: 3, route: "Bekasi → SCBD", driver: "Ahmad Fauzi", seats: 4, time: "07:00", price: 30000 },
  { id: 4, route: "Tangerang → Gatot Subroto", driver: "Dewi Kusuma", seats: 1, time: "08:30", price: 35000 },
  { id: 5, route: "Serpong → Thamrin", driver: "Rizky Pratama", seats: 3, time: "07:15", price: 40000 },
];

function CarpoolCard(props) {
  return (
    <div style={{
      border: "1px solid #e0e0e0",
      borderRadius: "12px",
      padding: "20px",
      marginBottom: "16px",
      backgroundColor: props.booked ? "#f0fff4" : "white",
    }}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <h3 style={{margin: 0, fontSize: "16px"}}>{props.route}</h3>
        <span style={{fontWeight: "bold", color: "#2980b9"}}>
          Rp {props.price.toLocaleString()}
        </span>
      </div>
      <div style={{marginTop: "8px", color: "#666", fontSize: "14px"}}>
        <p style={{margin: "4px 0"}}>🧑 {props.driver}</p>
        <p style={{margin: "4px 0"}}>🕐 Departure: {props.time}</p>
        <p style={{margin: "4px 0"}}>💺 Seats available: {props.seats}</p>
      </div>
      <div style={{marginTop: "12px"}}>
        {props.booked
          ? <p style={{color: "green", fontWeight: "bold", margin: 0}}>✅ Booked!</p>
          : <button
              onClick={() => props.onBook(props.id)}
              style={{
                backgroundColor: "#2980b9",
                color: "white",
                border: "none",
                padding: "8px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px"
              }}>
              Book Now
            </button>
        }
      </div>
    </div>
  );
}

function App() {
  const [bookedIds, setBookedIds] = useState([]);
  const [search, setSearch] = useState("");

  function handleBook(id) {
    setBookedIds([...bookedIds, id]);
  }

  const filtered = carpools.filter(carpool =>
    carpool.route.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{maxWidth: "600px", margin: "0 auto", padding: "20px", fontFamily: "Arial, sans-serif"}}>
      <div style={{marginBottom: "24px"}}>
        <h1 style={{margin: 0, color: "#2c3e50"}}>🚗 CarpoolJKT</h1>
        <p style={{color: "#666", marginTop: "4px"}}>Find your ride around Jakarta</p>
        {bookedIds.length > 0 &&
          <p style={{color: "green", fontWeight: "bold"}}>
            ✅ You have {bookedIds.length} booking(s)
          </p>
        }
      </div>

      <input
        type="text"
        placeholder="Search route..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "16px",
          fontSize: "14px",
          boxSizing: "border-box"
        }}
      />

      {filtered.length === 0
        ? <p style={{color: "#999", textAlign: "center"}}>No routes found.</p>
        : filtered.map(carpool => (
            <CarpoolCard
              key={carpool.id}
              id={carpool.id}
              route={carpool.route}
              driver={carpool.driver}
              seats={carpool.seats}
              time={carpool.time}
              price={carpool.price}
              booked={bookedIds.includes(carpool.id)}
              onBook={handleBook}
            />
          ))
      }
    </div>
  );
}

export default App;