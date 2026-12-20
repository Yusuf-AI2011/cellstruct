import { FaArrowLeft } from "react-icons/fa6";

const page = () => {
  return (
    <div className="relative w-[15%] h-[90vh] bg-[#162963] flex justify-start items-center flex-col pt-[100px]">
      <div className="flex justify-center items-start flex-col gap-[30px]">
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-400">
          Cell structure
        </button>
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-400">
          Anatomy
        </button>
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-400">
          Biology
        </button>
      </div>
      <button className="absolute bottom-[20px] flex justify-center items-center gap-[5px] border-1 w-[70%] h-[35px] rounded-[8px] background-[#4c0519]">
        <FaArrowLeft /> Leave
      </button>
    </div>
  );
};

export default page;
