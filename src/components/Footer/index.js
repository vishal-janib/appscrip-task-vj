import './index.css'

const Footer=()=>(
    <div className="footer-container">
        <div className="footer-lg-cont1">
       <div className="header-input-footer">
        <div className="footer-head-des">
            <h3 className="text">BE THE FIRST TO KNOW</h3>
            <p className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
        <div>
            <input id="email" type="text" placeholder="Enter your e-mail" />
            <button><label className="text" style={{color:"black"}} for="email"> SUBSCRIBE</label></button>
        </div>
        </div>
        <hr className="line-hr1"/>
        <div>
        <div>
            <h3 className="text">CALL US</h3>
            <p className="text">+44 221 133 5360 * customercare@mattamuse.com</p>
        </div>
        <div>
            <h3 className="text">CURRENCY</h3>
            <div className="flag-curr">
                <img src="https://upload.wikimedia.org/wikipedia/commons/8/88/United-states_flag_icon_round.svg" alt="us flag" height="30px"/>
                <p className="text">USD</p>
            </div>
        </div>
        </div>
        </div>
        <hr/>
        <div className="select-label">
            <label className="text" htmlFor="meta muse">metta muse</label>
            <select id="metta muse">
                <option value=""></option>
                <option className="text" value="About us">About Us</option>
                <option className="text" value="Stories">Stories</option>
                <option className="text" value="Artisans">Artisans</option>
                <option className="text" value="Boutiques">Boutiques</option>
                <option className="text" value="Contact Us">Contact Us</option>
                <option className="text" value="EU Compliances Docs">EU Compliances Docs</option>
            </select>
        </div>
        <hr/>
        <div className="select-label">
            <label className="text" htmlFor="quick links">QUICK LINKS</label>
            <select id="quick links">
                <option value=""></option>
                <option className="text" value="1">Orders & Shipping</option>
                <option className="text" value="2">Join?Login as a Seller</option>
                <option className="text" value="3">Payment and Pricing</option>
                <option className="text" value="4">Return and Refunds</option>
                <option className="text" value="5">FAQs</option>
                <option className="text" value="6">Privacy and Policy</option>
                <option className="text" value="7">Terms and Conditions</option>
            </select>
        </div>
        <hr/>
        <div className="select-label">
            <label className="text" htmlFor="follow us">FOLLOW US</label>
            <select id="follow us">
                <option value=""></option>
                <option value="insta">
                    <i class="fa-brands fa-instagram"></i>
                </option>
                <option value="linkedIn">
                    <i class="fa-brands fa-linkedin"></i>
                </option>
            </select>
        </div>
        <hr/>
        <div>
            <p className="text">metta muse ACCEPTS</p>
            <div className="logo-payments">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="gpay" width="40px"/>
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg" alt="mastercard" width="35px"/>
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/PayPal_Logo_Icon_2014.svg" alt="paypal" width="20px"/>
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="amex" width="20px"/>
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" alt="apple pay" width="35px"/>
            </div>
        </div>
        <p className="text copyright">Copyright @ 2023 mettamuse. All rigts reaserved.</p>
    </div>
)
export default Footer