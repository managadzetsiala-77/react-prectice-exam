import { useEffect, useState } from "react";


export default function ThemeToggler() {
  
    const [theme, setTheme] = useState("light");

    useEffect(() =>{
        document.title = "სავარჯიშო აპლიკაცია";
    },[])

    useEffect(() => {
        console.log(theme);
        
    },[theme])
    return (
    <div className={
        theme === "light"
          ? "bg-white text-black p-5"
          : "bg-black text-white p-5"
      }>
       <h2>Current Theme: {theme}</h2>

<button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
  Change Theme
</button>
    </div>
  )
}
