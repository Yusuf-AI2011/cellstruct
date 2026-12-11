const page = () => {
  return (
    <div className="w-[15%] h-[90vh] bg-[#162963] flex justify-center items-start pt-[100px]">
      <div className="flex justify-center items-start flex-col gap-[30px]">
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-400">Cell structure</button>
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-400">Anatomy</button>
        <button className="w-[200px] h-[40px] border rounded-[5px] bg-mist-400">Biology</button>
      </div>
    </div>
  );
};

export default page;
