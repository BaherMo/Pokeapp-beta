import React, { useState } from "react";
import Select from "react-select";

const currencyOptions = [
  { value: "EGP", label: "🇪🇬 EGP" },
  { value: "USD", label: "🇺🇸 USD" },
  { value: "EUR", label: "🇪🇺 EUR" }
];

export default function CurrencyDropDown() {
  const [currency, setCurrency] = useState(currencyOptions[0]);

  const handleChange = (selectedOption) => {
    setCurrency(selectedOption);
  };

  return (
    <div style={{ marginLeft: "16px", width: "140px" }}>
      <Select
        value={currency}
        onChange={handleChange}
        options={currencyOptions}
        placeholder="Select currency"
        isSearchable={false}
        styles={{
          control: (base) => ({
            ...base,
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            minHeight: "36px"
          }),
          valueContainer: (base) => ({
            ...base,
            padding: "0 4px"
          }),
          dropdownIndicator: (base) => ({
            ...base,
            padding: "0 4px"
          }),
          option: (base, state) => ({
            ...base,
            fontSize: "1rem",
            display: "flex",
            alignItems: "center",
            backgroundColor: state.isSelected
              ? "#e6f0ff"
              : state.isFocused
              ? "#f0f8ff"
              : "#fff",
            color: "#222"
          })
        }}
      />
    </div>
  );
}

