import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineFunnel,
  HiOutlineArrowsUpDown,
  HiXMark,
} from "react-icons/hi2";

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

const SearchWrap = styled.div`
  position: relative;
  flex: 1;
  min-width: 22rem;
  max-width: 36rem;
`;

const SearchIcon = styled.span`
  position: absolute;
  top: 50%;
  right: 1.3rem;
  transform: translateY(-50%);
  display: flex;
  pointer-events: none;
  svg {
    width: 1.7rem;
    height: 1.7rem;
    color: var(--color-grey-400);
  }
`;

const ClearBtn = styled.button`
  position: absolute;
  top: 50%;
  left: 1rem;
  transform: translateY(-50%);
  display: flex;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.2rem;
  border-radius: 50%;
  color: var(--color-grey-400);
  transition: color 0.15s;
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
  &:hover { color: var(--color-grey-700); }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 3.8rem 1rem 1.4rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 1.4rem;
  font-family: inherit;
  color: var(--color-grey-800);
  background: var(--color-grey-50);
  outline: none;
  transition: border-color 0.2s, background 0.2s;
  &:focus {
    border-color: #6366f1;
    background: var(--color-grey-0);
    box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
  }
  &::placeholder { color: var(--color-grey-400); }
`;

const Divider = styled.div`
  width: 1px;
  height: 3rem;
  background: var(--color-grey-200);
`;

const Label = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-grey-500);
  white-space: nowrap;
  svg { width: 1.5rem; height: 1.5rem; }
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
`;

const FilterChip = styled.button`
  padding: 0.65rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;
  border: 1.5px solid ${({ $active }) => ($active ? "#6366f1" : "var(--color-grey-200)")};
  background: ${({ $active }) => ($active ? "#eef2ff" : "var(--color-grey-0)")};
  color: ${({ $active }) => ($active ? "#4f46e5" : "var(--color-grey-600)")};
  &:hover {
    border-color: #6366f1;
    color: #4f46e5;
    background: #eef2ff;
  }
`;

const SortSelect = styled.select`
  padding: 0.9rem 1.4rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 1.35rem;
  font-family: inherit;
  color: var(--color-grey-700);
  background: var(--color-grey-0);
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
  &:focus { border-color: #6366f1; }
`;

const SPECIALIZATIONS = [
  { value: "all",             label: "الكل" },
  { value: "Cardiology",      label: "القلب" },
  { value: "Orthopedics",     label: "العظام" },
  { value: "Dermatology",     label: "الجلدية" },
  { value: "Pediatrics",      label: "الأطفال" },
  { value: "Neurology",       label: "الأعصاب" },
  { value: "Gynecology",      label: "النساء" },
  { value: "Dentistry",       label: "الأسنان" },
  { value: "Ophthalmology",   label: "العيون" },
  { value: "InternalMedicine",label: "الباطنة" },
  { value: "ENT",             label: "أذن وأنف" },
];

const SORT_OPTIONS = [
  { value: "",                    label: "الترتيب الافتراضي" },
  { value: "createdAt-desc",      label: "الأحدث أولاً" },
  { value: "createdAt-asc",       label: "الأقدم أولاً" },
  { value: "consultationFee-asc", label: "الرسوم: من الأقل" },
  { value: "consultationFee-desc",label: "الرسوم: من الأعلى" },
  { value: "ratingsAverage-desc", label: "التقييم: من الأعلى" },
  { value: "ratingsAverage-asc",  label: "التقييم: من الأقل" },
];

function ClinicTableOperations() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchValue    = searchParams.get("search")         || "";
  const activeSpec     = searchParams.get("specialization") || "all";
  const activeSortBy   = searchParams.get("sortBy")         || "";

  function update(key, value, reset = true) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    if (reset) next.set("page", "1");
    setSearchParams(next);
  }

  function handleSearch(e) {
    update("search", e.target.value);
  }

  function clearSearch() {
    update("search", "");
  }

  return (
    <Bar>
      <SearchWrap>
        <SearchInput
          placeholder="ابحث باسم العيادة أو التخصص..."
          value={searchValue}
          onChange={handleSearch}
        />
        <SearchIcon><HiOutlineMagnifyingGlass /></SearchIcon>
        {searchValue && (
          <ClearBtn onClick={clearSearch} type="button">
            <HiXMark />
          </ClearBtn>
        )}
      </SearchWrap>

      <Divider />

      <Label>
        <HiOutlineFunnel />
        التخصص:
      </Label>
      <FilterGroup>
        {SPECIALIZATIONS.map(({ value, label }) => (
          <FilterChip
            key={value}
            $active={activeSpec === value}
            onClick={() => update("specialization", value === "all" ? "" : value)}
            type="button"
          >
            {label}
          </FilterChip>
        ))}
      </FilterGroup>

      <Divider />

      <Label>
        <HiOutlineArrowsUpDown />
      </Label>
      <SortSelect
        value={activeSortBy}
        onChange={(e) => update("sortBy", e.target.value)}
      >
        {SORT_OPTIONS.map(({ value, label }) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </SortSelect>
    </Bar>
  );
}

export default ClinicTableOperations;
