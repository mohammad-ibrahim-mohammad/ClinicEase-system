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

const UserHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2.4rem;
`;

const Avatar = styled.img`
  width: 9rem;
  height: 9rem;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-grey-200);
`;

const Name = styled.h3`
  font-size: 2rem;
  font-weight: 600;
`;

const Role = styled.p`
  font-size: 1.4rem;
  color: var(--color-grey-500);
  text-transform: capitalize;
`;

const InfoGrid = styled.div`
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

function UserInfo({ user }) {
  if (!user) return null;

  return (
    <Card>
      <Title>User Information</Title>

      <UserHeader>
        <Avatar
          src={`http://localhost:8000/img/users/${user.photo}`}
          alt={user.name}
        />

        <div>
          <Name>{user.name}</Name>
          <Role>{user.gender}</Role>
        </div>
      </UserHeader>

      <InfoGrid>
        <Item>
          <Label>Email</Label>
          <Value>{user.email}</Value>
        </Item>

        <Item>
          <Label>Phone</Label>
          <Value>{user.phone}</Value>
        </Item>

        <Item>
          <Label>Gender</Label>
          <Value>{user.gender}</Value>
        </Item>

        <Item>
          <Label>Age</Label>
          <Value>{user.age}</Value>
        </Item>
      </InfoGrid>
    </Card>
  );
}

export default UserInfo;
