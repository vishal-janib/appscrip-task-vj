import './index.css'
import { Component } from "react";

class FilterProduct extends Component{
    state={isClicked:false,category:"Allratings",ratings:"3"}

    
    selectedCategory=(event)=>{
        this.setState({category:event.target.value})
        this.props.onFilterChange(event.target.value)
    }
    selectRatings=(event)=>{
        this.setState({ratings:event.target.value})
        this.props.onFilterChange(event.target.value)
    }
    filterBtn=()=>{
        const {isClicked}=this.state
        this.setState({isClicked:!isClicked,}) 
    }

    render(){
        const {isClicked}=this.state
        const {totalItems}=this.props   
        return(
            <>
            <div className="filter-container">
            <div>
                <div className="item-Btn">
                <p className="total-items">{totalItems.length} ITEMS</p>
                <button className="btnFilter" onClick={this.filterBtn}>
                    {
                        isClicked ?<h1>Hide Filter</h1>:<h1>Show Filter</h1>
                    }
                    </button>
                    </div>
                <div>
                {
                    isClicked ?
                    (<div className="all-filters"><h3>select Category</h3>
                    <div className="filters-category" onChange={this.selectedCategory}>
                        <label><input type="radio" name="category" value="All" />All</label>
                        <label><input type="radio" name="category" value="men's clothing" />Men's Clothing</label>
                        <label><input type="radio" name="category" value="women's clothing" />Women's Clothing</label>
                        <label><input type="radio" name="category" value="jewelery" />Jewelery</label>
                        <label><input type="radio" name="category" value="electronics" />Electronics</label>
                    </div>
                    <div onChange={this.selectRatings}>
                        <h3>Ratings</h3>
                        <div class="product-ratings">
                        <label><input type="radio" name="rating" value="Allratings" />All</label>
                        <label><input type="radio" name="rating" value="4" />Above 4</label>
                        <label><input type="radio" name="rating" value="3" />Above 3</label>
                        </div>
                    </div>
                    </div>):null
                }
                </div>
            </div>
            <select className="dropdown" id="brands" name="brands">
                <option value="recomended" checked>RECOMENDED</option>
                <option value="newest first">NEWEST FIRST</option>
                <option value="popular">POPULAR</option>
                <option value="high to low">PRICE: HIGH TO LOW</option>
                <option value="low to ligh">PRICE: LOW TO HIGH</option>
            </select>
            </div>
            <hr/>
            </>
        )
    }
}

export default FilterProduct