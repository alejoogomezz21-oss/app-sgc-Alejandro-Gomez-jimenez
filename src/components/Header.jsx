function Header({ title, description, txtButton, onButtonClick }) {
  return (
    <div className="flex justify-between items-center mb-8 p-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800">{title}</h1>
        <p className="text-slate-500 mt-1">{description}</p>
      </div>
      <div>
        <button 
          onClick={onButtonClick}
          className="bg-purple-800 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-lg"
        >
          {txtButton}
        </button>
      </div>
    </div>
  );
}

export default Header;