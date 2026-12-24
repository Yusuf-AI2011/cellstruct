"use client";
import { FaArrowLeft } from "react-icons/fa6";
import { DeleteToken } from "../saveToken/page";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

const page = () => {
  const router = useRouter();
  function LeaveFunction() {
    DeleteToken();
    router.push("/");
    setTimeout(() => toast.success("The token is deleted!"), 800);
  }

  return (
    <div className="relative w-[15%] h-[90vh] bg-[#162963] flex justify-start items-center flex-col pt-[100px]">
      <Toaster position="top-center" />
      <div className="flex justify-center items-start flex-col gap-[30px]">
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-100">
          Cell structure
        </button>
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-100">
          Anatomy
        </button>
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-100">
          Biology
        </button>
      </div>
      <button
        className="absolute bottom-[20px] flex justify-center items-center gap-[5px] border-1 w-[70%] h-[35px] rounded-[8px] background-[#4c0519] bg-red-600 text-mist-200"
        onClick={LeaveFunction}
      >
        <FaArrowLeft /> Leave
      </button>
    </div>
  );
};

export default page;
