export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-[#131929] border border-[#1e2d45] rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}
