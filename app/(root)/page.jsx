import Image from "next/image";
import Link from "next/link";
import RootPage from "../../components/RootPage";

export default function Home() {
  return <div>
    <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <h1>My App</h1>
      <div>
        <Link href="/login"><button className="bg-blue-600 text-white font-bold cursor-pointer py-2 px-4 rounded">Login</button></Link>
        
        <Link href="/register"><button className="bg-green-600 text-white font-bold cursor-pointer py-2 px-4 rounded ml-2">Register</button></Link>
      </div>
    </nav>
    <RootPage />
  </div>;
}
