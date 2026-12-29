export type ParsedBirthDate = {
  day: number;
  month: number;
  year?: number;
};

export function parseBirthDateString(raw: string | undefined | null): ParsedBirthDate | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // YYYY-MM-DD
  let m = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/.exec(trimmed);
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    const day = Number(m[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { day, month, year };
    }
    return null;
  }

  // DD.MM.YYYY or DD/MM/YYYY or DD-MM-YYYY
  m = /^(\d{1,2})[-./](\d{1,2})(?:[-./](\d{4}))?$/.exec(trimmed);
  if (m) {
    const day = Number(m[1]);
    const month = Number(m[2]);
    const year = m[3] ? Number(m[3]) : undefined;
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { day, month, year };
    }
    return null;
  }

  return null;
}

export function formatBirthDate(day: number, month: number, year?: number): string {
  const dd = String(Math.min(31, Math.max(1, Math.floor(day)))).padStart(2, "0");
  const mm = String(Math.min(12, Math.max(1, Math.floor(month)))).padStart(2, "0");
  if (year && year >= 1900 && year <= 2100) {
    return `${dd}.${mm}.${Math.floor(year)}`;
  }
  return `${dd}.${mm}`;
}
