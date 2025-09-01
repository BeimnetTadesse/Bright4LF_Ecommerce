// utils/currency.ts
export function formatPrice(
  priceInUSD: number, 
  exchangeRate: number, 
  currencyCode: string, 
  currencySymbol: string
): string {
  const priceInLocal = priceInUSD * exchangeRate;
  
  console.log(`Formatting: $${priceInUSD} * ${exchangeRate} = ${priceInLocal} ${currencyCode}`);
  
  // For currencies that aren't well supported by Intl.NumberFormat
  const customFormats: Record<string, string> = {
    XAF: `FCFA ${priceInLocal.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
    ETB: `Br ${priceInLocal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    RWF: `FRw ${priceInLocal.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
    TZS: `TSh ${priceInLocal.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
    UGX: `USh ${priceInLocal.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
  };
  
  if (customFormats[currencyCode]) {
    return customFormats[currencyCode];
  }
  
  try {
    // Try to use Intl.NumberFormat for proper currency formatting
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(priceInLocal);
  } catch (error) {
    // Fallback for unsupported currency codes
    return `${currencySymbol} ${priceInLocal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
}