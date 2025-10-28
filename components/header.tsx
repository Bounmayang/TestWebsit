import Image from "next/image";
import Logo from "@/public/logo.png";

export default function Header() {
  return (
    <header className="w-full shadow-md">
      <nav className="flex justify-between p-6">
        <button>
          <Image className="w-48" src={Logo} alt="Logo" />
        </button>
        <div className="flex gap-6">
          <button className="hover:text-blue-600 hover:underline cursor-pointer">
            About
          </button>
          <button className="hover:text-blue-600 hover:underline cursor-pointer">
            Services
          </button>
          <button className="hover:text-blue-600 hover:underline cursor-pointer">
            Contact
          </button>
        </div>
      </nav>
    </header>
  );
}
