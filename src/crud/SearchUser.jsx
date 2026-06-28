import React, { useEffect, useState } from "react";
import InputSearch from "./InputSearch";
import axios from "../axios"; //? imported baseURL
import DisplaySearch from "./DisplaySearch";

const SearchUser = () => {
  let [searchInput, setSearchInput] = useState("");
  let [debouncedSearch, setDebouncedSearch] = useState("");
  let [allUser, setAllUser] = useState([]);

  let handleSearch = event => {
    setSearchInput(event.target.value);
  };

  let getApi = async () => {
    let { data } = await axios.get("/user");
    setAllUser(data);
  };

  //! based on Search filtering data(finding based on any letter of firstname)
  let filterval = allUser.filter(val => {
    // console.log("filter",val);//obj
    if (debouncedSearch === "") {
      //*not searching any thing
      return val; //?if we donot search anything display all data on UI
    } else if (
      val.firstName.toLowerCase().includes(debouncedSearch.toLowerCase())
    ) {
      return val;
    }
    return false;
  });

  let display = filterval.map(val => {
    return <DisplaySearch {...val} key={val.id} />;
  });

  useEffect(() => {
    try {
      getApi();
    } catch (e) {
      console.log(e);
    }
  }, []);

  useEffect(() => {
    let timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchInput]);

  return (
    <>
      <section className="pageSection searchSection">
        <InputSearch searchInput={searchInput} handleSearch={handleSearch} />
        <div className="searchResults">
          {allUser === null ? "loading" : display}
        </div>
      </section>
    </>
  );
};

export default SearchUser;
