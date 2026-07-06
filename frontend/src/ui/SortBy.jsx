import { useSearchParams } from "react-router-dom";
import Select from "./Select";

function SortBy({ options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  function handleChange(e) {
    searchParams.set("sortBy", e.target.value);
    setSearchParams(searchParams);
  }
  const filterValue = searchParams?.get("sortBy") || "";
  return (
    <Select
      value={filterValue}
      onChange={handleChange}
      options={options}
    ></Select>
  );
}

export default SortBy;
