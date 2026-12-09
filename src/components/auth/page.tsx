"use client";
import { useState } from "react";
import { UserAuthData } from "../types/auth";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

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
      router.push("/home");
    } else {
      throw new Error("Incorrect username or password!");
    }
  };

  return (
    <div className="w-[100%] h-[100vh] flex justify-center items-center bg-green-800 text-mist-200">
      <Toaster />
      <form className="w-[250px] h-[250px] flex justify-center items-center flex-col gap-[20px] border-1 rounded-[8px]">
        <h1 className="text-[30px]">Authentication</h1>
        <input
          className="w-[200px] h-[30px] rounded-[8px] border-1 p-[5px] outline-0"
          onChange={HandleInput}
          value={formData.username}
          name="username"
          placeholder="username"
          type="text"
        />
        <input
          className="w-[200px] h-[30px] rounded-[8px] border-1 p-[5px] outline-0"
          onChange={HandleInput}
          value={formData.password}
          name="password"
          placeholder="password"
          type="password"
        />
        <button
          className="w-[100px] h-[30px] rounded-[8px] bg-green-600 text-mist-200"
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
