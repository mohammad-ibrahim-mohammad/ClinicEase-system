import styled from "styled-components";
import { HiEye, HiPencil, HiTrash, HiUser } from "react-icons/hi2";

import Modal from "../../ui/Modal";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import Tag from "../../ui/Tag";
import ConfirmDelete from "../../ui/ConfirmDelete";

// import CreateUpdateUserForm from "./CreateUpdateUserForm";
import useDeleteUser from "./useDeleteUser";
import { useNavigate } from "react-router-dom";
import UserForm from "./UserForm";

const UserName = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  color: var(--color-grey-700);
`;

const Avatar = styled.div`
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  background: var(--color-brand-100);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-brand-700);
`;

const Email = styled.div`
  color: var(--color-grey-600);
`;

function UserRow({ user }) {
  const { _id: id, name, email, phone, gender, age } = user || {};

  const navigate = useNavigate();

  const { deleteUser, isDeleting } = useDeleteUser();

  return (
    <Table.Row>
      <UserName>
        <Avatar>
          <HiUser />
        </Avatar>

        <span>{name}</span>
      </UserName>

      <Email>{email}</Email>

      <div>{phone}</div>

      <div>{gender === "male" ? "Male" : "Female"}</div>

      <div>{age}</div>

      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={id} />

            <Menus.List id={id}>
              <Modal.Open opens="editUser">
                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="deleteUser">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>

              <Menus.Button
                icon={<HiEye />}
                onClick={() => navigate(`/dashboard/users/${id}`)}
              >
                See Details
              </Menus.Button>
            </Menus.List>
          </Menus.Menu>

          <Modal.Window name="editUser">
            <UserForm userToEdit={user} />
          </Modal.Window>

          <Modal.Window name="deleteUser">
            <ConfirmDelete
              resourceName="user"
              onConfirm={() => deleteUser(id)}
              disabled={isDeleting}
            />
          </Modal.Window>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default UserRow;
