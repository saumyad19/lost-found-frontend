import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await axios.get(
      "https://lost-found-api-kr17.onrender.com/api/items"
    );
    setItems(res.data);
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {items.map((item) => (
        <div key={item._id}>
          <h3>{item.itemName}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;