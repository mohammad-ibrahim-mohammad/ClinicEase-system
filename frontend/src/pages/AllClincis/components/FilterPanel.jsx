import styled from "styled-components";
import { SearchIconSvg, GoldStarSvg } from "./Icons";
import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FilterPanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: var(--color-grey-0);
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--color-slate-200);
  box-shadow: 0px 4px 6px -1px rgba(0, 0, 0, 0.05);
`;

const SearchGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const StyledLabel = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--color-slate-600);
  margin-bottom: 6px;
  display: block;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchIconContainer = styled.div`
  position: absolute;
  right: 14px;
  color: var(--color-slate-400);
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 44px;
  padding-right: 44px;
  padding-left: 16px;
  border: 1px solid var(--color-slate-200);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background-color: var(--color-grey-0);
  color: var(--color-slate-900);
  box-sizing: border-box;
  text-align: right;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;

  &:focus {
    border-color: var(--color-brand-600);
    box-shadow: 0px 0px 0px 3px rgba(96, 99, 238, 0.15);
  }
`;

const SelectInput = styled.select`
  width: 100%;
  height: 44px;
  padding: 0px 12px 0px 36px;
  border: 1px solid var(--color-slate-200);
  border-radius: 8px;
  font-size: 14px;
  background-color: var(--color-slate-50);
  color: var(--color-slate-600);
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: left 12px center;
  background-size: 14px;
  transition: border-color 0.2s;
  box-sizing: border-box;

  &:focus {
    border-color: var(--color-brand-600);
    box-shadow: 0px 0px 0px 3px rgba(96, 99, 238, 0.15);
  }
`;

const ExtraToolsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  padding-top: 16px;
  border-top: 1px solid var(--color-slate-100);
  flex-wrap: wrap;
  gap: 16px;
`;

const RatingsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const RatingPillSelected = styled.div`
  background-color: var(--color-brand-50, #eef2ff);
  color: var(--color-brand-700, #4338ca);
  border: 1px solid var(--color-brand-400, #818cf8);
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const RatingPillNormal = styled.div`
  background-color: var(--color-slate-100);
  color: var(--color-slate-600);
  border: 1px solid var(--color-slate-200);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: background-color 0.15s;

  &:hover {
    background-color: var(--color-slate-200);
  }
`;

const ToggleContainer = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
`;

const CheckboxHidden = styled.input`
  position: absolute;
  opacity: 0;
  width: 0px;
  height: 0px;
`;

const CheckboxStyled = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1px solid ${(props) => (props.$checked ? "var(--color-brand-600)" : "var(--color-slate-300)")};
  background-color: ${(props) => (props.$checked ? "var(--color-brand-600)" : "var(--color-grey-0)")};
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color 0.15s,
    border-color 0.15s;
`;

const CheckboxLabel = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: var(--color-slate-600);
`;

const ResultsCount = styled.span`
  font-size: 13px;
  color: var(--color-slate-500);
  margin-right: auto;
`;

const ClearBtn = styled.button`
  font-size: 13px;
  font-weight: 500;
  color: var(--color-brand-600);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  &:hover { opacity: 0.75; }
`;

