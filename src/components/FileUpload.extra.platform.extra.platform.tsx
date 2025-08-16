import React, { useState } from 'react';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFileName(e.target.files[0].name);
      onUpload(e.target.files);
    }
  };

  return (
    <div className={`file-upload ${className}`} aria-label="File upload">
      <input type="file" id="file-upload" onChange={handleFileChange} className="hidden" />
      <label htmlFor="file-upload" className="cursor-pointer p-2 border">Upload File</label>
      {fileName && <span className="ml-2">{fileName}</span>}
    </div>
  );
};

export default FileUpload;