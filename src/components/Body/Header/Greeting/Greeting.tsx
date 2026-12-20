import { useContext } from "react"
import './Greeting.css'
import { Context } from "../../../../Context/Context"

export function Greeting() {
    const { user } = useContext(Context);

    return (
        <div className="loyalty__greeting">
            <h1 className="loyalty__heading">Программа лояльности</h1>
            <p className="loyalty__text">{user.name}, рады видеть вас в программе лояльности!</p>
        </div>
    )
}