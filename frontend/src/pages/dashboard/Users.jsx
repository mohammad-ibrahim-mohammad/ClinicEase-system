import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  HiOutlineUsers,
  HiOutlineMagnifyingGlass,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineLockClosed,
  HiOutlineLockOpen,
  HiOutlineUserCircle,
  HiOutlineShieldCheck,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineNoSymbol,
  HiOutlineCheckCircle,
  HiOutlineUserGroup,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";
import useUsers from "../../features/users/useUsers";
import useDeleteUser from "../../features/users/useDeleteUser";
import {
  blockUser as blockUserApi,
  unblockUser as unblockUserApi,
} from "../../services/apiUsers";
import Spinner from "../../ui/Spinner";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Button from "../../ui/Button";
import Heading from "../../ui/Heading";

/* ── Animations ── */
const fadeUp = keyframes`
  from { opacity:0; transform:translateY(14px); }
  to   { opacity:1; transform:translateY(0); }
`;

/* ── Page ── */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.4s ease both;
`;

/* ── Banner ── */
const Banner = styled.div`
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  border-radius: 20px;
  padding: 2.8rem 3.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    width: 260px; height: 260px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
    top: -70px; left: -70px;
    pointer-events: none;
  }
  &::after {
    content: "";
    position: absolute;
    width: 180px; height: 180px;
    border-radius: 50%;
    background: rgba(255,255,255,0.04);
    bottom: -50px; right: 200px;
    pointer-events: none;
  }
`;

const BannerLeft = styled.div``;

const BannerTitle = styled.h1`
  color: #fff;
  font-size: 2.4rem;
  font-weight: 900;
  margin: 0 0 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  svg { width: 2.6rem; height: 2.6rem; }
`;

const BannerSub = styled.p`
  color: rgba(255,255,255,0.75);
  font-size: 1.4rem;
  margin: 0;
`;

const BannerStats = styled.div`
  display: flex;
  gap: 1.4rem;
  flex-wrap: wrap;
`;

const BannerStat = styled.div`
  background: rgba(255,255,255,0.14);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 14px;
  padding: 1.2rem 2rem;
  text-align: center;
  backdrop-filter: blur(4px);
  min-width: 9rem;
`;

const StatNum = styled.div`
  font-size: 2.6rem;
  font-weight: 900;
  color: #fff;
  line-height: 1;
`;

const StatLabel = styled.div`
  font-size: 1.2rem;
  color: rgba(255,255,255,0.75);
  margin-top: 0.4rem;
  font-weight: 500;
`;

/* ── Toolbar ── */
const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  flex-wrap: wrap;
`;

const SearchBox = styled.form`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: var(--color-grey-0);
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  padding: 0.9rem 1.4rem;
  flex: 1;
  min-width: 220px;
  transition: border-color 0.2s;
  &:focus-within {
    border-color: #7c3aed;
    box-shadow: 0 0 0 3px rgba(124,58,237,0.1);
  }
  svg { color: var(--color-grey-400); flex-shrink: 0; width: 1.8rem; height: 1.8rem; }
  input {
    border: none; outline: none; background: transparent;
    font-size: 1.4rem; color: var(--color-grey-700); width: 100%; font-family: inherit;
    &::placeholder { color: var(--color-grey-400); }
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: 0.5rem;
  background: var(--color-grey-100);
  border-radius: 12px;
  padding: 0.4rem;
`;

const Tab = styled.button`
  padding: 0.7rem 1.6rem;
  border-radius: 8px;
  border: none;
  font-size: 1.3rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s;
  background: ${({ $active }) => ($active ? "var(--color-grey-0)" : "transparent")};
  color: ${({ $active }) => ($active ? "#7c3aed" : "var(--color-grey-500)")};
  box-shadow: ${({ $active }) => ($active ? "0 1px 4px rgba(0,0,0,.08)" : "none")};
  &:hover { color: #7c3aed; }
`;

/* ── Card / Table ── */
const Card = styled.div`
  background: var(--color-grey-0);
  border-radius: 20px;
  border: 1px solid var(--color-grey-100);
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
`;

const TableWrap = styled.div`
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  padding: 1.4rem 1.8rem;
  text-align: right;
  font-size: 1.15rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-grey-400);
  background: var(--color-grey-50);
  white-space: nowrap;
  border-bottom: 1.5px solid var(--color-grey-100);
`;

