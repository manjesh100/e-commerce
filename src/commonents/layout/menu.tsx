import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../src/store/store";
import { fetchCategoriesList } from "../../store/features/categoriesSlice";

export default function Menu() {
  const dispatch = useDispatch();
  const { categoriesList, isLoading, isError} = useSelector(
    (state: RootState) => state.categoriesSlice
  );

  useEffect(() => {
    dispatch(fetchCategoriesList());
  });
  //console.log(isError);
  //console.log(categoriesList);
   
  return (
    <>
      <nav id="navigation" className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#responsive-nav"
            aria-controls="responsive-nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="responsive-nav">
            <ul className="navbar-nav me-auto container-fluid">
             
                {categoriesList?.slice(0, 15)?.map((categoriesListObject, index)=>{ 
              return( 
              <li key={index} className="nav-item active">
                <a className="nav-link fw-bold" href="#">
                  {categoriesListObject?.name}
                </a>
              </li>)             
            })} 
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
