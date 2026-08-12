import { useEffect, useState } from "react";
import api from "../../api/api";

import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";
import SearchBar from "../../components/user/SearchBar";
import FilterBar from "../../components/user/FilterBar";
import ProviderCard from "../../components/user/ProviderCard";


function SearchServices() {


    const [providers, setProviders] = useState([]);

    const [filteredProviders, setFilteredProviders] = useState([]);

    const [searchText, setSearchText] = useState("");

    const [loading, setLoading] = useState(true);



    // Fetch professionals from backend

    const fetchProfessionals = async () => {

        try {

            const response = await api.get(
                "/professionals/"
            );


            setProviders(response.data);

            setFilteredProviders(response.data);


        } catch (error) {

            console.error(
                "Error fetching professionals:",
                error
            );

        } finally {

            setLoading(false);

        }

    };



    useEffect(() => {

        fetchProfessionals();

    }, []);





    // Search filtering

    useEffect(() => {


        const keyword = searchText.toLowerCase();



        const result = providers.filter(
            (provider) => {


                return (

                    provider.full_name
                        ?.toLowerCase()
                        .includes(keyword)


                    ||

                    provider.specialization
                        ?.toLowerCase()
                        .includes(keyword)


                    ||

                    provider.location
                        ?.toLowerCase()
                        .includes(keyword)

                );


            }
        );



        setFilteredProviders(result);



    }, [searchText, providers]);







    if (loading) {


        return (

            <div className="dashboard">


                <Sidebar />


                <div className="main-content">


                    <Topbar />


                    <div
                        style={{
                            color: "white",
                            padding: "40px",
                        }}
                    >

                        Loading Professionals...

                    </div>


                </div>


            </div>

        );

    }







    return (


        <div className="dashboard">


            <Sidebar />



            <div className="main-content">


                <Topbar />



                <div className="search-page">



                    <div className="search-header">


                        <h1>
                            Find Healthcare Professionals
                        </h1>



                        <p>
                            Search by name, specialization or location.
                        </p>


                    </div>





                    <SearchBar

                        value={searchText}

                        onChange={setSearchText}

                    />





                    <FilterBar />





                    <div className="providers-grid">



                        {
                            filteredProviders.length > 0 ? (


                                filteredProviders.map(
                                    (provider) => (


                                        <ProviderCard

                                            key={provider.id}

                                            provider={provider}

                                        />


                                    )

                                )


                            ) : (


                                <h3

                                    style={{
                                        color:"#777",
                                        textAlign:"center",
                                        width:"100%",
                                    }}

                                >

                                    No professionals found.


                                </h3>


                            )
                        }



                    </div>




                </div>



            </div>



        </div>


    );


}



export default SearchServices;