const Tr = styled.tr`
  border-bottom: 1px solid var(--color-grey-100);
  transition: background 0.15s;
  &:last-child { border-bottom: none; }
  &:hover { background: var(--color-grey-50); }
`;

const Td = styled.td`
  padding: 1.4rem 1.8rem;
  font-size: 1.4rem;
  color: var(--color-grey-700);
  vertical-align: middle;
  white-space: nowrap;
`;

/* ── User cell ── */
const UserCell = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const AvatarImg = styled.img`
  width: 4.2rem; height: 4.2rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 2px solid var(--color-grey-100);
`;

const AvatarFallback = styled.div`
  width: 4.2rem; height: 4.2rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #ede9fe, #ddd6fe);
  display: flex; align-items: center; justify-content: center;
  color: #7c3aed; flex-shrink: 0;
  svg { width: 2.2rem; height: 2.2rem; }
`;

const UserName = styled.div`
  font-weight: 700;
  font-size: 1.45rem;
  color: var(--color-grey-800);
`;

const UserEmail = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  margin-top: 0.15rem;
`;

/* ── Badges ── */
const RoleBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-size: 1.2rem;
  font-weight: 700;
  background: ${({ $role }) =>
    $role === "admin" ? "#fef3c7" : $role === "doctor" ? "#dbeafe" : "#ede9fe"};
  color: ${({ $role }) =>
    $role === "admin" ? "#d97706" : $role === "doctor" ? "#1d4ed8" : "#7c3aed"};
  svg { width: 1.4rem; height: 1.4rem; }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-size: 1.2rem;
  font-weight: 700;
  background: ${({ $active }) => ($active ? "#dcfce7" : "#fee2e2")};
  color: ${({ $active }) => ($active ? "#16a34a" : "#dc2626")};
  svg { width: 1.4rem; height: 1.4rem; }
`;

/* ── Action buttons ── */
const Actions = styled.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
`;

const ActionBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.4rem; height: 3.4rem;
  border-radius: 9px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.18s;
  background: ${({ $variant }) =>
    $variant === "danger" ? "#fee2e2"
    : $variant === "warn"  ? "#fef3c7"
    : $variant === "success" ? "#dcfce7"
    : "var(--color-grey-100)"};
  color: ${({ $variant }) =>
    $variant === "danger" ? "#dc2626"
    : $variant === "warn"  ? "#d97706"
    : $variant === "success" ? "#16a34a"
    : "var(--color-grey-600)"};
  svg { width: 1.7rem; height: 1.7rem; }
  &:hover { filter: brightness(0.9); transform: scale(1.08); }
  &:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }
`;

const StyledConfirmAction = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  & p { color: var(--color-grey-500); margin-bottom: 1.2rem; }
  & div { display: flex; justify-content: flex-end; gap: 1.2rem; }
`;

function ConfirmAction({ title, message, confirmLabel = "تأكيد", onConfirm, disabled, onCloseModal }) {
  return (
    <StyledConfirmAction>
      <Heading as="h3">{title}</Heading>
      <p>{message}</p>
      <div>
        <Button variation="secondary" disabled={disabled} onClick={onCloseModal}>إلغاء</Button>
        <Button variation="danger" disabled={disabled} onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </StyledConfirmAction>
  );
}

/* ── Empty ── */
const EmptyState = styled.div`
  text-align: center;
  padding: 6rem 2rem;
  color: var(--color-grey-400);
  svg { width: 5rem; height: 5rem; margin-bottom: 1.4rem; opacity: 0.4; display: block; margin-inline: auto; }
  p { font-size: 1.5rem; margin: 0; }
`;

/* ── Pagination ── */
const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem 1.8rem;
  border-top: 1.5px solid var(--color-grey-100);
  gap: 1rem;
  flex-wrap: wrap;
`;

const PaginationInfo = styled.span`
  font-size: 1.35rem;
  color: var(--color-grey-500);
`;

