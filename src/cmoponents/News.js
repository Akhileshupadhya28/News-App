import React, { Component } from 'react'
import NewsItem from './NewsItem'
import PropTypes from 'prop-types'


export class News extends Component {
  static defaultProps = {
    country : 'us', 
    pageSize :  10,
    category :'Home' ,
  }
   static propTypes = {
    country : PropTypes.string,
    pageSize : PropTypes.number, 
     category : PropTypes.string,
  }
   
     constructor(props){
        super(props);
        this.state={
          articles:[],
          loading:false,
          page:1

        }
        document.title = `${this.props.category} - GoodNews`;
  }     
  
  async componentDidMount(){
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=59648d0f0f6c4af09fb3e2c6463fb459&page=1&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData =  await data.json()
    console.log(parsedData);
    this.setState({articles: parsedData.articles, totalResults:parsedData.totalResults })
  }
    

  handlePrevClick = async ()=> {
    console.log("Previous")
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=59648d0f0f6c4af09fb3e2c6463fb459&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData =  await data.json()
    console.log(parsedData);
    this.setState({
      page: this.state.page - 1, 
      articles: parsedData.articles })
  }

  handleNextClick = async ()=> {
     console.log("Next");
      if(this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.PageSize)){

      }
      else{
        let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=59648d0f0f6c4af09fb3e2c6463fb459&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
        let data = await fetch(url);
        let parsedData =  await data.json()
        console.log(parsedData);
        this.setState({
          page: this.state.page + 1, 
          articles: parsedData.articles 
        })
  }
}
  render() {
    return (
        <div className="container my-4">
          <h1 className="text-center" style={{margin :'35px 0px'}}> GoodNews - Top {this.props.category} Headlines  </h1>
            
            
            <div className= "row">
              {this.state.articles.map((element)=>{
                return <div className = " col-md-4" key={element.url} >
                <NewsItem title={element.title?element.title:""} descreption={element.description?element.description:""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
                </div>

              })}   
            </div>
           
            <div className="container d-flex justify-contant-between ">
              <button disabled={this.state.page<=1} type="button" className="btn btn-primary" onClick= {this.handlePrevClick} >  &larr; Privious</button>
              <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)} type="button" className="ms-auto p-2 btn btn-primary" onClick= {this.handleNextClick} >Next &rarr;</button>

            </div>
         </div>
    )
  }
}

export default News
