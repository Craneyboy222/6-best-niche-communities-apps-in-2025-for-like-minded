import React, { useState, useRef } from 'react';
import JoditEditor from 'jodit-react';
import 'jodit/build/jodit.min.css';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const editor = useRef(null);
  const config = {
    readonly: false,
    toolbarSticky: false
  };

  return (
    <div className="w-full">
      <JoditEditor
        ref={editor}
        value={value}
        config={config}
        tabIndex={1}
        onBlur={newContent => onChange(newContent)}
        onChange={() => {}}
        aria-label="Rich text editor"
      />
    </div>
  );
};

export default RichTextEditor;