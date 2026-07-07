import { useState } from "react";

function App() {
  const [image, setImage] = useState(null);
  const [progress, setProgress] = useState(0);

  const uploadFile = (e) => {
    const file = e.target.files[0];
 
    if (!file) return;

    setImage(URL.createObjectURL(file));

    let value = 0;

    const timer = setInterval(() => {
      value += 10; 
      setProgress(value);

      if (value === 100) {
        clearInterval(timer);
      }
    }, 200);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>File Uploader</h2>

      <input type="file" onChange={uploadFile} />

      <br />
      <br />

      <progress value={progress} max="100"></progress>

      <p>{progress}%</p>

      {image && (
        <img
          src={image}
          alt="Preview"
          width="200"
        />
      )}
    </div>
  );
}

export default App;