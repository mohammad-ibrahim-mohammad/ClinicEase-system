import styled from "styled-components";

import ReviewRow from "./ReviewRow";
import ReviewForm from "./ReviewForm";
import Modal from "../../ui/Modal";
import Spinner from "../../ui/Spinner";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import useReviews from "./useReviews";
import Pagination from "../../ui/Pagination";

const StyledReviewsTable = styled.div`
  display: flex;
  flex-direction: column;
`;
function ReviewTable() {
  const { reviews, isLoading, isError, total } = useReviews();
  if (isLoading) return <Spinner />;
  return (
    <>
      <Menus>
        <Table columns="1.4fr 2fr 2.4fr 1.4fr 0.7fr 3.2rem">
          <Table.Header>
            <div>Clinic</div>
            <div>User</div>
            <div>Rating</div>
            <div>Review</div>
            <div>Date</div>
          </Table.Header>

          <Table.Body
            data={reviews}
            render={(review) => <ReviewRow key={review._id} review={review} />}
          />
          <Table.Footer>
            <Pagination count={total} />
          </Table.Footer>
        </Table>
        <StyledReviewsTable>
          <Modal>
            <Modal.Open opens="addReview">
              <button>review</button>
            </Modal.Open>
            <Modal.Window name="addReview">
              <ReviewForm />
            </Modal.Window>
          </Modal>
        </StyledReviewsTable>
      </Menus>
    </>
  );
}

export default ReviewTable;
