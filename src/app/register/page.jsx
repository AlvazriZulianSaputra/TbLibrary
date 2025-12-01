import { storeUser } from "../lib/actions";

export default function Register() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{
        backgroundImage:
          "url('https://www.upload.ee/image/18777708/BgTb3.jpg')",
      }}
    >
      <form
        action={storeUser}
        className="bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-sm flex flex-col gap-5"
      >

        <img src="https://www.upload.ee/image/18777754/LogoTb.png" alt="LogoTb"className="w-20 h-20 block mx-auto  "
        />


        <h1 className="text-2xl font-bold text-center text-blue-700">
          Create Account
        </h1> 

        <div className="flex flex-col gap-2">   
          <label className="text-sm font-medium text-gray-700">Username</label>
          <input
            type="text"
            name="username"
            placeholder="Masukkan username"
            className="text-black border border-black rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Masukkan email"
            className="text-black border border-black rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Masukkan password"
            className="text-black border border-black rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white ml-10 mr-10 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline font-medium">
            Log in
          </a>
        </p>
      </form>
    </div>
  );
}
