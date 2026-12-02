import './Body.css';
import { MainKontent } from './MainKontent/MainKontent';
import { Operations } from './Operations/Operations';
import { Balance } from "./Balance/Balance";
import { Header } from "./Header/Header";

export function Body() {
    return (
        <div className="container">
            <Header />
            <div className="page__info">
                <div className="account__overview">
                    <Balance />
                    <Operations />
                </div>
                <div className="main__kontent">
                    <MainKontent />
                </div>
            </div>
        </div>
    )
}