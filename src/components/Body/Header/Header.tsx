import { Breadcrumbs } from "./Breadcrumbs/Breadcrumbs";
import { Greeting } from './Greeting/Greeting';
import './Header.css'

export function Header() {
    return (
        <header>
            <Breadcrumbs />
            <Greeting />
        </header>
    )
}