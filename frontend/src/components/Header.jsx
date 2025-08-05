const Header = ({title, leftChild, rightChild}) => {
  return (
    <header className="flex items-center py-5 border-b-1 border-gray-200">
      <div className="flex flex-row w-1/5">{leftChild}</div>
      <div className="flex w-3/5 text-2xl justify-center font-bold">{title}</div>
      <div className="flex flex-row-reverse w-1/5">{rightChild}</div>
    </header>
  );
};

export default Header;