import { mockUser } from "../../../../data/mockUser"
import './Greeting.css'

export function Greeting() {
    return (
        <div className="loyalty__greeting">
            <h1 className="loyalty__heading">Программа лояльности</h1>
            <p className="loyalty__text">{mockUser.name}, рады видеть вас в программе лояльности!</p>
        </div>
    )
}