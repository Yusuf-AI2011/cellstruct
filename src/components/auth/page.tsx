"use client";
import { useState } from "react";
import { UserAuthData } from "../types/auth";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { saveToken } from "../saveToken/page";

const page = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<UserAuthData>({
    username: "",
    password: "",
  });

  const HandleInput = (e: any) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const HandleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { username, password } = formData;
    if (!formData.username || !formData.password) {
      return toast.error("Fill all inputs!");
    }

    toast.promise(checkFormData({ username, password }), {
      loading: "Loading...",
      success: "Welcome!",
      error: "Incorrect username or password!",
    });
  };

  const checkFormData = async ({ username, password }: any) => {
    await new Promise((resolve) => {
      setTimeout(resolve, 500);
    });

    if (username === "admin" && password === "admin123") {
      await saveToken("yusufshomurodovstokenissolongbutmeaningful");
      router.push("/home");
    } else {
      throw new Error("Incorrect username or password!");
    }
  };

  return (
    <div className="w-[100%] h-[100vh] flex justify-center items-center bg-[#050505] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.2),rgba(255,255,255,0))]">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            "!bg-gray-200",
        }}
      />
      <form className="w-[350px] h-[350px] flex justify-center items-center flex-col bg-gradient-to-br from-white/10 via-white/5 to-transparent text-mist-200 gap-[20px] rounded-[38px] shadow-sm shadow-amber-50">
        <h1 className="text-[30px]">Authentication</h1>
        <input
          className="w-[90%] h-[40px] rounded-[8px] border-1 p-[5px] outline-0"
          onChange={HandleInput}
          value={formData.username}
          name="username"
          placeholder="username"
          type="text"
        />
        <input
          className="w-[90%] h-[40px] rounded-[8px] border-1 p-[5px] outline-0"
          onChange={HandleInput}
          value={formData.password}
          name="password"
          placeholder="password"
          type="password"
        />
        <button
          className="w-[80%] h-[30px] rounded-[8px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-mist-200 shadow-sm shadow-green-200"
          type="button"
          onClick={HandleSubmit}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default page;
