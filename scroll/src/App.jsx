import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    addItems();

    window.onscroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight 
      ) {
        addItems();
      }
    };
  }, []);

  function addItems() {
    let arr = [];

    for (let i = 1; i <= 20; i++) {
      arr.push("Item " + (items.length + i));
    }

    setItems((old) => [...old, ...arr]);
  }

  return (
    <div>
      <h2>Infinite Scroll</h2>

      {items.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}

export default App;