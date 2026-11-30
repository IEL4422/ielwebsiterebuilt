/**
 * Generate public/pricing-sheet.html from scripts/pricing-sheet.template.html,
 * substituting the figures that lib/pricing.ts owns.
 *
 * The sheet used to carry the attorney rate as hand-typed prose, and it stayed at the
 * old figure through two rate changes, because a number written into a sentence is not
 * where anyone looks when a rate changes. It is generated now.
 *
 * Deliberately dependency-free: pricing.ts is read as text and its numeric literals are
 * extracted, so this runs under plain `node` with nothing installed and cannot break the
 * Railway build (which runs `npm ci`).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pricing = readFileSync(join(root, 'lib/pricing.ts'), 'utf8');

function num(name) {
  const m = pricing.match(new RegExp(`\\b${name}:\\s*(\\d+(?:\\.\\d+)?)`));
  if (!m) throw new Error(`build-pricing-sheet: ${name} not found in lib/pricing.ts`);
  return Number(m[1]);
}
const usd = (n) => `$${n.toLocaleString('en-US')}`;

/** The wrongful death referral rate lives in lib/for-attorneys.ts, beside the attorney pages. */
function wrongfulDeathFee() {
  const src = readFileSync(join(root, 'lib/for-attorneys.ts'), 'utf8');
  const m = src.match(/WRONGFUL_DEATH_PROBATE_FEE\s*=\s*(\d+)/);
  if (!m) throw new Error('build-pricing-sheet: WRONGFUL_DEATH_PROBATE_FEE not found in lib/for-attorneys.ts');
  return Number(m[1]);
}

const TOKENS = {
  CONTESTED_INITIAL_FLAT_FEE: usd(num('probateInitialFlatFee')),
  CONTESTED_GUARDIANSHIP_FLAT_FEE: usd(num('guardianshipInitialFlatFee')),
  STANDARD_PROBATE: usd(num('standard')),
  PROBATE_GUARDIANSHIP: usd(num('probateGuardianship')),
  TRUST_PACKAGE_JOINT: usd(num('trustPackageJoint')),
  LARGE_ESTATE_BASE: usd(num('largeEstateBase')),
  LARGE_ESTATE_PERCENT: num('largeEstatePercent'),
  PARTIAL_PROBATE: usd(num('partialProbate')),
  HEIR_REPRESENTATION: usd(num('heirRepresentation')),
  SPOUSAL_REPRESENTATION: usd(num('spousalRepresentation')),
  DIY_REVIEW_INDIVIDUAL: usd(num('diyReviewIndividual')),
  DIY_REVIEW_JOINT: usd(num('diyReviewJoint')),
  ESTATE_TAX_INDIVIDUAL: usd(num('estateTaxPackageIndividual')),
  ESTATE_TAX_JOINT: usd(num('estateTaxPackageJoint')),
  SPECIAL_NEEDS: usd(num('specialNeedsPlanning')),
  ESTATE_TAX_ADD_ON: usd(num('estateTaxPlanningAddOn')),
  MEDICAID_ASSET_PROTECTION_TRUST: usd(num('medicaidAssetProtectionTrust')),
  MEDICAID_ASSET_PROTECTION_TRUST_JOINT: usd(num('medicaidAssetProtectionTrustJoint')),
  MAPT_PACKAGE_INDIVIDUAL: usd(num('maptPackageIndividual')),
  MAPT_PACKAGE_JOINT: usd(num('maptPackageJoint')),
  WRONGFUL_DEATH_PROBATE: usd(wrongfulDeathFee()),
  DOCUMENT_REVIEW: usd(num('documentReview')),
  DEED: usd(num('deed')),
  IRREVOCABLE_LIFE_INSURANCE_TRUST: usd(num('irrevocableLifeInsuranceTrust')),
  IRREVOCABLE_TRUST: usd(num('irrevocableTrust')),
  ANNUAL_REVIEW_MEMBERSHIP: usd(num('annualReviewMembership')),
  POA_INDIVIDUAL: usd(num('powersOfAttorneyIndividual')),
  POA_JOINT: usd(num('powersOfAttorneyJoint')),
  TRUST_ADMIN_ANNUAL: usd(num('consultingAnnual')),
  SMALL_BUSINESS_PACKAGE: usd(num('smallBusinessPackage')),
  BUSINESS_ESSENTIALS: usd(num('businessEssentials')),
  LLC_FORMATION: usd(num('llcFormation')),
  TRADEMARK_REGISTRATION: usd(num('trademarkRegistration')),
  GUARDIANSHIP_PERSONAL_REPORT: usd(num('annualReportPerson')),
  ADULT_GUARDIANSHIP: usd(num('adultUncontested')),
  GUARDIANSHIP_ATTORNEY_HOURLY: usd(num('guardianshipAttorneyHourly')),
  GUARDIANSHIP_PARALEGAL_HOURLY: usd(num('guardianshipParalegalHourly')),
  MINOR_GUARDIANSHIP: usd(num('minorUncontested')),
  EMERGENCY_GUARDIANSHIP_ADD_ON: usd(num('emergencyTemporaryAddOn')),
  EMERGENCY_GUARDIANSHIP_TOTAL: usd(num('adultUncontested') + num('emergencyTemporaryAddOn')),
};

let out = readFileSync(join(root, 'scripts/pricing-sheet.template.html'), 'utf8');
for (const [k, v] of Object.entries(TOKENS)) out = out.split(`{{${k}}}`).join(v);

const leftover = out.match(/\{\{[A-Z_]+\}\}/g);
if (leftover) throw new Error(`build-pricing-sheet: unsubstituted tokens ${leftover.join(', ')}`);

const banner = [
  '<!-- GENERATED FILE - DO NOT EDIT.',
  '     Source: scripts/pricing-sheet.template.html + lib/pricing.ts',
  '     Regenerate with `npm run build:pricing-sheet` (runs automatically on prebuild).',
  '     Hand-editing a rate here is how this sheet came to advertise an hourly rate the',
  '     firm had stopped charging. -->',
  '',
].join('\n');

writeFileSync(join(root, 'public/pricing-sheet.html'), banner + out);
console.log('pricing-sheet.html generated', TOKENS);

