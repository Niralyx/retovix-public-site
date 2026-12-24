import { env } from '@/config/env';
import type { BillingCycle, PlanCode } from '../data/plans';

export interface SignupAccountDraft {
  name: string;
  email: string;
  industry: string;
  phone: string;
  state: string;
  plan: PlanCode;
  billing: BillingCycle;
  verified: boolean;
}

export interface ProvisionedOrganization {
  id: string;
  orgId: string;
  slug: string;
  name: string;
  vertical: 'retail' | 'restaurant';
  businessType: string;
  country: string;
  state: string;
  gstin?: string;
  phone: string;
  currency: string;
  timezone: string;
  inventoryStartDate: string;
  plan: PlanCode;
  billing: BillingCycle;
  trialLabel: string;
  createdAt: string;
  role: string;
  isDefault: boolean;
  dashboardUrl: string;
}

export interface SaasFlowState {
  account: SignupAccountDraft | null;
  organizations: ProvisionedOrganization[];
}

const STORAGE_KEY = 'retovix_public_saas_flow_v1';

const defaultState: SaasFlowState = {
  account: null,
  organizations: [],
};

let memoryState: SaasFlowState = readInitial();

function readInitial(): SaasFlowState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return JSON.parse(raw) as SaasFlowState;
  } catch {
    return defaultState;
  }
}

function save(next: SaasFlowState) {
  memoryState = next;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restriction in private/test environments.
  }
}

function toSlug(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'store'
  );
}

export function buildDashboardUrl(org: Pick<ProvisionedOrganization, 'slug' | 'name' | 'plan'>) {
  const params = new URLSearchParams({
    tenant: org.slug,
    name: org.name,
    plan: org.plan,
  });
  return `${env.appUrl}/?${params.toString()}`;
}

export interface BusinessSetupInput {
  vertical: 'retail' | 'restaurant';
  businessName: string;
  phone: string;
  businessType: string;
  country: string;
  state: string;
  gstin?: string;
  currency: string;
  timezone: string;
  inventoryStartDate: string;
}

export const saasFlowStore = {
  getState(): SaasFlowState {
    return memoryState;
  },

  startSignup(draft: Omit<SignupAccountDraft, 'verified'>) {
    save({
      ...memoryState,
      account: { ...draft, verified: false },
    });
  },

  markEmailVerified() {
    if (!memoryState.account) return;
    save({
      ...memoryState,
      account: { ...memoryState.account, verified: true },
    });
  },

  provisionOrganization(input: BusinessSetupInput): ProvisionedOrganization {
    const plan = memoryState.account?.plan ?? 'professional';
    const billing = memoryState.account?.billing ?? 'yearly';
    const slug = toSlug(input.businessName);
    const orgId = String(60100000000 + Math.floor(Math.random() * 8999999));
    const trialLabel = plan === 'free' ? 'FREE PLAN' : `${plan.toUpperCase()} TRIAL`;
    const created: ProvisionedOrganization = {
      id: `org_${Date.now().toString(36)}`,
      orgId,
      slug,
      name: input.businessName.trim(),
      vertical: input.vertical,
      businessType: input.businessType,
      country: input.country === 'IN' ? 'India' : input.country,
      state: input.state,
      ...(input.gstin ? { gstin: input.gstin } : {}),
      phone: input.phone,
      currency: input.currency,
      timezone: input.timezone,
      inventoryStartDate: input.inventoryStartDate,
      plan,
      billing,
      trialLabel,
      createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      role: 'Admin',
      isDefault: memoryState.organizations.length === 0,
      dashboardUrl: buildDashboardUrl({ slug, name: input.businessName.trim(), plan }),
    };

    save({
      account: memoryState.account,
      organizations: [created, ...memoryState.organizations],
    });
    return created;
  },

  async provisionWithProgress(
    input: BusinessSetupInput,
    onStage: (step: number) => void,
  ): Promise<ProvisionedOrganization> {
    const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    onStage(1);
    await pause(280);
    onStage(2);
    await pause(280);
    onStage(3);
    await pause(280);
    onStage(4);
    const created = saasFlowStore.provisionOrganization(input);
    await pause(240);
    return created;
  },

  signOut() {
    save({ account: null, organizations: [] });
  },
};
