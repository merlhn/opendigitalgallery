type Props = {
  // Square pixel size. If omitted, the caller is expected to size via className
  // (e.g. responsive Tailwind utilities).
  size?: number;
  className?: string;
};

export default function Logo({ size, className }: Props) {
  return (
    <div
      style={size != null ? { width: size, height: size } : undefined}
      className={`shrink-0 ${className ?? ""}`}
    >
      <svg
        viewBox="0 0 426 476"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <path
          d="M243.808 178.03C254.962 156.288 286.038 156.288 297.192 178.03L382.751 344.806C392.993 364.77 378.496 388.5 356.059 388.5H184.941C162.504 388.5 148.007 364.77 158.249 344.806L243.808 178.03Z"
          fill="#FFC700"
        />
        <path
          d="M18 30V358.291C18 388.747 58.1336 399.823 73.754 373.677L269.885 45.3862C281.832 25.3895 267.424 0 244.131 0H48C31.4315 0 18 13.4314 18 30Z"
          fill="#1E32C9"
        />
        <path
          d="M187.483 389H48.2472C26.017 389 11.5084 365.667 21.3418 345.73L183.611 16.7297C188.664 6.48597 199.095 0 210.517 0H349.753C371.983 0 386.492 23.3332 376.658 43.2703L214.389 372.27C209.336 382.514 198.905 389 187.483 389Z"
          fill="#F61C10"
        />
      </svg>
    </div>
  );
}
