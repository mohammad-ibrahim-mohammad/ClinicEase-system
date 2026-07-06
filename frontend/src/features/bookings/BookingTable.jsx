import BookingRow from "./BookingRow";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import useBookings from "./useBookings";
import Spinner from "../../ui/Spinner";
import Pagination from "../../ui/Pagination";
import Empty from "../../ui/Empty";

function BookingTable() {
  const { bookings = [], isLoading, total, results } = useBookings();

  if (isLoading) return <Spinner />;
  if (!bookings.length) return <Empty resource="حجوزات" />;

  return (
    <Menus>
      <Table columns="1.6fr 2fr 2.4fr 1.4fr 0.8fr 3.2rem">
        <Table.Header>
          <div>العيادة</div>
          <div>المريض</div>
          <div>الموعد</div>
          <div>الحالة</div>
          <div>السعر</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={bookings}
          render={(booking) => (
            <BookingRow key={booking._id} booking={booking} />
          )}
        />

        <Table.Footer>
          <Pagination count={total} results={results} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default BookingTable;
