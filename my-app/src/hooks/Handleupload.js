import Tesseract from "tesseract.js" 
const Handleupload = () => {
  const Uploads=async(formData)=>{
     try{
      const file = formData.get("file");
      if (!file) throw new Error("No file found in formData");

      console.log("Running OCR on:", file.name);

      // Run Tesseract OCR
      const result = await Tesseract.recognize(file, "eng", {
        logger: (m) => console.log(m)  // optional: progress updates
      });

      console.log("Extracted text:", result.data.text);

         
        let res=await fetch("/api/upload",{
          method:"POST",
          body:formData,
          credentials:"include"
        });
        const data=await res.json();
            if(data.error){
                throw new Error(data.error);
            }
     }catch(error){
       
     } 
  }
  return {Uploads}
}

export default Handleupload