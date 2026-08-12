import "./SearchBar.css";
import { Search } from "lucide-react";


function SearchBar({value,onChange}){


    return(

        <div className="search-bar-container">

            <Search size={20}/>


            <input

                type="text"

                placeholder="Search professionals..."

                value={value}

                onChange={(e)=>
                    onChange(e.target.value)
                }

            />


        </div>

    );

}


export default SearchBar;