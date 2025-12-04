import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <div>
                <Link to="/"><h2>Title</h2></Link>
            </div>
            <div>
                <nav>
                    <Link to="/game">Jouer !</Link>
                </nav>
            </div>
        </header>
    )
};