export default function FilterPanel({ totalCount }) {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [localSearch, setLocalSearch] = useState(searchParams.get("search") || "");
  const debounceRef = useRef(null);

  const filterValue = searchParams.get("specialization") || "all";
  const sortValue = searchParams.get("sortBy") || "ratingsAverage-desc";
  const ratingMin = searchParams.get("ratingMin") || "0";
  const showAvailable = searchParams.get("available") === "1";

  const [specialties, setSpecialties] = useState([]);
  useEffect(() => {
    fetch("/api/v1/clinics?fields=specialization&limit=100", { credentials: "include" })
      .then((r) => r.json())
      .then(({ data }) => {
        const unique = [...new Set(data.map((c) => c.specialization).filter(Boolean))];
        setSpecialties(unique);
      })
      .catch(() => {});
  }, []);

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all" || value === "0") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    next.delete("page");
    setSearchParams(next);
  }

  function handleSearchChange(e) {
    const val = e.target.value;
    setLocalSearch(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setParam("search", val.trim());
    }, 400);
  }

  function handleClearAll() {
    setLocalSearch("");
    setSearchParams({});
  }

  const hasActiveFilters =
    searchParams.get("search") ||
    (searchParams.get("specialization") && searchParams.get("specialization") !== "all") ||
    searchParams.get("ratingMin") ||
    searchParams.get("available") ||
    searchParams.get("sortBy");

  return (
    <FilterPanelContainer>
      <SearchGrid>
        <div>
          <StyledLabel htmlFor="search-input">
            {t("searchByClinicLabel")}
          </StyledLabel>
          <InputWrapper>
            <SearchIconContainer>
              <SearchIconSvg />
            </SearchIconContainer>
            <SearchInput
              id="search-input"
              type="text"
              placeholder={t("searchByClinicPlaceholder")}
              value={localSearch}
              onChange={handleSearchChange}
            />
          </InputWrapper>
        </div>

        <div>
          <StyledLabel htmlFor="specialty-filter">{t("specialtyFilterLabel")}</StyledLabel>
          <SelectInput
            id="specialty-filter"
            value={filterValue}
            onChange={(e) => setParam("specialization", e.target.value)}
          >
            <option value="all">{t("allSpecialties")}</option>
            {specialties.map((spec) => (
              <option value={spec} key={spec}>
                {spec}
              </option>
            ))}
          </SelectInput>
        </div>

        <div>
          <StyledLabel htmlFor="sort-order">{t("sortResultsLabel")}</StyledLabel>
          <SelectInput
            id="sort-order"
            value={sortValue}
            onChange={(e) => setParam("sortBy", e.target.value)}
          >
            <option value="ratingsAverage-desc">{t("sortRatingDesc")}</option>
            <option value="consultationFee-asc">{t("sortFeeAsc")}</option>
            <option value="consultationFee-desc">{t("sortFeeDesc")}</option>
            <option value="createdAt-desc">{t("sortNewest")}</option>
          </SelectInput>
        </div>
      </SearchGrid>

      <ExtraToolsRow>
        <RatingsGroup>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--color-slate-600)" }}>
            {t("minRatingLabel")}
          </span>
          {["0", "4.0", "4.5"].map((val) => {
            const label = val === "0" ? t("allRatings") : `${val}+ ⭐`;
            const isSelected = ratingMin === val;
            const Pill = isSelected ? RatingPillSelected : RatingPillNormal;
            return (
              <Pill key={val} onClick={() => setParam("ratingMin", val)}>
                {isSelected && val !== "0" && <GoldStarSvg />}
                <span>{label}{isSelected ? " ✓" : ""}</span>
              </Pill>
            );
          })}
        </RatingsGroup>

        <ToggleContainer>
          <CheckboxHidden
            type="checkbox"
            checked={showAvailable}
            onChange={() => setParam("available", showAvailable ? "0" : "1")}
          />
          <CheckboxStyled
            $checked={showAvailable}
            onClick={() => setParam("available", showAvailable ? "0" : "1")}
          >
            {showAvailable && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="var(--color-grey-0)" strokeWidth="4"
                strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            )}
          </CheckboxStyled>
          <CheckboxLabel>{t("showAvailableOnly")}</CheckboxLabel>
        </ToggleContainer>

        {totalCount !== undefined && (
          <ResultsCount>{t("resultsCount", { count: totalCount })}</ResultsCount>
        )}

        {hasActiveFilters && (
          <ClearBtn onClick={handleClearAll}>{t("clearFilters")}</ClearBtn>
        )}
      </ExtraToolsRow>
    </FilterPanelContainer>
  );
}
