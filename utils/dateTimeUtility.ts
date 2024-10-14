// @/utils/dateTimeUtils.ts

export const formatDateTime = (dateString: string | Date): string => {
  const date = new Date(dateString);

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true, // Use 12-hour clock (am/pm), remove for 24-hour clock
  }).format(date);
};
