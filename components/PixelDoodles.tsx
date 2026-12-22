import React from "react";

export function PixelCursorIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 2H6V4H8V6H10V8H12V10H14V12H16V14H11V16H13V18H15V21H12V19H10V17H8V15H6V18H4V2Z"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function PixelFolderIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 5H9L11 7H22V19H2V5Z"
        fill="#F2C94C"
        stroke="#171717"
        strokeWidth="1.75"
        strokeLinejoin="miter"
      />
      <path d="M2 9H22" stroke="#171717" strokeWidth="1.5" />
    </svg>
  );
}

export function PixelSmileIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        fill="#A9D8F0"
        stroke="#171717"
        strokeWidth="1.75"
      />
      <rect x="7" y="8" width="2.5" height="3" fill="#171717" />
      <rect x="14.5" y="8" width="2.5" height="3" fill="#171717" />
      <path
        d="M7.5 14.5H9.5V16H14.5V14.5H16.5"
        stroke="#171717"
        strokeWidth="1.75"
      />
    </svg>
  );
}
