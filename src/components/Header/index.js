import './index.css'

const Header=()=>(
    <header>
        <nav className='nav-container'>
            <div className="nav-small-screen">
            <div>
            <i className="fa-solid fa-bars space dropdown1"></i>
            <i class="fa-solid fa-globe"></i>
            </div>
            <h1 className="logo">LOGO</h1>
            <div className="logo-drop">
            <i className="space fa-solid fa-magnifying-glass"></i>
            <i className="fa-regular fa-heart space"></i>
            <i className="space fa-solid fa-briefcase"></i>
            <i className="fa-regular fa-user profile space"></i>
            <select className="language" id="lang">
                <option value="eng" checked>Eng</option>
                <option value="hind">Hind</option>
            </select>
            </div>
            </div>
            <div className="cart-sections">
                <h3 className="cartsectItems">SHOP</h3>
                <h3 className="cartsectItems">SKILLS</h3>
                <h3 className="cartsectItems">STORIES</h3>
                <h3 className="cartsectItems">ABOUT</h3>
                <h3 className="cartsectItems">CONTACT US</h3>
            </div>
        </nav>
        <hr className="line-hr"/>
        <div className="navigate-section">
            <h2 className="homeshop">HOME</h2>
            <span>|</span>
            <h2 className="homeshop">SHOP</h2>
        </div>
        <div className="head-des-container">
            <h1 className='title'>DISCOVER OUR PRODUCTS</h1>
            <p className='description'>Lorem ipsum dolor sit amet consectetor. Amet est posuere rhoncus scelerisque. Dolor integer
                scelerisque nibh amet mi ut elementum dolor.
            </p>
        </div>
        <hr className="line-hr"/>
    </header>
)

export default Header