const amountFormatter = new Intl.NumberFormat("ru-RU");

export function formatAmount(amount: number): string {
  return amountFormatter.format(amount);
}

export function formatPrice(price: number): string {
  return price.toFixed(2);
}