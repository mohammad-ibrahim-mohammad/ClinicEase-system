import { useParams } from "react-router-dom";
import styled from "styled-components";
import useReview from "./useReview";
import UserInfo from "./UserInfo";
import ClinicInfo from "./ClinicInfo";
import { HiStar } from "react-icons/hi2";
import Spinner from "../../ui/Spinner";

const Container = styled.div`
  min-height: 100vh;
  background-color: var(--color-grey-50);
  padding: 2.4rem;
`;

const Wrapper = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border-radius: 2rem;
  padding: 2.4rem;
  border: 1px solid var(--color-grey-200);
`;

const HeaderTitle = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--color-grey-800);
`;

const SmallText = styled.p`
  font-size: 1.4rem;
  color: var(--color-grey-500);
  margin-top: 0.8rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2.4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-grey-800);
  margin-bottom: 2rem;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 2rem;
`;

const RatingText = styled.span`
  font-size: 2rem;
  font-weight: 600;
`;

const ReviewBox = styled.div`
  background: var(--color-grey-100);
  border-radius: 1.2rem;
  padding: 1.6rem;
`;

const ReviewText = styled.p`
  font-size: 1.6rem;
  line-height: 1.8;
  color: var(--color-grey-700);
`;

function ReviewDetails() {
  const { reviewId } = useParams();

  const { review, isLoading } = useReview(reviewId);

  if (isLoading) return <Spinner />;
  if (!review) return <p>No review found</p>;

  return (
    <Container>
      <Wrapper>
        <Grid>
          {/* Review Card */}
          <Card>
            <SectionTitle>
              Created at{" "}
              {review?.createdAt
                ? new Date(review.createdAt).toLocaleDateString()
                : "-"}
            </SectionTitle>
            <RatingContainer>
              <HiStar
                style={{
                  color: "var(--color-star)",
                  marginLeft: "4px",
                  fontSize: "24px",
                }}
              />
              <RatingText>{review?.rating ?? 0}/5</RatingText>
            </RatingContainer>

            <ReviewBox>
              <ReviewText>{review?.review ?? "No review"}</ReviewText>
            </ReviewBox>
          </Card>

          {/* User Card */}

          <UserInfo user={review?.user} />
        </Grid>

        <ClinicInfo clinic={review?.clinic} />
      </Wrapper>
     
    </Container>
  );
}
export default ReviewDetails;
