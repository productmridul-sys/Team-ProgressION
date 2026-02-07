import { useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useNavigate } from "react-router";
import {
  customersPage1,
  generatePlaceholderCustomers,
  ClientData,
} from "../data/clientData";

export function Clients() {
  const [currentPage, setCurrentPage] = useState(1);
  const [clientSearch, setClientSearch] = useState("");
  const navigate = useNavigate();
  const totalPages = 10;

  const getCurrentPageData = () => {
    if (currentPage === 1) {
      return customersPage1;
    }
    return generatePlaceholderCustomers(currentPage);
  };

  const formatValue = (key: string, value: any) => {
    if (value === null || value === undefined || value === "") {
      return "—";
    }

    // Format percentage/rate fields with 6 decimals
    if (
      key.includes("_pct") ||
      key === "Credit_card_utilization_rate" ||
      key === "Offer_click_through_rate"
    ) {
      return Number(value).toFixed(6);
    }

    return value;
  };

  const columns = [
    { key: "Client_ID", label: "Client ID", sticky: true },
    { key: "Age", label: "Age", sticky: true },
    { key: "Gender", label: "Gender", sticky: true },
    { key: "Marital_status", label: "Marital Status" },
    { key: "Education_level", label: "Education Level" },
    { key: "Num_dependents", label: "Num Dependents" },
    { key: "Residential_status", label: "Residential Status" },
    { key: "Area_type", label: "Area Type" },
    { key: "Occupation", label: "Occupation" },
    { key: "Employment_status", label: "Employment Status" },
    { key: "Tenure_years", label: "Tenure Years" },
    { key: "Net_cashflow", label: "Net Cashflow" },
    { key: "Avg_monthly_balance", label: "Avg Monthly Balance" },
    { key: "Income_stability", label: "Income Stability" },
    { key: "Recurring_payments_count", label: "Recurring Payments" },
    { key: "Card_usage_frequency", label: "Card Usage Frequency" },
    { key: "High_value_transactions_count", label: "High Value Transactions" },
    { key: "Spend_groceries_pct", label: "Spend Groceries %" },
    { key: "Spend_travel_pct", label: "Spend Travel %" },
    { key: "Spend_utilities_pct", label: "Spend Utilities %" },
    { key: "Spend_entertainment_pct", label: "Spend Entertainment %" },
    { key: "Spend_other_pct", label: "Spend Other %" },
    { key: "Existing_loans_count", label: "Existing Loans" },
    { key: "Existing_credit_cards_count", label: "Existing Credit Cards" },
    { key: "Credit_card_utilization_rate", label: "CC Utilization Rate" },
    { key: "Existing_term_deposits_count", label: "Existing Term Deposits" },
    { key: "Login_frequency", label: "Login Frequency" },
    { key: "Marketplace_visits", label: "Marketplace Visits" },
    { key: "Abandoned_journeys", label: "Abandoned Journeys" },
    { key: "Pages_viewed", label: "Pages Viewed" },
    { key: "Offer_click_through_rate", label: "Offer CTR" },
    { key: "Salary_increase_amount", label: "Salary Increase" },
    { key: "Large_deposits_count", label: "Large Deposits" },
    { key: "Travel_indicator_6m", label: "Travel Indicator 6M" },
    { key: "Missed_payments_count", label: "Missed Payments" },
    { key: "Fixed_deposits_count", label: "Fixed Deposits" },
  ];

  const currentData = getCurrentPageData();

  // Filter clients by Client_ID
  const filteredData = currentData.filter((client) =>
    client.Client_ID.toLowerCase().includes(clientSearch.toLowerCase())
  );

  return (
    <main className="max-w-[1280px] mx-auto px-10 py-6">
      {/* Page Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1
            className="font-bold mb-1"
            style={{
              color: "var(--text-primary)",
              fontSize: "20px",
            }}
          >
            Clients
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "14px",
            }}
          >
            Showing 10 clients per page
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
            value={clientSearch}
            onChange={(e) => setClientSearch(e.target.value)}
            placeholder="Search by Client ID..."
            className="w-full pl-10 pr-3 py-2 rounded-lg border text-sm transition-all"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          />
        </div>
      </div>

      {/* Table Container */}
      <div
        className="rounded-lg border overflow-hidden"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
        id="table_clients"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Table Header */}
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--table-header-bg)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <th
                  className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Client ID
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Age
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Gender
                </th>
                <th
                  className="px-4 py-3 text-right font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Net Cashflow
                </th>
                <th
                  className="px-4 py-3 text-right font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Avg. Monthly Income
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Income Stability
                </th>
                <th
                  className="px-4 py-3 text-right font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Card Usage Frequency
                </th>
                <th
                  className="px-4 py-3 text-center font-semibold whitespace-nowrap"
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Action
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {filteredData.map((client, rowIdx) => (
                <tr
                  key={client.Client_ID}
                  className="group transition-colors"
                  style={{
                    backgroundColor:
                      rowIdx % 2 === 0
                        ? "var(--table-row-even)"
                        : "var(--table-row-odd)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <td
                    className="px-4 py-2"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Client_ID}
                  </td>
                  <td
                    className="px-4 py-2"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Age}
                  </td>
                  <td
                    className="px-4 py-2"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Gender}
                  </td>
                  <td
                    className="px-4 py-2 text-right"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Net_cashflow}
                  </td>
                  <td
                    className="px-4 py-2 text-right"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Avg_monthly_balance.toLocaleString()}
                  </td>
                  <td
                    className="px-4 py-2"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Income_stability}
                  </td>
                  <td
                    className="px-4 py-2 text-right"
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                    }}
                  >
                    {client.Card_usage_frequency}
                  </td>
                  <td className="px-4 py-2 text-center">
                    <button
                      id={`btn_view_profile_row${rowIdx + 1}`}
                      onClick={() => navigate(`/clients/${client.Client_ID}`)}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all hover:opacity-90 whitespace-nowrap"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "#FFFFFF",
                      }}
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div
          className="px-4 py-3 flex items-center justify-between border-t"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          {/* Rows per page */}
          <div
            style={{
              color: "var(--text-secondary)",
              fontSize: "12px",
            }}
          >
            Rows per page: 10
          </div>

          {/* Page Controls */}
          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              id="pagination_prev"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                color: "var(--text-primary)",
                backgroundColor: "var(--hover-glow)",
              }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    id={`page_${page}_btn`}
                    onClick={() => setCurrentPage(page)}
                    className="w-7 h-7 rounded text-xs font-medium transition-all"
                    style={{
                      color:
                        currentPage === page
                          ? "#FFFFFF"
                          : "var(--text-primary)",
                      backgroundColor:
                        currentPage === page
                          ? "var(--accent)"
                          : "var(--hover-glow)",
                    }}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            {/* Next Button */}
            <button
              id="pagination_next"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                color: "var(--text-primary)",
                backgroundColor: "var(--hover-glow)",
              }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}