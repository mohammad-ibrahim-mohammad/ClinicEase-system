import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { HiEye, HiPencil, HiTrash } from "react-icons/hi2";
import { format } from "date-fns";

import StartRating from "../../ui/StarRating";
import useDeleteReview from "./useDeleteReview";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Modal from "../../ui/Modal";
import ReviewForm from "./ReviewForm";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";

const ImageContainer = styled.div`
  height: 50px;
  width: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 2px solid var(--color-grey-200);
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const StyledUser = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
const StyledName = styled.span`
  font-weight: 700;
  color: var(--color-grey-700);
`;
const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const ImageContainerSequare = styled.div`
  height: 50px;
  width: 50px;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 8px; /* مربع مع حواف خفيفة */
  border: 2px solid var(--color-grey-200);
`;

const ImageSequare = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.2;
`;

const Name = styled.span`
  font-weight: 600;
  color: var(--color-grey-800);
`;

const Speciality = styled.span`
  font-size: 1.2rem;
  color: var(--color-grey-500);
`;
const DateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  color: var(--color-grey-600);
`;

const DateText = styled.span`
  font-size: 1.4rem;
  font-weight: 600; /* stronger emphasis */
  color: var(--color-grey-800);
`;

const TimeText = styled.span`
  font-size: 1.2rem;
  font-weight: 400;
  color: var(--color-grey-500);
`;
const Rating = styled.div`
  display: flex;
  gap: 1rem;
`;
const ReviewText = styled.div`
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: normal;

  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;
function ReviewRow({ review }) {
  const { deleteUserReview, isDeleting } = useDeleteReview();
  const navigate = useNavigate();

  return (
    <Table.Row>
      <div>
        <Container>
          <ImageContainerSequare>
            <ImageSequare
              src={`/img/clinics/${review?.clinic?.imageCover}`}
            />
          </ImageContainerSequare>

          <TextContainer>
            <Name>{review?.clinic?.name}</Name>
            <Speciality>{review?.clinic?.specialization}</Speciality>
          </TextContainer>
        </Container>
      </div>
      <StyledUser>
        <ImageContainer>
          <Image
            src={`/img/users/${review?.user?.photo}`}
          />
        </ImageContainer>
        <span>{review?.user?.name}</span>
      </StyledUser>
      <Rating>
        <StartRating rating={review?.rating} />
        <span>{review?.rating}/5</span>
      </Rating>
      <ReviewText>{review?.review}</ReviewText>
      <div>
        <DateWrapper>
          <DateText>
            {format(new Date(review?.updatedAt), "dd MMM yyyy")}
          </DateText>

          <TimeText>{format(new Date(review?.updatedAt), "HH:mm a")}</TimeText>
        </DateWrapper>
      </div>

      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={review?._id} />
          <Menus.List id={review?._id}>
            <Modal.Open opens="reviewForm">
              <Menus.Button icon={<HiPencil />} onClick={() => {}}>
                Edit
              </Menus.Button>
            </Modal.Open>
            <Modal.Open opens="ReviewDelete">
              <Menus.Button icon={<HiTrash />} onClick={() => {}}>
                Delete
              </Menus.Button>
            </Modal.Open>
            <Menus.Button
              onClick={() =>
                navigate(`/dashboard/reviews/${review?._id}`, {
                  state: review,
                })
              }
              icon={<HiEye />}
            >
              Details
            </Menus.Button>
          </Menus.List>
        </Menus.Menu>
        <Modal.Window name="reviewForm">
          <ReviewForm reviewToEdit={review} />
        </Modal.Window>
        <Modal.Window name="ReviewDelete">
          <ConfirmDelete
            disabled={isDeleting}
            onConfirm={() => deleteUserReview(review._id)}
            resourceName="review"
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}

export default ReviewRow;

// styled form for adding reviews
{
  /* <Menus>
  <StyledReviewsTable>
  {data?.map((review) => (
    <ReviewRow review={review} key={review._id} />
    ))}
    <Modal>
    <Modal.Open opens="addReview">
    <button>review</button>
    </Modal.Open>
    <Modal.Window name="addReview">
    <ReviewForm />
    </Modal.Window>
    </Modal>
    </StyledReviewsTable>
    </Menus>; */
}

// styled review
{
  /* <StyledReviewRow>
    <ReviewHeader>
    <StartRating rating={review.rating} />
    <UnderImage>
    <Text>
    <span
    style={{ color: "var(--color-grey-900)", fontWeight: "600" }}
    >
    {review.user.name}
    </span>
    <span
    style={{
      fontSize: "13px",
      color: "var(--color-grey-500)",
      fontWeight: "600",
      }}
      >
      {formatDistanceFromNow(review.updatedAt)}
      </span>
      </Text>
      <ImageContainer>
      <Image src={review.user.photo} />
      </ImageContainer>
      </UnderImage>
      </ReviewHeader>
      <Review>
      <P>{review.review}</P>
      </Review>
      
      <Menus.Menu>
            <Menus.Toggle id={review._id} />
            <Menus.List id={review._id}>
            <Modal>
            <Modal.Open opens="reviewForm">
            <Menus.Button icon={<HiPencil />} onClick={() => {}}>
            Edit
            </Menus.Button>
            </Modal.Open>
            <Modal.Open opens="ReviewDelete">
            <Menus.Button icon={<HiTrash />} onClick={() => {}}>
            Delete
            </Menus.Button>
            </Modal.Open>
            
            <Modal.Window name="reviewForm">
            <ReviewForm reviewToEdit={review} />
            </Modal.Window>
            <Modal.Window name="ReviewDelete">
            <ConfirmDelete
            disabled={isDeleting}
            onConfirm={() => deleteUserReview(review._id)}
            resourceName="review"
            />
            </Modal.Window>
            </Modal>
            </Menus.List>
            </Menus.Menu>
            </StyledReviewRow>
            </div> */
}

// const StyledReviewRow = styled.div`
//   background-color: var(--color-grey-0);
//   padding: 20px 40px;
// `;
// const Review = styled.div`
//   max-width: 100%;
// `;
// const ReviewHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 0px 24px;
// `;
// const ImageContainer = styled.div`
//   height: 50px;
//   width: 50px;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   overflow: hidden;
//   border: 2px solid var(--color-grey-200);
// `;
// const Image = styled.img`
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
// `;
// const Text = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 0px;
//   align-items: end;
// `;
// const UnderImage = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 16px;
// `;
// const P = styled.p`
//   width: 100%;
//   padding: 0 60px;
// `;
