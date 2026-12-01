export function formatNumber(val: number | string | null | undefined): string {
  if (val === null || val === undefined || val === '') return '0.00';
  const num = typeof val === 'number' ? val : parseFloat(String(val));
  if (isNaN(num)) return '0.00';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Formats expense or rate numbers with up to 4 decimal places (minimum 2).
 * Example: 0.875 -> "0.875", 0.5 -> "0.50", 350.875 -> "350.875"
 */
export function formatExpense(val: number | string | null | undefined): string {
  if (val === null || val === undefined || val === '') return '0.00';
  const num = typeof val === 'number' ? val : parseFloat(String(val));
  if (isNaN(num)) return '0.00';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}

/**
 * Formats an amount into Indian Rupees (INR) with standard 2 decimal places and the ₹ symbol.
 * Uses Indian numbering format (e.g. ₹1,00,000.00).
 * Handles negative numbers cleanly (e.g. -₹500.00).
 */
export function formatINR(val: number | string | null | undefined): string {
  if (val === null || val === undefined || val === '') return '₹0.00';
  const num = typeof val === 'number' ? val : parseFloat(String(val));
  if (isNaN(num)) return '₹0.00';
  const formatted = Math.abs(num).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return num < 0 ? `-₹${formatted}` : `₹${formatted}`;
}

/**
 * Formats a date string (YYYY-MM-DD or ISO) into dd-mm-yy format.
 * Example: "2026-11-10" -> "10-11-26"
 */
export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr || dateStr.trim() === '') return '—';
  const clean = dateStr.split('T')[0].trim();
  const parts = clean.split('-');
  if (parts.length === 3) {
    const [yyyy, mm, dd] = parts;
    if (yyyy.length === 4) {
      const yy = yyyy.slice(-2);
      return `${dd.padStart(2, '0')}-${mm.padStart(2, '0')}-${yy}`;
    }
    if (dd.length === 4) {
      return `${yyyy.padStart(2, '0')}-${mm.padStart(2, '0')}-${dd.slice(-2)}`;
    }
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}-${mm}-${yy}`;
}

/**
 * Sanitizes a user-typed decimal input string (normalizing comma to dot).
 * Returns the sanitized string if it represents an empty or partial/complete
 * non-negative decimal number, or null if the input contains invalid characters.
 */
export function sanitizeDecimalInput(raw: string): string | null {
  const normalized = raw.trim().replace(',', '.');
  if (normalized === '' || /^\d*\.?\d*$/.test(normalized)) {
    return normalized;
  }
  return null;
}
