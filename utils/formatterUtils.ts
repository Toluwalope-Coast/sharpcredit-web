export const formatCurrency = (value: number | null | undefined): string => {
  return value
    ? value.toLocaleString("en-NG", { style: "currency", currency: "NGN" })
    : "₦0";
};

export const formatDateTime = (
  value: string | Date | null | undefined
): string => {
  return value ? new Date(value).toLocaleString() : "N/A";
};
