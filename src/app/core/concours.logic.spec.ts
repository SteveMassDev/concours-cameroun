import { CONCOURS_2026_2027 } from '../data/concours-2026-2027';
import { ETABLISSEMENTS } from '../data/etablissements';
import { SERIES } from '../data/series';
import { filtrerConcours, statutConcours } from './concours.logic';
import { Concours } from './models';

const base: Concours = {
  slug: 'test',
  nom: 'Test',
  etablissementId: 'enspy',
  session: '2026-2027',
  niveau: '1ere_annee',
  domaines: ['ingenierie'],
  seriesAdmises: ['C', 'D'],
  conditions: [],
  modeSelection: 'ecrit',
  filieres: [],
  dates: {},
  pieces: [],
  epreuves: [],
  centres: [],
  sources: [],
  fiabilite: 'verifiee',
  derniereVerification: '2026-12-09',
};
const avec = (patch: Partial<Concours>): Concours => ({ ...base, ...patch });
const region = (id: string) => ETABLISSEMENTS.find((e) => e.id === id)?.region;

describe('statutConcours', () => {
  it("est ouvert tant que la date limite n'est pas passée", () => {
    expect(
      statutConcours(
        avec({ dates: { cloture: '2026-12-20', epreuves: '2027-01-10' } }),
        '2026-12-09',
      ),
    ).toBe('ouvert');
  });
  it('signale des épreuves à venir après la clôture', () => {
    expect(
      statutConcours(
        avec({ dates: { cloture: '2026-12-01', epreuves: '2027-01-10' } }),
        '2026-12-09',
      ),
    ).toBe('epreuves_a_venir');
  });
  it('tient compte du dernier jour des épreuves', () => {
    expect(
      statutConcours(
        avec({ dates: { epreuves: '2026-12-08', epreuvesFin: '2026-12-09' } }),
        '2026-12-09',
      ),
    ).toBe('epreuves_a_venir');
  });
  it('est terminé une fois les épreuves passées', () => {
    expect(statutConcours(avec({ dates: { epreuves: '2026-07-16' } }), '2026-12-09')).toBe(
      'termine',
    );
  });
  it("est à venir si l'ouverture est future", () => {
    expect(statutConcours(avec({ dates: { ouverture: '2027-02-01' } }), '2026-12-09')).toBe(
      'a_venir',
    );
  });
  it('considère une annonce sans échéance comme récente pendant 60 jours', () => {
    expect(statutConcours(avec({ dates: { ouverture: '2026-12-01' } }), '2026-12-09')).toBe(
      'publie',
    );
    expect(statutConcours(avec({ dates: { ouverture: '2026-09-01' } }), '2026-12-09')).toBe(
      'termine',
    );
  });
  it('est inconnu sans aucune date', () => {
    expect(statutConcours(base, '2026-12-09')).toBe('inconnu');
  });
});

describe('filtrerConcours', () => {
  const liste = [
    avec({ slug: 'c', seriesAdmises: ['C'], dates: { cloture: '2026-12-20' } }),
    avec({
      slug: 'a',
      seriesAdmises: ['A'],
      domaines: ['enseignement'],
      dates: { cloture: '2026-12-15' },
    }),
    avec({ slug: 'inconnu', seriesAdmises: [], seriesAConfirmer: true }),
    avec({ slug: 'fini', seriesAdmises: ['C'], dates: { epreuves: '2026-07-01' } }),
  ];

  it('ne garde que les concours qui admettent la série', () => {
    const r = filtrerConcours(liste, { serie: 'C' }, '2026-12-09', region);
    expect(r.accessibles.map((c) => c.slug)).toEqual(['c', 'fini']);
    expect(r.aVerifier.map((c) => c.slug)).toEqual(['inconnu']);
  });
  it('masque les sessions terminées sur demande', () => {
    const r = filtrerConcours(liste, { serie: 'C', masquerTermines: true }, '2026-12-09', region);
    expect(r.accessibles.map((c) => c.slug)).toEqual(['c']);
  });
  it('trie les concours ouverts par date limite', () => {
    const r = filtrerConcours(liste, {}, '2026-12-09', region);
    expect(r.accessibles.map((c) => c.slug)).toEqual(['a', 'c', 'fini']);
  });
  it('filtre par domaine et par région', () => {
    expect(
      filtrerConcours(liste, { domaine: 'enseignement' }, '2026-12-09', region).accessibles.map(
        (c) => c.slug,
      ),
    ).toEqual(['a']);
    expect(
      filtrerConcours(liste, { region: 'Littoral' }, '2026-12-09', region).accessibles,
    ).toEqual([]);
  });
});

describe('intégrité des données', () => {
  const codes = new Set(SERIES.map((s) => s.code));
  const ids = new Set(ETABLISSEMENTS.map((e) => e.id));
  const iso = /^\d{4}-\d{2}-\d{2}$/;

  it.each(CONCOURS_2026_2027.map((c) => [c.slug, c] as const))('%s est cohérent', (_slug, c) => {
    expect(ids.has(c.etablissementId)).toBe(true);
    c.seriesAdmises.forEach((s) => expect(codes.has(s)).toBe(true));
    expect(c.seriesAConfirmer ? c.seriesAdmises.length === 0 : c.seriesAdmises.length > 0).toBe(
      true,
    );
    Object.values(c.dates).forEach((d) => expect(d).toMatch(iso));
    expect(c.derniereVerification).toMatch(iso);
    expect(c.sources.length).toBeGreaterThan(0);
    if (c.fiabilite === 'verifiee')
      expect(c.sources.some((s) => s.type === 'officielle')).toBe(true);
    if (c.placesTotal && c.filieres.every((f) => f.places)) {
      expect(c.filieres.reduce((t, f) => t + (f.places ?? 0), 0)).toBe(c.placesTotal);
    }
  });

  it("n'a pas de slug en double", () => {
    expect(new Set(CONCOURS_2026_2027.map((c) => c.slug)).size).toBe(CONCOURS_2026_2027.length);
  });
});
