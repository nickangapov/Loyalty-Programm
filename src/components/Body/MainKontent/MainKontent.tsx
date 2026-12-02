import { Outlet } from "react-router-dom";
import { MainTabs } from "../MainTabs/MainTabs";


export function MainKontent() {
    return (
        <div className="katalog">
            <MainTabs />
            <Outlet />
        </div>
    )
}