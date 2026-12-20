export const formatMNT = (value) => {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('mn-MN').format(num) + ' ₮';
};

export const generateDemoOrderCode = () => {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `EZ-DEMO-${datePart}-${randPart}`;
};