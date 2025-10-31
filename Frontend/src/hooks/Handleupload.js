import Tesseract from "tesseract.js";
import mammoth from "mammoth";
import toast from "react-hot-toast";

const HandleUpload = () => {
  const Uploads = async (formData) => {
    try {
      const file = formData.get("file");
      if (!file) throw new Error("No file found in formData");

      toast.loading("Processing document...");

      const fileType = file.type || "";
      const fileName = file.name.toLowerCase();
      let transcript = "";

      // 🧩 TXT
      if (fileType.includes("text") || fileName.endsWith(".txt")) {
        const txtFormData = new FormData();
        txtFormData.append("file", file);

        const res = await fetch("/api/parse-txt", { method: "POST", body: txtFormData });
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        transcript = data;
         console.log("Trans",transcript);
      }

      // 🧩 PDF
      else if (fileType === "application/pdf" || fileName.endsWith(".pdf")) {
        const pdfFormData = new FormData();
        pdfFormData.append("file", file);

        const res = await fetch("/api/parse-pdf", { method: "POST", body: pdfFormData });
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        transcript = data.text;
        console.log(transcript);
       
      }

      // 🧩 DOCX
      else if (fileName.endsWith(".docx")) {
        const arrayBuffer = await file.arrayBuffer();
        const { value } = await mammoth.extractRawText({ arrayBuffer });
        transcript = value;
      }

      // 🧩 Images
      else if (
        fileType.startsWith("image/") ||
        fileName.endsWith(".jpg") ||
        fileName.endsWith(".jpeg") ||
        fileName.endsWith(".png")
      ) {
        const result = await Tesseract.recognize(file, "eng");
        transcript = result.data.text;
      }

      // ❌ Unsupported
      else throw new Error("Unsupported file format.");

      // Send file + transcript to main backend
      const uploadFormData = new FormData();
      uploadFormData.append("file", file);
      uploadFormData.append("transcript", transcript);

      const finalRes = await fetch("/api/upload", { method: "POST", body: uploadFormData });
      const finalData = await finalRes.json();
      if (finalData.error) throw new Error(finalData.error);

      toast.dismiss();
      toast.success("Document Uploaded & Parsed Successfully!");
      console.log("Extracted text:", transcript);
    } catch (error) {
      console.error("Error while parsing:", error);
      toast.dismiss();
      toast.error("An error occurred. Please try again.");
    }
  };

  return { Uploads };
};

export default HandleUpload;
