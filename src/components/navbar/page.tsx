const page = () => {
  return (
    <div className="w-[100%] h-[10vh] shadow-sm flex justify-between items-center p-[20px] bg-[#031854]">
        <h1 className="text-mist-50">Logo</h1>
      <ul className="flex justify-center items-center gap-[30px] text-[20px] text-mist-50">
        <li className="hover:underline transition-all">Home</li>
        <li className="hover:underline transition-all">About us</li>
        <li className="hover:underline transition-all">Contact</li>
      </ul>
    </div>
  );
};

export default page;
