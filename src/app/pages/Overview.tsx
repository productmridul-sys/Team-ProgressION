import { useState } from "react";
import { SimpleKPICard } from "../components/SimpleKPICard";
import { ProductDropdown } from "../components/ProductDropdown";
import { ProductTable } from "../components/ProductTable";
import { TimeRangeDropdown } from "../components/TimeRangeDropdown";
import { AttributeSlider } from "../components/AttributeSlider";
import { Pagination } from "../components/Pagination";
import { Search } from "lucide-react";

export function Overview() {
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>("Home Loan");
  const [timeRange, setTimeRange] = useState("6months");
  const [kpiTimeRange, setKpiTimeRange] = useState("1 year");
  const [currentPage, setCurrentPage] = useState(1);
  const [attributeSearch, setAttributeSearch] = useState("");

  // Attribute weights state
  const attributeNames = [
    "Age",
    "Gender",
    "Marital status",
    "Education level",
    "Number of dependents",
    "Residential status",
    "Area type",
    "Occupation",
    "Employment status",
    "Tenure years",
    "Net cashflow",
    "Avg monthly balance",
    "Income stability",
    "Recurring payments count",
    "Card usage frequency",
    "High value transactions count",
    "Spend groceries",
    "Spend travel",
    "Spend utilities",
    "Spend entertainment",
    "Spend other",
    "Existing loans",
    "Existing credit cards",
    "Credit card utilization rate",
    "Existing term deposits",
    "Login frequency",
    "Marketplace visits",
    "Abandoned journeys",
    "Pages viewed",
    "Offer click through rate",
    "Salary increase amount",
    "Large deposits count",
    "Travel indicator",
    "Missed payments",
    "Fixed deposits",
    "Fixed deposits (recent)",
  ];

  const [sliderValues, setSliderValues] = useState<Record<string, number>>(
    attributeNames.reduce((acc, name) => ({ ...acc, [name]: 0.5 }), {})
  );

  const handleSliderChange = (name: string, value: number) => {
    setSliderValues((prev) => ({ ...prev, [name]: value }));
  };

  const kpiData = [
    {
      id: "kpi_ctr_card",
      label: "Click-through rate",
      value: "2.57%",
      previousValue: "1.44%",
      change: "+1.13%",
      afterLineId: "kpi_ctr_after_line",
    },
    {
      id: "kpi_conv_card",
      label: "Conversion rate",
      value: "1.43%",
      previousValue: "0.36%",
      change: "+1.07%",
      afterLineId: "kpi_conv_after_line",
    },
    {
      id: "kpi_products_bought_card",
      label: "No. of products bought",
      value: "1894",
      previousValue: "1816",
      change: "+78",
      afterLineId: "kpi_products_after_line",
    },
    {
      id: "kpi_customers_bought_card",
      label: "No. of Buyers",
      value: "1115",
      previousValue: "1054",
      change: "+61",
      afterLineId: "kpi_customers_after_line",
    },
  ];

  // Pagination logic
  const itemsPerPage = 6;
  
  // Filter attributes based on search
  const filteredAttributes = attributeNames.filter((name) =>
    name.toLowerCase().includes(attributeSearch.toLowerCase())
  );
  
  const totalPages = Math.ceil(filteredAttributes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentAttributes = filteredAttributes.slice(startIndex, endIndex);

  return (
    <main className="max-w-[1200px] mx-auto px-10 py-4">
      {/* Product Insights Overtime Header */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1
            className="font-bold mb-3"
            style={{
              color: "var(--text-primary)",
              fontSize: "20px",
            }}
          >
            Overall Product Insight Overtime
          </h1>
        </div>

        {/* Time Range Dropdown for KPIs */}
        <div className="w-[200px]">
          <label
            className="block mb-2 text-sm font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            Time range
          </label>
          <select
            id="kpi_time_range_dropdown"
            value={kpiTimeRange}
            onChange={(e) => setKpiTimeRange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border text-sm transition-all cursor-pointer"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          >
            <option value="6 months">6 months</option>
            <option value="1 year">1 year</option>
            <option value="2 years">2 years</option>
          </select>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        {kpiData.map((kpi) => (
          <SimpleKPICard
            key={kpi.id}
            id={kpi.id}
            label={kpi.label}
            value={kpi.value}
            afterValue={kpi.previousValue}
            change={kpi.change}
            afterLineId={kpi.afterLineId}
            isSelected={selectedKPI === kpi.id}
            onClick={() => setSelectedKPI(kpi.id)}
          />
        ))}
      </div>

      {/* Divider */}
      <div
        className="h-px mb-6"
        style={{ backgroundColor: "var(--border)" }}
      />

      {/* Specific Product Insights Heading */}
      <h2
        className="font-bold mb-4"
        style={{
          color: "var(--text-primary)",
          fontSize: "20px",
        }}
      >
        Specific Product Insights
      </h2>

      {/* Dropdowns Row - Product (left) + Time Range (right) */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <ProductDropdown
          value={selectedProduct}
          onChange={setSelectedProduct}
        />
        <TimeRangeDropdown value={timeRange} onChange={setTimeRange} />
      </div>

      {/* Product Performance Table - Full Width */}
      <div className="mb-8">
        <ProductTable
          selectedProduct={selectedProduct}
          onProductClick={setSelectedProduct}
        />
      </div>

      {/* Attribute Weights Section */}
      <div
        className="p-6 rounded-lg border"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2
              className="font-bold mb-1"
              style={{ 
                color: "var(--text-primary)",
                fontSize: "16px",
              }}
            >
              Attribute Weights (Recommendation Drivers)
            </h2>
            <p
              style={{ 
                color: "var(--text-secondary)",
                fontSize: "14px",
              }}
            >
              Adjust importance of attributes for recommendation scoring
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-[300px]">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2"
              size={16}
              style={{ color: "var(--text-secondary)" }}
            />
            <input
              type="text"
              value={attributeSearch}
              onChange={(e) => {
                setAttributeSearch(e.target.value);
                setCurrentPage(1); // Reset to first page when searching
              }}
              placeholder="Search attributes..."
              className="w-full pl-10 pr-3 py-2 rounded-lg border text-sm transition-all"
              style={{
                backgroundColor: "var(--card)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            />
          </div>
        </div>

        {/* Sliders Grid - Show only 6 per page, one per row */}
        <div className="flex flex-col gap-4 mb-6">
          {currentAttributes.map((name) => (
            <AttributeSlider
              key={name}
              id={`slider_${name.toLowerCase().replace(/\s+/g, "_")}`}
              label={name}
              value={sliderValues[name]}
              onChange={(value) => handleSliderChange(name, value)}
            />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </main>
  );
}