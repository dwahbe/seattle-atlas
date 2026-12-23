import type { Proposal } from '@/types';
import proposalsData from '@/data/proposals.json';

export function getProposals(): Proposal[] {
  return proposalsData as Proposal[];
}

export function getProposalsByLayerId(layerId: string): Proposal[] {
  return getProposals().filter((proposal) => proposal.layers.includes(layerId));
}
