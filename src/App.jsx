import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [products,setProducts] = useState([])
  const [page,setPage] = useState(1)
  const [totalPage,setTotalPage] = useState(0);

const pagesPerGroup = 5;

const currentGroup = Math.ceil(page / pagesPerGroup);
const startPage = (currentGroup - 1) * pagesPerGroup + 1;
const endPage = Math.min(startPage + pagesPerGroup - 1, totalPage);

const pageNumbers = [];
for (let i = startPage; i <= endPage; i++) {
  pageNumbers.push(i);
}

  const fetchProduct = async() => {
    const res = await fetch(`https://dummyjson.com/products?limit=10&skip=${page*10-10}`);
    const data = await res.json();
    // console.log(data)
      console.log(data.total)
      if(data&&data.products){
        setProducts(data.products);
        setTotalPage(Math.ceil(data.total / 10))
      }
  }
   // console.log(products)

   
   
   useEffect(()=>{
     fetchProduct()
    },[page])


    const setPagination = (selectedPage) =>{

      if(selectedPage > 0&&
        selectedPage <=totalPage&&
        selectedPage !== page
      ){
        setPage(selectedPage)
      }

    }
    
    return (
    <>
      {products&&(
        <div className='products'>
          {products.map((pro)=>{
            return (
              <span className='products__single' key={pro.id}>
                <img src={pro.thumbnail} alt={pro.title} />
                <span>{pro.title}</span>
              </span>
            )
          })}
        </div>
      )}

  {products.length > 0 && (
  <div className="pagination">

    <span
      className={startPage > 1 ? "" : "pagination_disable"}
      onClick={() => setPagination(startPage - 1)}
    >
      ◀
    </span>

    {pageNumbers.map((num) => (
      <span
        key={num}
        className={page === num ? "pagination_selected" : ""}
        onClick={() => setPagination(num)}
      >
        {num}
      </span>
    ))}

    <span
      className={endPage < totalPage ? "" : "pagination_disable"}
      onClick={() => setPagination(endPage + 1)}
    >
      ▶
    </span>

  </div>
)}
    </>
  )
}

export default App
