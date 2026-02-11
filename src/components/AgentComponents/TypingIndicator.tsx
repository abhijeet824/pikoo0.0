"use client";

import React from "react";

interface TypingIndicatorProps {
  isUser?: boolean;        // optional: if you want different styles later
  color?: string;          // optional custom color
  size?: number;           // optional dot size
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  isUser = false,
  color,
  size = 6,
}) => {
  const dotColor = color
    ? color
    : isUser
    ? "bg-white"
    : "bg-black";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className="text-[16px] leading-6">
        <span className="inline-flex gap-1">
          <span
            className={`${dotColor} rounded-full animate-bounce`}
            style={{
              width: size,
              height: size,
              animationDelay: "-0.3s",
            }}
          />
          <span
            className={`${dotColor} rounded-full animate-bounce`}
            style={{
              width: size,
              height: size,
              animationDelay: "-0.15s",
            }}
          />
          <span
            className={`${dotColor} rounded-full animate-bounce`}
            style={{
              width: size,
              height: size,
            }}
          />
        </span>
      </div>
    </div>
  );
};

export default TypingIndicator;
