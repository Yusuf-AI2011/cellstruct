import { RiMicroscopeFill } from "react-icons/ri";

const page = () => {
  return (
    <div className="w-[100%] h-[10vh] shadow-sm flex justify-between items-center p-[20px] bg-[#031854]">
      <span className="text-mist-50 flex justify-center items-center">
        <RiMicroscopeFill className="text-[45px]" />
        <p className="w-[110px] leading-[15px] tracking-[1px] font-bold">Cell's struct and biology</p>
      </span>
      <div className="flex justify-center items-center gap-[30px]">
        <div>
          <input
            className="w-[300px] h-[30px] rounded-[8px] border px-[5px] outline-0 border-mist-100 text-mist-100"
            type="search"
          />
        </div>
        <ul className="flex justify-center items-center gap-[30px] text-[20px] text-mist-50">
          <li className="hover:underline transition-all">Home</li>
          <li className="hover:underline transition-all">About us</li>
          <li className="hover:underline transition-all">Contact</li>
        </ul>
      </div>
    </div>
  );
};

export default page;