const PaginationBtns = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const PageBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.6rem; height: 3.6rem;
  border-radius: 9px;
  border: 1.5px solid ${({ $active }) => ($active ? "#7c3aed" : "var(--color-grey-200)")};
  background: ${({ $active }) => ($active ? "#7c3aed" : "var(--color-grey-0)")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--color-grey-600)")};
  font-size: 1.3rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;
  &:hover:not(:disabled) { border-color: #7c3aed; color: #7c3aed; background: var(--color-grey-0); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

/* ─────────────────────────────────────
   Role label helper
───────────────────────────────────── */
const ROLE_AR = { admin: "مشرف", doctor: "طبيب", user: "مستخدم" };

/* ─────────────────────────────────────
   Single user row
───────────────────────────────────── */
function UserRowItem({ user }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { deleteUser, isLoading: isDeleting } = useDeleteUser();

  const { mutate: blockUser, isLoading: isBlocking } = useMutation({
    mutationFn: () => blockUserApi(user._id),
    onSuccess: () => {
      toast.success("تم حظر المستخدم");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "حدث خطأ"),
  });

  const { mutate: unblockUser, isLoading: isUnblocking } = useMutation({
    mutationFn: () => unblockUserApi(user._id),
    onSuccess: () => {
      toast.success("تم رفع الحظر");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "حدث خطأ"),
  });

  const isActive = user.active !== false;
  const isBusy = isDeleting || isBlocking || isUnblocking;
  const photoSrc = user.photo && user.photo !== "default.jpg" ? `/img/users/${user.photo}` : null;

  return (
    <Modal>
      <Tr>
        <Td>
          <UserCell>
            {photoSrc ? (
              <AvatarImg src={photoSrc} alt={user.name} />
            ) : (
              <AvatarFallback><HiOutlineUserCircle /></AvatarFallback>
            )}
            <div>
              <UserName>{user.name}</UserName>
              <UserEmail>{user.email}</UserEmail>
            </div>
          </UserCell>
        </Td>

        <Td dir="ltr" style={{ textAlign: "right" }}>{user.phone || "—"}</Td>

        <Td>
          <RoleBadge $role={user.role}>
            {user.role === "admin" && <HiOutlineShieldCheck />}
            {ROLE_AR[user.role] || user.role}
          </RoleBadge>
        </Td>

        <Td>
          <StatusBadge $active={isActive}>
            {isActive ? <HiOutlineCheckCircle /> : <HiOutlineNoSymbol />}
            {isActive ? "نشط" : "محظور"}
          </StatusBadge>
        </Td>

        <Td>
          <Actions>
            <ActionBtn title="عرض التفاصيل" onClick={() => navigate(`/dashboard/users/${user._id}`)}>
              <HiOutlineEye />
            </ActionBtn>

            {isActive ? (
              <Modal.Open opens="block">
                <ActionBtn $variant="warn" title="حظر المستخدم" disabled={isBusy}>
                  <HiOutlineLockClosed />
                </ActionBtn>
              </Modal.Open>
            ) : (
              <Modal.Open opens="unblock">
                <ActionBtn $variant="success" title="رفع الحظر" disabled={isBusy}>
                  <HiOutlineLockOpen />
                </ActionBtn>
              </Modal.Open>
            )}

            <Modal.Open opens="delete">
              <ActionBtn $variant="danger" title="حذف المستخدم" disabled={isBusy}>
                <HiOutlineTrash />
              </ActionBtn>
            </Modal.Open>
          </Actions>
        </Td>
      </Tr>

      <Modal.Window name="delete">
        <ConfirmDelete
          resourceName={user.name}
          onConfirm={() => deleteUser(user._id)}
          disabled={isDeleting}
        />
      </Modal.Window>
      <Modal.Window name="block">
        <ConfirmAction
          title="حظر المستخدم"
          message={`سيفقد "${user.name}" الوصول إلى المنصة. هل أنت متأكد؟`}
          confirmLabel="حظر"
          onConfirm={() => blockUser()}
          disabled={isBlocking}
        />
      </Modal.Window>
      <Modal.Window name="unblock">
        <ConfirmAction
          title="رفع الحظر"
          message={`هل تريد استعادة وصول "${user.name}" إلى المنصة؟`}
          confirmLabel="رفع الحظر"
          onConfirm={() => unblockUser()}
          disabled={isUnblocking}
        />
      </Modal.Window>
    </Modal>
  );
}

/* ─────────────────────────────────────
   Main page
───────────────────────────────────── */
const PAGE_SIZE = 10;

const TABS = [
  { value: "all",    label: "الكل" },
  { value: "user",   label: "المستخدمون" },
  { value: "doctor", label: "الأطباء" },
  { value: "admin",  label: "المشرفون" },
];

function Users() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchDraft, setSearchDraft] = useState(searchParams.get("search") || "");

  const { users, total, isLoading, isError, page, role } = useUsers();

  const totalPages = Math.ceil(total / PAGE_SIZE);

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== "page") next.delete("page");
    setSearchParams(next);
  }

  function handleSearch(e) {
    e.preventDefault();
    setParam("search", searchDraft.trim());
  }

  function goToPage(p) {
    const next = new URLSearchParams(searchParams);
    next.set("page", p);
    setSearchParams(next);
  }

  const activeRole   = role || "all";
  const activeCount  = users.filter((u) => u.active !== false).length;
  const blockedCount = users.filter((u) => u.active === false).length;
  const doctorCount  = users.filter((u) => u.role === "doctor").length;

  return (
    <Page>
      {/* ── Banner ── */}
      <Banner>
        <BannerLeft>
          <BannerTitle>
            <HiOutlineUsers />
            إدارة المستخدمين
          </BannerTitle>
          <BannerSub>عرض وإدارة جميع المستخدمين المسجلين في المنصة</BannerSub>
        </BannerLeft>

        <BannerStats>
          <BannerStat>
            <StatNum>{total ?? "…"}</StatNum>
            <StatLabel>الإجمالي</StatLabel>
          </BannerStat>
          <BannerStat>
            <StatNum>{activeCount}</StatNum>
            <StatLabel>نشطون</StatLabel>
          </BannerStat>
          <BannerStat>
            <StatNum>{doctorCount}</StatNum>
            <StatLabel>أطباء</StatLabel>
          </BannerStat>
          <BannerStat>
            <StatNum>{blockedCount}</StatNum>
            <StatLabel>محظورون</StatLabel>
          </BannerStat>
        </BannerStats>
      </Banner>

      {/* ── Toolbar ── */}
      <Toolbar>
        <SearchBox onSubmit={handleSearch}>
          <HiOutlineMagnifyingGlass />
          <input
            type="text"
            placeholder="البحث بالاسم أو البريد الإلكتروني…"
            value={searchDraft}
            onChange={(e) => setSearchDraft(e.target.value)}
          />
        </SearchBox>

        <Tabs>
          {TABS.map(({ value, label }) => (
            <Tab
              key={value}
              $active={activeRole === value}
              onClick={() => {
                setSearchDraft("");
                setParam("role", value === "all" ? "" : value);
              }}
            >
              {label}
            </Tab>
          ))}
        </Tabs>
      </Toolbar>

      {/* ── Table ── */}
      <Card>
        {isLoading ? (
          <div style={{ padding: "5rem", textAlign: "center" }}><Spinner /></div>
        ) : isError ? (
          <EmptyState>
            <HiOutlineUserGroup />
            <p>تعذّر تحميل المستخدمين، يرجى المحاولة مجدداً.</p>
          </EmptyState>
        ) : users.length === 0 ? (
          <EmptyState>
            <HiOutlineUsers />
            <p>لا يوجد مستخدمون مطابقون.</p>
          </EmptyState>
        ) : (
          <TableWrap>
            <StyledTable>
              <thead>
                <tr>
                  <Th>المستخدم</Th>
                  <Th>الهاتف</Th>
                  <Th>الدور</Th>
                  <Th>الحالة</Th>
                  <Th>الإجراءات</Th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <UserRowItem key={user._id} user={user} />
                ))}
              </tbody>
            </StyledTable>
          </TableWrap>
        )}

        {/* ── Pagination ── */}
        {!isLoading && !isError && totalPages > 1 && (
          <Pagination>
            <PaginationInfo>
              عرض {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} من {total} مستخدم
            </PaginationInfo>
            <PaginationBtns>
              <PageBtn onClick={() => goToPage(page - 1)} disabled={page <= 1} title="الصفحة السابقة">
                <HiChevronRight />
              </PageBtn>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .reduce((acc, p, i, arr) => {
                  if (i > 0 && p - arr[i - 1] > 1)
                    acc.push(
                      <span key={`d-${p}`} style={{ padding: "0 .4rem", color: "var(--color-grey-400)", lineHeight: "3.6rem" }}>…</span>
                    );
                  acc.push(
                    <PageBtn key={p} $active={p === page} onClick={() => goToPage(p)}>{p}</PageBtn>
                  );
                  return acc;
                }, [])}

              <PageBtn onClick={() => goToPage(page + 1)} disabled={page >= totalPages} title="الصفحة التالية">
                <HiChevronLeft />
              </PageBtn>
            </PaginationBtns>
          </Pagination>
        )}
      </Card>
    </Page>
  );
}

export default Users;
