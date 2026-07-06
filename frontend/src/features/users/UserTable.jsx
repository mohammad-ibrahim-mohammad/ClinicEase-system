import Spinner from "../../ui/Spinner";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import Pagination from "../../ui/Pagination";
import UserRow from "./UserRow";
import useUsers from "./useUsers";

function UserTable() {
  const { users, total, isLoading, isError } = useUsers();

  if (isLoading) return <Spinner />;

  if (isError) return <p>Could not load users</p>;

  if (!users?.length) return <p>There are no users yet</p>;

  return (
    <Menus>
      <Table columns="5fr 5fr 2.3fr 2fr 2fr 2fr 4rem">
        <Table.Header>
          <div>Name</div>
          <div>Email</div>
          <div>Phone</div>
          <div>Gender</div>
          <div>Age</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={users}
          render={(user, index) => (
            <UserRow user={user} key={user._id} index={index} />
          )}
        />

        <Table.Footer>
          <Pagination count={total} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default UserTable;
