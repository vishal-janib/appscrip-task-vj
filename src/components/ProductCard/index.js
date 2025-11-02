import { Component } from "react";
import DislayProduct from "../DisplayProduct";
import FilterProduct from "../Filter";
import './index.css'


class ProductCard extends Component {
    state={cartProducts:[],copyProduct:[],rateProducts:[]}

    componentDidMount(){
        this.getProductDetails()
    }
    getFilteredValues=async(props)=>{
        const {copyProduct,rateProducts}=this.state
        if(props !== "All" &&props!=="Allratings" && props!=="4" && props!=="3"){
           const categoryFilter= copyProduct.filter(eachItem=>eachItem.category===props)
           this.setState({cartProducts:categoryFilter,rateProducts:categoryFilter})
        }
        if(props==="All"){
            this.setState({cartProducts:copyProduct})
        }
        if(props==="Allratings"){
            this.setState({cartProducts:rateProducts})
        }
        if(props==="4"){
            const {rateProducts}=this.state
            const categoryFilter= rateProducts.filter(eachItem=>eachItem.rating.rate>=4)
            this.setState({cartProducts:categoryFilter})
        }
        if(props==="3"){
            const {rateProducts}=this.state
            const categoryFilter= rateProducts.filter(eachItem=>eachItem.rating.rate>=3)
            this.setState({cartProducts:categoryFilter})
        }
    }

    getProductDetails=async()=>{
        const response=await fetch("https://fakestoreapi.com/products")
        const data=await response.json()
        this.setState({cartProducts:data,copyProduct:data})
    }
    render(){
        const {cartProducts}=this.state
        console.log(cartProducts)
        return(
            <div>
                <FilterProduct totalItems={cartProducts} onFilterChange={this.getFilteredValues}/>
                <ul className="unOrderedList">
                    {
                     cartProducts.map(eachItem=>(
                        <DislayProduct cartProducts={eachItem} key={eachItem.id}/>
                     ))
                    }
                </ul>
            </div>
        )
    }
}

export default ProductCard