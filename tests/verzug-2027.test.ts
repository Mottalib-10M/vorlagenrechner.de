import { describe, it, expect } from 'vitest';
import { basiszins, verzugszinsen } from '../src/lib/engine/geld';

/** Basiszinssatz ab 1.1.2027 : 2,02 % (Deutsche Bundesbank, gelesen am 2026-12-23). Die Abschnitte davor bleiben unverändert. */
describe('Verzugszinsen über den Jahreswechsel 2026/2027', () => {
  it('Basiszinssatz nach Datum', () => {
    expect(basiszins('2026-12-31')).toBe(1.52);
    expect(basiszins('2027-01-01')).toBe(2.02);
  });
  it('1.200 € vom 25.11.2026 bis 31.01.2027, Verbraucher : 37 Tage zu 6,52 % + 31 Tage zu 7,02 % = 15,09 €', () => {
    const z = verzugszinsen(1200, '2026-11-25', '2027-01-31', true);
    expect(z.teile.map((t) => [t.tage, t.satz])).toEqual([[37, 6.52], [31, 7.02]]);
    expect(z.summe).toBeCloseTo((1200 * 6.52 * 37) / 36500 + (1200 * 7.02 * 31) / 36500, 10);
    expect(Math.round(z.summe * 100) / 100).toBe(15.09);
  });
  it('Rechnungen ganz in 2026 ändern sich nicht : 1.000 € vom 1.9. bis 13.11.2026 = 13,22 € und 21,33 €', () => {
    expect(Math.round(verzugszinsen(1000, '2026-09-01', '2026-11-13', true).summe * 100) / 100).toBe(13.22);
    expect(Math.round(verzugszinsen(1000, '2026-09-01', '2026-11-13', false).summe * 100) / 100).toBe(21.33);
  });
});
