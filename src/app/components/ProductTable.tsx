interface ProductData {
  name: string;
  advertised: number;
  bought: number;
  percentAdvertised: number;
  percentBought: number;
  convertedCount: number;
  conversionRate: number;
  percentAdvertisedChange: number;
  percentBoughtChange: number;
  conversionRateChange: number;
}

interface ProductTableProps {
  selectedProduct: string | null;
  onProductClick: (productName: string) => void;
}

const productData: ProductData[] = [
  {
    name: "Home Loan",
    advertised: 956,
    bought: 47,
    percentAdvertised: 19.12,
    percentBought: 0.94,
    convertedCount: 17,
    conversionRate: 0.34,
    percentAdvertisedChange: -8.50,
    percentBoughtChange: 0.08,
    conversionRateChange: 0.27,
  },
  {
    name: "Personal Loan",
    advertised: 1350,
    bought: 135,
    percentAdvertised: 27.00,
    percentBought: 2.70,
    convertedCount: 24,
    conversionRate: 0.48,
    percentAdvertisedChange: -0.62,
    percentBoughtChange: 0.30,
    conversionRateChange: 0.41,
  },
  {
    name: "Auto / Vehicle Loan",
    advertised: 1767,
    bought: 116,
    percentAdvertised: 35.34,
    percentBought: 2.32,
    convertedCount: 28,
    conversionRate: 0.56,
    percentAdvertisedChange: 7.72,
    percentBoughtChange: 0.38,
    conversionRateChange: 0.26,
  },
  {
    name: "Education Loan",
    advertised: 931,
    bought: 132,
    percentAdvertised: 18.62,
    percentBought: 2.64,
    convertedCount: 37,
    conversionRate: 0.74,
    percentAdvertisedChange: -9.00,
    percentBoughtChange: 0.40,
    conversionRateChange: 0.74,
  },
  {
    name: "Credit Cards",
    advertised: 1360,
    bought: 337,
    percentAdvertised: 27.20,
    percentBought: 6.74,
    convertedCount: 21,
    conversionRate: 0.42,
    percentAdvertisedChange: -0.42,
    percentBoughtChange: 0.02,
    conversionRateChange: 0.20,
  },
  {
    name: "Pension funds",
    advertised: 2300,
    bought: 214,
    percentAdvertised: 46.00,
    percentBought: 4.28,
    convertedCount: 37,
    conversionRate: 0.74,
    percentAdvertisedChange: 18.38,
    percentBoughtChange: 1.10,
    conversionRateChange: 0.74,
  },
  {
    name: "Fixed Deposit / Term Deposit",
    advertised: 1364,
    bought: 164,
    percentAdvertised: 27.28,
    percentBought: 3.28,
    convertedCount: 14,
    conversionRate: 0.28,
    percentAdvertisedChange: -0.34,
    percentBoughtChange: -0.16,
    conversionRateChange: 0.13,
  },
  {
    name: "Insurance Products",
    advertised: 1366,
    bought: 204,
    percentAdvertised: 27.32,
    percentBought: 4.08,
    convertedCount: 8,
    conversionRate: 0.16,
    percentAdvertisedChange: -0.30,
    percentBoughtChange: -0.26,
    conversionRateChange: 0.09,
  },
  {
    name: "Investment / Wealth Management Accounts",
    advertised: 900,
    bought: 190,
    percentAdvertised: 18.00,
    percentBought: 3.80,
    convertedCount: 9,
    conversionRate: 0.18,
    percentAdvertisedChange: -9.62,
    percentBoughtChange: 0.02,
    conversionRateChange: -0.05,
  },
  {
    name: "Overdraft Facility",
    advertised: 1363,
    bought: 201,
    percentAdvertised: 27.26,
    percentBought: 4.02,
    convertedCount: 12,
    conversionRate: 0.24,
    percentAdvertisedChange: -0.36,
    percentBoughtChange: -0.44,
    conversionRateChange: -0.41,
  },
  {
    name: "Buy Now, Pay Later (BNPL) or Installment Plans",
    advertised: 1343,
    bought: 154,
    percentAdvertised: 26.86,
    percentBought: 3.08,
    convertedCount: 7,
    conversionRate: 0.14,
    percentAdvertisedChange: -0.76,
    percentBoughtChange: 0.12,
    conversionRateChange: -0.08,
  },
];

