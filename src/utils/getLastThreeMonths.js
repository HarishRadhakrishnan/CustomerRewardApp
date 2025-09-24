import { MONTHS } from "../constants/appConstants";

export const getLastThreeMonths = () => {
  const now = new Date();
  const months = [];

  for (let i = 0; i < 3; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      month: MONTHS[date.getMonth()],
      year: date.getFullYear(),
    });
  }

  return months;
};
