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
  "Theoretical Foil Usage": string;
  "Actual Foil Usage": string;
  "Percentage Of Foil Efficiency": string;
  "Startup Loss": string;
  "Foil Change Loss ": string;
  "Operational Loss": string;
  "Machine Defect Loss": string;
  "Product In Seal": string;
  "Gram giveaway" : string,
  "Actual Working Hour" : string;
  "Actual  Efficiency" : string
};



export type Downtime = {
  Date: string;
  TeamLeader: string;
  Flavor: string;
  Sku: string;
  Shift: "Morning" | "Night" | "Late";
  "Packaging Machine": string;
  From: string;
  To: string;
  Duration: string;
  "Downtime Type": "Scheduled" | "UnScheduled";
  "Downtime Reason"?: string;
  "Reason"?: string;
};

export interface DashboardOutputData {
  totalOutput: number;
  totalOutputForCurrentMonth: {
    thisMonthOutput: number;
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

export type AuthActionReturnType =
  | {
      error: {
        email?: string[];
        password?: string[];
      };
      success?: never;
    }
  | {
      error?: never;
      success: string;
    }
  | {
      error: string;
      success?: never;
    };
