export type Performance = {
  Date: string;
  "Team Leader": string;
  Flavor: string;
  Sku: string;
  "Packaging Machine": string;
  "Production Hour": string;
  "Actual Output": string;
  "Machine Capacity": string;
  "Machine Efficiency": string;
};

export interface DashboardOutputData {
  totalOutput: number;
  totalOutputForCurrentMonth: {
    totalOutput: number;
    percentageChange: number;
  };
  totalOutputByFlavor: {
    flavor: string;
    totalOutput: number;
  }[];
  machineEfficiency: { machine: string; totalEfficiency: number }[];
  outputPerMachine: {
    machine: string;
    totalOutput: number;
  }[];
  totalOutputByTeamLeader: {
    teamLeader: string;
    totalOutput: number;
  }[];
  totalOutputBySku: {
    Sku: string;
    totalOutput: number;
  }[];
}
