import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

function ReviewsTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="rating"
        options={[
          { value: "all", label: "All" },
          { value: "5", label: "5 Stars" },
          { value: "4", label: "4 Stars" },
          { value: "3", label: "3 Stars" },
          { value: "2", label: "2 Stars" },
          { value: "1", label: "1 Star" },
        ]}
      />
      <SortBy
        options={[
          {
            value: "createdAt-desc",
            label: "Newest reviews",
          },
          {
            value: "createdAt-asc",
            label: "Oldest reviews",
          },
          {
            value: "rating-desc",
            label: "Highest rating",
          },
          {
            value: "rating-asc",
            label: "Lowest rating",
          },
        ]}
      />
    </TableOperations>
  );
}

export default ReviewsTableOperations;
