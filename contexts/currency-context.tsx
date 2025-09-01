// contexts/currency-context.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface CurrencyState {
  currencyCode: string;
  currencySymbol: string;
  exchangeRate: number;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyState | null>(null);

// Currency symbols
const currencySymbols: Record<string, string> = {
  USD: "$",
  XAF: "FCFA",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  CAD: "C$",
  AUD: "A$",
  CHF: "CHF",
  CNY: "¥",
  INR: "₹",
  NGN: "₦",
  KES: "KSh",
  ZAR: "R",
  EGP: "E£",
  ETB: "Br", // Ethiopian Birr
  GHS: "₵", // Ghanaian Cedi
  RWF: "FRw", // Rwandan Franc
  TZS: "TSh", // Tanzanian Shilling
  UGX: "USh", // Ugandan Shilling
};

// Updated fallback rates (more accurate)
const commonRates: Record<string, number> = {
  XAF: 605,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 148,
  CAD: 1.35,
  AUD: 1.52,
  CHF: 0.88,
  CNY: 7.18,
  INR: 83,
  NGN: 1450,
  KES: 157,
  ZAR: 18.7,
  EGP: 30.9,
  ETB: 141, 
  GHS: 12.2,
  RWF: 1290,
  TZS: 2500,
  UGX: 3800,
};

// Country to currency mapping
const countryToCurrency: Record<string, string> = {
  US: "USD",
  GB: "GBP",
  FR: "EUR", 
  DE: "EUR",
  ES: "EUR",
  IT: "EUR",
  NL: "EUR",
  BE: "EUR",
  PT: "EUR",
  CM: "XAF", // Cameroon
  NG: "NGN", // Nigeria
  KE: "KES", // Kenya
  ZA: "ZAR", // South Africa
  EG: "EGP", // Egypt
  ET: "ETB", // Ethiopia
  GH: "GHS", // Ghana
  RW: "RWF", // Rwanda
  TZ: "TZS", // Tanzania
  UG: "UGX", // Uganda
  CA: "CAD", // Canada
  AU: "AUD", // Australia
  JP: "JPY", // Japan
  CH: "CHF", // Switzerland
  CN: "CNY", // China
  IN: "INR", // India
  BR: "BRL", // Brazil
  MX: "MXN", // Mexico
  RU: "RUB", // Russia
  TR: "TRY", // Turkey
};

// Helper function to safely handle errors
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  } else if (typeof error === 'string') {
    return error;
  } else {
    return 'Unknown error occurred';
  }
}

function getErrorName(error: unknown): string {
  if (error instanceof Error) {
    return error.name;
  }
  return 'UnknownError';
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currencyState, setCurrencyState] = useState<CurrencyState>({
    currencyCode: "USD",
    currencySymbol: "$",
    exchangeRate: 1,
    isLoading: true,
  });

  useEffect(() => {
    async function detectCurrencyByIP() {
      console.log("Starting currency detection...");
      try {
        // First try to get currency from URL parameter (for testing)
        const urlParams = new URLSearchParams(window.location.search);
        const forcedCurrency = urlParams.get('currency');
        
        if (forcedCurrency && currencySymbols[forcedCurrency]) {
          console.log("Forced currency from URL:", forcedCurrency);
          const exchangeRate = await getExchangeRate(forcedCurrency);
          setCurrencyState({
            currencyCode: forcedCurrency,
            currencySymbol: currencySymbols[forcedCurrency],
            exchangeRate,
            isLoading: false,
          });
          return;
        }

        // Try IP-based detection
        let ipData = null;
        let countryCode = "US";
        
        try {
          // Try ipapi.co first
          const response = await fetch("https://ipapi.co/json/", {
            signal: AbortSignal.timeout(5000),
          });
          
          if (response.ok) {
            ipData = await response.json();
            countryCode = ipData.country_code;
            console.log("Detected country from ipapi:", countryCode);
          }
        } catch (error) {
          console.warn("ipapi.co failed:", getErrorMessage(error));
          // Try ipwho.is as fallback
          try {
            const fallbackResponse = await fetch("https://ipwho.is/", {
              signal: AbortSignal.timeout(3000),
            });
            if (fallbackResponse.ok) {
              ipData = await fallbackResponse.json();
              countryCode = ipData.country_code;
              console.log("Detected country from ipwho.is:", countryCode);
            }
          } catch (fallbackError) {
            console.warn("All IP detection failed:", getErrorMessage(fallbackError));
            // Ultimate fallback to browser language
            const userLanguage = navigator.language || "en-US";
            countryCode = userLanguage.split('-')[1] || "US";
          }
        }

        const currencyCode = countryToCurrency[countryCode] || "USD";
        console.log("Determined currency code:", currencyCode);
        
        const exchangeRate = await getExchangeRate(currencyCode);

        setCurrencyState({
          currencyCode,
          currencySymbol: currencySymbols[currencyCode] || currencyCode,
          exchangeRate,
          isLoading: false,
        });

        console.log("Currency detection complete:", {
          currencyCode,
          exchangeRate,
          source: exchangeRate === commonRates[currencyCode] ? 'FALLBACK' : 'API'
        });

      } catch (error) {
        console.error("Currency detection failed:", getErrorMessage(error));
        // Fallback to USD with actual rates
        setCurrencyState({
          currencyCode: "USD",
          currencySymbol: "$",
          exchangeRate: 1,
          isLoading: false,
        });
      }
    }

    async function getExchangeRate(currencyCode: string): Promise<number> {
      if (currencyCode === "USD") return 1;
      
      // Check localStorage cache first
      const cacheKey = `exchange_rate_${currencyCode}`;
      const cached = localStorage.getItem(cacheKey);
      
      if (cached) {
        try {
          const { rate, timestamp } = JSON.parse(cached);
          // Use cache if less than 1 hour old (3600000 ms)
          if (Date.now() - timestamp < 3600000) {
            console.log("Using cached exchange rate:", rate);
            return rate;
          }
        } catch (parseError) {
          console.warn("Failed to parse cached rate:", getErrorMessage(parseError));
          // Clear invalid cache
          localStorage.removeItem(cacheKey);
        }
      }
      
      try {
        // Use our secure API route instead of direct API calls
        const response = await fetch('/api/exchange-rate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ currencyCode }),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.rate && typeof data.rate === 'number' && data.rate > 0) {
          console.log(`✅ Success! Got exchange rate from API: ${currencyCode} = ${data.rate}`);
          
          // Cache the successful result
          try {
            localStorage.setItem(cacheKey, JSON.stringify({
              rate: data.rate,
              timestamp: Date.now()
            }));
          } catch (storageError) {
            console.warn("Failed to cache rate:", getErrorMessage(storageError));
          }
          
          return data.rate;
        } else {
          console.warn(`Currency ${currencyCode} not found in API response`);
        }
      } catch (error) {
        const errorName = getErrorName(error);
        const errorMessage = getErrorMessage(error);
        
        console.warn(`API call failed:`, errorMessage);
        
        if (errorName === 'AbortError') {
          console.error("Request timed out");
        } else if (errorName === 'TypeError') {
          console.error("Network error");
        }
      }
      
      // Fallback to common rates if API attempt fails
      console.log("❌ API attempt failed, using common rate fallback for", currencyCode);
      return commonRates[currencyCode] || 1;
    }

    detectCurrencyByIP();
  }, []);

  return (
    <CurrencyContext.Provider value={currencyState}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}