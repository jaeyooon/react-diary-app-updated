const Button = ({ text, type, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-md border-none cursor-pointer px-4.5 py-1 text-lg whitespace-nowrap
        ${type === "DEFAULT" ? 'bg-slate-200' : (type === "POSITIVE" ? 'bg-lime-500 flex-1 text-white' : (type === "NEGATIVE" ? 'bg-rose-400 text-white' : 'bg-lime-500 text-white'))}
      `}>
        {text}
    </button>
  );
};

export default Button;