import './index.css'
const DislayProduct=props=>{
    const {cartProducts}=props
    const {category, id, description, image, price, rating,title}=cartProducts
    return(
        <li className="allLists">
            <img src={image} alt={title} width="75%"/>
            <p className="listTitle">{title}</p>
        </li>
    )
}
export default DislayProduct