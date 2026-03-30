import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [files, setFiles] = useState([]);

  const handleFile = (files) => {

    const selected = files[0];

    if (!selected) return;

    setFile(selected);

    const url = URL.createObjectURL(selected);
    setPreview(url);

  };

  const handleUpload = async () => {

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {

      await axios.post("http://127.0.0.1:8000/upload", formData, {

        onUploadProgress: (data) => {
          setProgress(Math.round((data.loaded * 100) / data.total));
        }

      });

      setFiles([...files, file.name]);
      setProgress(0);
      setFile(null);
      setPreview(null);

    } catch (error) {
      console.log(error);
      alert("Upload failed");
    }

  };

  return (

    <div className="container">

      <div className="card">

        <h2>⚡ File Upload</h2>

        <div
          className="drop-area"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFile(e.dataTransfer.files);
          }}
        >

          <p>Drag & Drop File</p>

          <input
            type="file"
            onChange={(e) => handleFile(e.target.files)}
          />

        </div>

        {preview && (
          <div className="preview">

            {file.type.startsWith("image") ? (
              <img src={preview} alt="preview"/>
            ) : file.type === "application/pdf" ? (
              <iframe src={preview} title="pdf"/>
            ) : (
              <p>Preview not supported</p>
            )}

          </div>
        )}

        {progress > 0 && (

          <div className="progress-bar">
            <div style={{ width: progress + "%" }}></div>
          </div>

        )}

        <button onClick={handleUpload}>Upload</button>

        <div className="file-list">

          <h3>Uploaded Files</h3>

          <ul>
            {files.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>

        </div>

      </div>

    </div>

  );
}

export default App;