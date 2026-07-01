import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import ThemeToggler from "./components/ThemeToggler"
import useWindowSize from "./hooks/useWindowSize";
import Dashboard from "./pages/Dashboard";


export default function App() {
  const size = useWindowSize();
  return (
    <div className="py-4 px-8
    ">
      <Header />
      <Sidebar />
      <ThemeToggler />
      <Dashboard/>
      <h2>Width: {size.width}</h2>
  <h2>Height: {size.height}</h2>
    </div>
  )
}
