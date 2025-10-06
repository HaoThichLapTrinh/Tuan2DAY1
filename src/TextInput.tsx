import React, { useState } from "react"

const TextInput: React.FC = () => {
    const [text, setText] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    };

    return(
        <div className="div">
            <input value={text} onChange={handleChange} placeholder="Type something..." />
            <p>You Typed: {text}</p>
        </div>
    );
};

export default TextInput;