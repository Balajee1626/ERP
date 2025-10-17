import React from "react";

const whatsappNumber = "15551653057"; // Replace with your WhatsApp number (include country code)
const message = ""; // Optional default message
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const WhatsappFloatButton: React.FC = () => (
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
className="fixed bottom-8 right-8 z-50 bg-green text-white-500 hover:bg-gray-100 rounded-full shadow-lg p-4 flex items-center justify-center transition-colors"
    title="Chat on WhatsApp"
  >
    {/* WhatsApp SVG Icon */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
    >
      <path
        fill="#27c65cff"
        d="M16 0C7.164 0 0 7.164 0 16c0 2.82.738 5.58 2.141 8.008L0 32l8.285-2.123A15.92 15.92 0 0 0 16 32c8.836 0 16-7.164 16-16S24.836 0 16 0Z"
      />
      <path
        fill="#FFF"
        d="M24.226 18.564c-.376-.188-2.22-1.1-2.566-1.224-.346-.126-.6-.188-.854.188-.25.375-.982 1.224-1.204 1.474-.22.25-.438.282-.814.094-.376-.188-1.588-.584-3.026-1.864-1.119-.998-1.875-2.23-2.094-2.606-.22-.376-.023-.58.165-.767.169-.168.376-.438.563-.657.188-.22.25-.375.376-.625.125-.25.063-.47-.03-.657-.095-.188-.854-2.062-1.17-2.824-.307-.738-.623-.638-.854-.65-.22-.012-.47-.015-.72-.015-.25 0-.657.094-1.002.47-.345.375-1.314 1.284-1.314 3.13 0 1.845 1.347 3.63 1.535 3.877.188.25 2.654 4.063 6.436 5.695 3.782 1.632 3.782 1.09 4.464 1.03.68-.06 2.22-.905 2.532-1.78.313-.876.313-1.627.22-1.782-.095-.156-.345-.25-.72-.438Z"
      />
    </svg>
  </a>
);

export default WhatsappFloatButton;
