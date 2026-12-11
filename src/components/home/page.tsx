import Navbar from "@/components/navbar/page";
import Main from "@/components/main/page";
import Sidebar from "@/components/sidebar/page";

const page = () => {
  return (
    <div>
      <Navbar />
      <div className="w-[100%] flex justify-start items-start">
        <Sidebar />
        <Main />
      </div>
    </div>
  );
};

export default page;
