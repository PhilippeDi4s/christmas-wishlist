import { Route, Routes } from "react-router";
import Home from "../pages/Home";
import GiftsList from "../pages/GiftsList";



export function PageRoutes(){
    return(
        <Routes>
            <Route index element={<Home/>}/>       
            <Route path="gifts-list" element={<GiftsList/>}/>       
        </Routes>
    )
}