import { useEffect,  useState } from "react";

export function useFejlecGorgetes(kuszob=40){
    const [gorgetes, setGorgetes]=useState(false);
    
    useEffect(()=>{
        const handleScroll=()=>{
            setGorgetes(window.scrollY>kuszob);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, {passive: true})

        return()=> window.removeEventListener("scroll", handleScroll);
    }, [kuszob]);
    return gorgetes;
}