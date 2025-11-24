import React from 'react'
import ReactPaginate from "react-paginate";

const Pagination = ({ info ,pageNumber,setPageNumber}) => {
    
  return <ReactPaginate 
  className="pagination justify-content-center gap-4 my-4"
  forcePage={pageNumber===1? 0 : pageNumber - 1}
  nextLabel="Next"
  previousLabel="Prev"
  nextclassName="btn btn-primary text-white"
  previousclassName="btn btn-primary"
  pageclassName="page-item text-white"
  pageLinkclassName="page-link"
  activeclassName="active"
  onPageChange={(data) =>{
    setPageNumber(data.selected + 1);
  }}
  pageCount={info?.pages} />;
    
  
};

export default Pagination;
