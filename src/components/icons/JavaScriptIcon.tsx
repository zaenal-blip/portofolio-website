const JavaScriptIcon = ({ className = "w-5 h-5" }) => {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="256" height="256" rx="28" fill="#F7DF1E" />
      <text
        x="50%"
        y="60%"
        textAnchor="middle"
        fontSize="120"
        fontWeight="bold"
        fill="#000"
        fontFamily="Arial, Helvetica, sans-serif"
      >
        JS
      </text>
    </svg>
  );
};

export default JavaScriptIcon;
