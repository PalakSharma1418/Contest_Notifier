// IST → UTC converter
export const istToUtc = (istDateTime) => {
  // example input: "2026-01-28 10:00"
  const istDate = new Date(istDateTime + " GMT+0530");
  return new Date(istDate.toISOString());
};
