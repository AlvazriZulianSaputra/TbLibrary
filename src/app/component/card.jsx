export function Card({ children, className = "" }) {
  return (
    <div
      className={`
        rounded-2xl 
        bg-white/60 
        backdrop-blur 
        shadow 
        p-4 
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return (
    <div className={`w-full h-full ${className}`}>
      {children}
    </div>
  );
}
