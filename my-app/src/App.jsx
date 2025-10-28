import { useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Handleupload from './hooks/Handleupload'

function App() {
  const [SelectedFile, setSelectedFile] = useState(0);
  const fileInputRef = useRef();
  const {Uploads}=Handleupload();
  const HandleChange = (event) => {
        setSelectedFile(event.target.files[0]);
      };
  const HandleUpload=()=>{
     if(!SelectedFile) return;
     const formData =new FormData();
      formData.append("file",SelectedFile);
     Uploads(formData);
  }    
  return (
    <>
        <div>
          <div className='Title'>Document Parsing Module</div>
          <div className='ww'>
         <input
            type="file"
            name="file"
            ref={fileInputRef}
            onChange={HandleChange}
            style={{ display: 'none' }}
          />

          {/* Custom image trigger */}
          <div >
          <img
            src="https://colorlib.com/wp/wp-content/uploads/sites/2/jquery-file-upload-scripts.png"
            alt="Upload File"
            className='upload-icon'
            onClick={() => fileInputRef.current.click()}
          /></div>
          <button onClick={HandleUpload} className='ss' >Upload File</button>
          </div>
        </div>
    </>
  )
}

export default App
