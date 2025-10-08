import Logo from "../../../../components/logo/logo";

export default function Login() {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">

      <div className="hidden bg-image p-5 md:flex md:flex-col md:items-center md:justify-center">
        <Logo />

        <div className="mt-4 text-2xl font-semibold text-white tracking-tighter">
          Kunang-Kunang
        </div>

        <div className="mt-auto mb-4 text-center font-semibold text-white">
          &copy; 2025 Kunang-Kunang : Class IF31 Project
        </div>
      </div>


      <div className="flex items-center justify-center">
        Right
      </div>
    </div>
  );
}
