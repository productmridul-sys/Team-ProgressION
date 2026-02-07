import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, X } from "lucide-react";
import { getClientById, clientNames } from "../data/clientData";

export function ClientProfile() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const [activeOfferModal, setActiveOfferModal] = useState<string | null>(null);

  const client = getClientById(clientId || "");
  const clientName = clientNames[clientId || ""] || "Client";

  if (!client) {
    return (
      <main className="max-w-[1280px] mx-auto px-10 py-6">
        <div
          className="rounded-lg border p-8 text-center"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
            Client not found
          </p>
          <button
            onClick={() => navigate("/clients")}
            className="mt-4 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              backgroundColor: "var(--accent)",
              color: "#FFFFFF",
            }}
          >
            Back to Clients
          </button>
        </div>
      </main>
    );
  }

  const InfoCard = ({
    title,
    data,
  }: {
    title: string;
    data: { label: string; value: string | number }[];
  }) => (
    <div
      className="rounded-lg border p-5"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <h3
        className="font-bold mb-4 whitespace-nowrap"
        style={{ color: "var(--text-primary)", fontSize: "16px" }}
      >
        {title}
      </h3>
      <div className="space-y-3">
        {data.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <span
              style={{ color: "var(--text-secondary)", fontSize: "14px" }}
            >
              {item.label}
            </span>
            <span
              className="font-medium"
              style={{ color: "var(--text-primary)", fontSize: "14px" }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const Modal = ({
    title,
    data,
    onClose,
  }: {
    title: string;
    data: { label: string; value: string | number }[];
    onClose: () => void;
  }) => (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg border p-6"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2
            className="font-bold"
            style={{ color: "var(--text-primary)", fontSize: "18px" }}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-opacity-80"
            style={{ color: "var(--text-secondary)" }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {data.map((item, idx) => (
            <div key={idx}>
              <div
                className="text-sm mb-1"
                style={{ color: "var(--text-secondary)" }}
              >
                {item.label}
              </div>
              <div
                className="font-medium"
                style={{ color: "var(--text-primary)", fontSize: "14px" }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ProductCard = ({
    title,
    subtitle,
    cardId,
  }: {
    title: string;
    subtitle: string;
    cardId: string;
  }) => (
    <div
      id={cardId}
      className="rounded-lg border p-5 hover:shadow-md transition-shadow"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <h4
        className="font-bold mb-1"
        style={{ color: "var(--text-primary)", fontSize: "16px" }}
      >
        {title}
      </h4>
      <p
        className="mb-4"
        style={{ color: "var(--text-secondary)", fontSize: "12px" }}
      >
        {subtitle}
      </p>
      <button
        onClick={() => setActiveOfferModal(title)}
        className="w-full py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
        style={{
          backgroundColor: "var(--accent)",
          color: "#FFFFFF",
        }}
      >
        View Offer
      </button>
    </div>
  );

  return (
    <main className="max-w-[1280px] mx-auto px-10 py-6">
      {/* Back Button */}
      <button
        id="btn_back_to_clients"
        onClick={() => navigate("/clients")}
        className="flex items-center gap-2 mb-6 transition-all hover:opacity-80"
        style={{ color: "var(--accent)" }}
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Back to Clients</span>
      </button>

      {/* Client Header */}
      <div className="mb-6">
        <h1
          className="font-bold mb-2"
          style={{ color: "var(--text-primary)", fontSize: "24px" }}
        >
          {clientName}
        </h1>
        <p
          className="mb-3"
          style={{ color: "var(--text-secondary)", fontSize: "14px" }}
        >
          Client ID: {client.Client_ID}
        </p>
      </div>

      {/* Info Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <InfoCard
          title="Personal Details"
          data={[
            { label: "Age", value: client.Age },
            { label: "Gender", value: client.Gender },
            { label: "Marital Status", value: client.Marital_status },
            { label: "Education Level", value: client.Education_level },
            { label: "Number of Dependents", value: client.Num_dependents },
            { label: "Residential Status", value: client.Residential_status },
            { label: "Area Type", value: client.Area_type },
          ]}
        />

        <InfoCard
          title="Financial Standing"
          data={[
            { label: "Net Cashflow", value: client.Net_cashflow },
            { label: "Avg Monthly Income", value: client.Avg_monthly_balance.toLocaleString() },
            { label: "Income Stability", value: client.Income_stability },
            { label: "Tenure Years", value: client.Tenure_years },
            { label: "Salary Increase Amount", value: client.Salary_increase_amount },
            { label: "Large Deposits Count", value: client.Large_deposits_count },
          ]}
        />

        <InfoCard
          title="Engagement & Usage"
          data={[
            { label: "Login Frequency", value: client.Login_frequency },
            { label: "Marketplace Visits", value: client.Marketplace_visits },
            { label: "Pages Viewed", value: client.Pages_viewed },
            { label: "Abandoned Journeys", value: client.Abandoned_journeys },
            { label: "Offer CTR", value: (client.Offer_click_through_rate * 100).toFixed(2) + "%" },
            { label: "Card Usage Frequency", value: client.Card_usage_frequency },
            { label: "High Value Transactions", value: client.High_value_transactions_count },
          ]}
        />

        <InfoCard
          title="Spend Distribution"
          data={[
            { label: "Groceries", value: (client.Spend_groceries_pct * 100).toFixed(1) + "%" },
            { label: "Travel", value: (client.Spend_travel_pct * 100).toFixed(1) + "%" },
            { label: "Utilities", value: (client.Spend_utilities_pct * 100).toFixed(1) + "%" },
            { label: "Entertainment", value: (client.Spend_entertainment_pct * 100).toFixed(1) + "%" },
            { label: "Other", value: (client.Spend_other_pct * 100).toFixed(1) + "%" },
          ]}
        />

        <InfoCard
          title="Existing Products & Risk"
          data={[
            { label: "Existing Loans", value: client.Existing_loans_count },
            { label: "Existing Credit Cards", value: client.Existing_credit_cards_count },
            { label: "CC Utilization Rate", value: (client.Credit_card_utilization_rate * 100).toFixed(1) + "%" },
            { label: "Existing Term Deposits", value: client.Existing_term_deposits_count },
            { label: "Missed Payments", value: client.Missed_payments_count },
            { label: "Fixed Deposits", value: client.Fixed_deposits_count },
            { label: "Travel Indicator (6M)", value: client.Travel_indicator_6m ? "Yes" : "No" },
          ]}
        />
      </div>

      {/* Products Currently Advertised Section */}
      <div id="section_products_currently_advertised" className="mb-6">
        <h2
          className="font-bold mb-4"
          style={{ color: "var(--text-primary)", fontSize: "18px" }}
        >
          Products Currently Advertised
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <ProductCard
            title="Pension Fund"
            subtitle="Active Campaign"
            cardId="card_advertised_pension"
          />
          <ProductCard
            title="Fixed Deposit / Term Deposit"
            subtitle="Active Campaign"
            cardId="card_advertised_fd"
          />
          <ProductCard
            title="Credit Cards"
            subtitle="Active Campaign"
            cardId="card_advertised_cc"
          />
          <ProductCard
            title="Insurance Products"
            subtitle="Active Campaign"
            cardId="card_advertised_insurance"
          />
        </div>

        {/* Add Advertisement Button - Centered */}
        <div className="flex justify-center">
          <button
            id="btn_add_advertisement"
            className="px-6 py-3 rounded-lg text-sm font-medium transition-all hover:opacity-90"
            style={{
              backgroundColor: "var(--accent)",
              color: "#FFFFFF",
            }}
            onClick={() => {
              alert("Add Advertisement functionality");
            }}
          >
            Add Advertisement
          </button>
        </div>
      </div>

      {/* Modals */}
      {activeOfferModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
          onClick={() => setActiveOfferModal(null)}
        >
          <div
            className="w-full max-w-md rounded-lg border p-6"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2
                className="font-bold"
                style={{ color: "var(--text-primary)", fontSize: "18px" }}
              >
                {activeOfferModal}
              </h2>
              <button
                onClick={() => setActiveOfferModal(null)}
                className="p-1 rounded hover:bg-opacity-80"
                style={{ color: "var(--text-secondary)" }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p
              className="mb-4"
              style={{ color: "var(--text-secondary)", fontSize: "14px" }}
            >
              This product is currently being advertised to {clientName} based on our predictive model.
            </p>
            <button
              onClick={() => {
                setActiveOfferModal(null);
              }}
              className="w-full py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
              style={{
                backgroundColor: "#EF4444",
                color: "#FFFFFF",
              }}
            >
              Delete {activeOfferModal}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}