export function ProductTable({ selectedProduct }: ProductTableProps) {
  // Find the selected product data
  const product = productData.find((p) => p.name === selectedProduct);

  // If no product is selected, show a message
  if (!selectedProduct || !product) {
    return (
      <div
        className="rounded-lg border p-8 text-center"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "14px",
          }}
        >
          Please select a product to view performance data
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
      }}
      id="table_product_performance"
    >
      {/* Table Title */}
      <div
        className="px-4 py-3 border-b"
        style={{
          backgroundColor: "var(--bg)",
          borderColor: "var(--border)",
        }}
      >
        <h3
          className="font-bold"
          style={{ 
            color: "var(--text-primary)",
            fontSize: "16px",
          }}
        >
          Product Performance
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr
              style={{
                backgroundColor: "var(--bg)",
                borderColor: "var(--border)",
              }}
            >
              <th
                className="px-4 py-3 text-right font-semibold border-b"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                  fontSize: "14px",
                }}
              >
                # Advertised
              </th>
              <th
                className="px-4 py-3 text-right font-semibold border-b"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                  fontSize: "14px",
                }}
              >
                %Advertised
              </th>
              <th
                className="px-4 py-3 text-right font-semibold border-b"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                  fontSize: "14px",
                }}
              >
                # Bought
              </th>
              <th
                className="px-4 py-3 text-right font-semibold border-b"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                  fontSize: "14px",
                }}
              >
                % Bought
              </th>
              <th
                className="px-4 py-3 text-right font-semibold border-b"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                  fontSize: "14px",
                }}
              >
                Converted Count
              </th>
              <th
                className="px-4 py-3 text-right font-semibold border-b"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border)",
                  fontSize: "14px",
                }}
              >
                Conversion Rate
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              style={{
                backgroundColor: "var(--card)",
              }}
            >
              <td
                className="px-4 py-3 text-right"
                style={{
                  color: "var(--text-primary)",
                  fontSize: "14px",
                }}
              >
                {product.advertised.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right">
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "14px",
                    }}
                  >
                    {product.percentAdvertised.toFixed(2)}%
                  </span>
                  <span
                    style={{
                      color: product.percentAdvertisedChange >= 0 ? "var(--success-green)" : "#EF4444",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    ({product.percentAdvertisedChange > 0 ? "+" : ""}{product.percentAdvertisedChange.toFixed(2)}%)
                  </span>
                </div>
              </td>
              <td
                className="px-4 py-3 text-right"
                style={{
                  color: "var(--text-primary)",
                  fontSize: "14px",
                }}
              >
                {product.bought.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right">
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "14px",
                    }}
                  >
                    {product.percentBought.toFixed(2)}%
                  </span>
                  <span
                    style={{
                      color: product.percentBoughtChange >= 0 ? "var(--success-green)" : "#EF4444",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    ({product.percentBoughtChange > 0 ? "+" : ""}{product.percentBoughtChange.toFixed(2)}%)
                  </span>
                </div>
              </td>
              <td
                className="px-4 py-3 text-right"
                style={{
                  color: "var(--text-primary)",
                  fontSize: "14px",
                }}
              >
                {product.convertedCount}
              </td>
              <td className="px-4 py-3 text-right">
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {product.conversionRate.toFixed(2)}%
                  </span>
                  <span
                    style={{
                      color: product.conversionRateChange >= 0 ? "var(--success-green)" : "#EF4444",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    ({product.conversionRateChange > 0 ? "+" : ""}{product.conversionRateChange.toFixed(2)}%)
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}