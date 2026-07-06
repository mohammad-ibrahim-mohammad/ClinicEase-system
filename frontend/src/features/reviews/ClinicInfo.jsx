import { HiStar } from "react-icons/hi2";
import styled from "styled-components";

const Card = styled.div`
  background: var(--color-grey-0);
  border-radius: 2rem;
  padding: 2.4rem;
  border: 1px solid var(--color-grey-200);
`;
const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: var(--color-grey-800);
`;

const Header = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 2.4rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Image = styled.img`
  width: 18rem;
  height: 14rem;
  border-radius: 1.6rem;
  object-fit: cover;
`;

const Name = styled.h3`
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-grey-900);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Item = styled.div`
  background: var(--color-grey-50);
  padding: 1.2rem 1.6rem;
  border-radius: 1.2rem;
`;

const Label = styled.p`
  font-size: 1.2rem;
  color: var(--color-grey-500);
`;

const Value = styled.p`
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--color-grey-900);
`;

function ClinicInfo({ clinic }) {
  if (!clinic) return null;

  return (
    <Card>
      <Title>Clinic Information</Title>

      <Header>
        <Image
          src={`http://localhost:8000/img/clinics/${clinic.imageCover}`}
          alt={clinic.name}
        />

        <div>
          <Name>{clinic.name}</Name>
        </div>
      </Header>

      <Grid>
        <Item>
          <Label>Specialization</Label>
          <Value>{clinic.specialization}</Value>
        </Item>

        <Item>
          <Label>Average Rating</Label>

          <Value style={{ display: "flex", alignItems: "center" }}>
            {clinic.ratingsAverage}{" "}
            <span>
              <HiStar
                style={{ color: "var(--color-star)", marginLeft: "4px" }}
              />
            </span>
          </Value>
        </Item>

        <Item>
          <Label>Ratings Quantity</Label>
          <Value>{clinic.ratingsQuantity}</Value>
        </Item>

        <Item>
          <Label>Address</Label>
          <Value>{clinic.clinicAddress?.address}</Value>
        </Item>

        <Item>
          <Label>Description</Label>
          <Value>{clinic.clinicAddress?.description}</Value>
        </Item>
      </Grid>
    </Card>
  );
}

export default ClinicInfo;
