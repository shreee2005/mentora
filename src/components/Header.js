import { LOGO_URL } from "../constants/constants";
const Header = () => {
    return(
        <div className="header">
            <div className="logo-container">
                <img 
                className="logo"
                src={LOGO_URL}
                />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Help</li>
                    <li>Login</li>
                </ul>
            </div>
        </div>
    );
};