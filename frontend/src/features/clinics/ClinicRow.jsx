import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { HiPencil, HiTrash, HiEye } from "react-icons/hi2";
import { HiStar } from "react-icons/hi";

import Modal from "../../ui/Modal";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import ConfirmDelete from "../../ui/ConfirmDelete";
import useDeleteClinic from "./useDeleteClinic";

const Img = styled.img`
  width: 5.6rem;
  height: 5.6rem;
  border-radius: 14px;
  object-fit: cover;
  object-position: center;
  background: var(--color-grey-100);
  flex-shrink: 0;
`;

const ImgPlaceholder = styled.div`
  width: 5.6rem;
  height: 5.6rem;
  border-radius: 14px;
  background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.2rem;
  flex-shrink: 0;
`;

const NameCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const ClinicName = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 22rem;
`;

const SpecBadge = styled.span`
  display: inline-block;
  padding: 0.3rem 1rem;
  background: #eef2ff;
  color: #4f46e5;
  font-size: 1.15rem;
  font-weight: 600;
  border-radius: 999px;
  width: fit-content;
`;

const RatingCell = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-grey-800);
  svg {
    color: #f59e0b;
    width: 1.6rem;
    height: 1.6rem;
  }
`;

const FeeCell = styled.div`
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-grey-800);
  span {
    font-size: 1.15rem;
    font-weight: 500;
    color: var(--color-grey-500);
    margin-right: 0.3rem;
  }
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  font-size: 1.25rem;
  font-weight: 700;
  background: ${({ $open }) => ($open ? "#dcfce7" : "#f1f5f9")};
  color: ${({ $open }) => ($open ? "#16a34a" : "#64748b")};

  &::before {
    content: "";
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: ${({ $open }) => ($open ? "#16a34a" : "#94a3b8")};
  }
`;

function ClinicRow({ clinic }) {
  const navigate = useNavigate();
  const {
    id,
    consultationFee,
    imageCover,
    name,
    specialization,
    isAvailable,
    ratingsAverage,
  } = clinic || {};

  const { deleteOneClinic, isDeleting } = useDeleteClinic();

  return (
    <Table.Row>
      {imageCover ? (
        <Img
          src={`/img/clinics/${imageCover}`}
          alt={name}
        />
      ) : (
        <ImgPlaceholder>🏥</ImgPlaceholder>
      )}

      <NameCell>
        <ClinicName>{name}</ClinicName>
        {specialization && <SpecBadge>{specialization}</SpecBadge>}
      </NameCell>

      <RatingCell>
        <HiStar />
        {ratingsAverage ?? "—"}
      </RatingCell>

      <FeeCell>
        {consultationFee ?? "—"}
        <span>ج.م</span>
      </FeeCell>

      <StatusBadge $open={isAvailable}>
        {isAvailable ? "متاح" : "مغلق"}
      </StatusBadge>

      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={id} />
          <Menus.List id={id}>
            <Menus.Button
              icon={<HiEye />}
              onClick={() => navigate(`/dashboard/clinics/${id}`)}
            >
              عرض التفاصيل
            </Menus.Button>
            <Menus.Button
              icon={<HiPencil />}
              onClick={() => navigate(`/dashboard/clinics/${id}/edit`)}
            >
              تعديل
            </Menus.Button>
            <Modal.Open opens="deleteClinic">
              <Menus.Button icon={<HiTrash />}>حذف</Menus.Button>
            </Modal.Open>
          </Menus.List>
        </Menus.Menu>

        <Modal.Window name="deleteClinic">
          <ConfirmDelete
            resourceName="العيادة"
            onConfirm={() => deleteOneClinic(id)}
            disabled={isDeleting}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}

export default ClinicRow;
