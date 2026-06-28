import React from "react";

const InputSearch = props => {
  let { searchInput, handleSearch } = props;

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Search based on only first name.."
          value={searchInput}
          onChange={handleSearch}
        />
      </div>
    </>
  );
};
export default InputSearch;
