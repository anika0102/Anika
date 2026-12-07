import React, { useState } from "react";
import { copyText } from "../utils";
import "../assets/styles/CopyCommand.scss";

type Props = { command: string; value: string; label?: string; className?: string };

function CopyCommand({ command, value, label = "Copy", className = "" }: Props) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    copyText(value, "Email copied");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`copy-cmd ${className}`}>
      <code>
        <span className="prompt">$</span> {command} <span className="val">{value}</span>
      </code>
      <button onClick={onCopy} aria-label={`Copy ${value}`}>
        {copied ? "Copied ✓" : label}
      </button>
    </div>
  );
}

export default CopyCommand;
