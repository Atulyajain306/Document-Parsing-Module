import { useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Handleupload from './hooks/Handleupload'
import toast from 'react-hot-toast';
import { Toaster } from 'react-hot-toast';

function App() {
  const [SelectedFile, setSelectedFile] = useState(0);
  const [loading, setloading] = useState(false);
  const fileInputRef = useRef();
  const {Uploads}=Handleupload();
  const HandleChange = (event) => {
        setSelectedFile(event.target.files[0]);
      };
  const HandleUpload=async()=>{
     if(!SelectedFile){
       toast.error("Please Upload a File");
       return;
     }
      setloading(true);
     const formData =new FormData();
      formData.append("file",SelectedFile);
      try {
     await Uploads(formData); 
  } catch (err) {
    console.error("Upload failed:", err);
  } finally {
    setloading(false);
    setSelectedFile(0); 
  }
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
        {loading ? <AiOutlineLoading3Quarters className='spinner' style={{"width":"300px", "height":"300px",color: "#007bff","position":"relative","top":"100px","bottom":"100px"}} /> :
          <img
        src="https://colorlib.com/wp/wp-content/uploads/sites/2/jquery-file-upload-scripts.png"
            alt="Upload File"
            className='upload-icon'
            onClick={() => fileInputRef.current.click()}
          /> }</div>
<button onClick={HandleUpload} className='ss' >Upload File</button>
          </div>
        </div>
  <Toaster/>
    </>
  )
}

export default App
