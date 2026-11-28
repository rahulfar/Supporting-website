import type { StreamingApp } from "@/types/app";
import type { ComparisonAttributeRow } from "@/types/comparison";
import { escapeCsvCell } from "./utils";

export function buildComparisonMatrix(
  appA: StreamingApp,
  appB: StreamingApp
): ComparisonAttributeRow[] {
  return [
    {
      key: "category",
      label: "Primary Category",
      appAValue: appA.category,
      appAStatus: "Verified from official listing",
      appBValue: appB.category,
      appBStatus: "Verified from official listing",
    },
    {
      key: "developer",
      label: "Publisher / Developer",
      appAValue: appA.developer,
      appAStatus: "Verified from official listing",
      appBValue: appB.developer,
      appBStatus: "Verified from official listing",
    },
    {
      key: "indiaAvailability",
      label: "India Availability",
      appAValue: appA.indiaAvailability.value,
      appAStatus: appA.indiaAvailability.status,
      appBValue: appB.indiaAvailability.value,
      appBStatus: appB.indiaAvailability.status,
    },
    {
      key: "earningModel",
      label: "Host Earning Model",
      appAValue: appA.earningModel.value,
      appAStatus: appA.earningModel.status,
      appBValue: appB.earningModel.value,
      appBStatus: appB.earningModel.status,
    },
    {
      key: "giftSystem",
      label: "Gift & Coin System",
      appAValue: appA.giftSystem.value,
      appAStatus: appA.giftSystem.status,
      appBValue: appB.giftSystem.value,
      appBStatus: appB.giftSystem.status,
    },
    {
      key: "withdrawalMethods",
      label: "Payout / Withdrawal Methods",
      appAValue: appA.withdrawalMethods.value,
      appAStatus: appA.withdrawalMethods.status,
      appBValue: appB.withdrawalMethods.value,
      appBStatus: appB.withdrawalMethods.status,
    },
    {
      key: "minimumWithdrawal",
      label: "Minimum Withdrawal",
      appAValue: appA.minimumWithdrawal.value,
      appAStatus: appA.minimumWithdrawal.status,
      appBValue: appB.minimumWithdrawal.value,
      appBStatus: appB.minimumWithdrawal.status,
    },
    {
      key: "hostEligibility",
      label: "Host Eligibility",
      appAValue: appA.hostEligibility.value,
      appAStatus: appA.hostEligibility.status,
      appBValue: appB.hostEligibility.value,
      appBStatus: appB.hostEligibility.status,
    },
    {
      key: "agencyAvailability",
      label: "Agency Opportunities",
      appAValue: appA.agencyAvailability.value,
      appAStatus: appA.agencyAvailability.status,
      appBValue: appB.agencyAvailability.value,
      appBStatus: appB.agencyAvailability.status,
    },
    {
      key: "safetyInformation",
      label: "Safety & Privacy Controls",
      appAValue: appA.safetyInformation.value,
      appAStatus: appA.safetyInformation.status,
      appBValue: appB.safetyInformation.value,
      appBStatus: appB.safetyInformation.status,
    },
  ];
}

export function generateComparisonCsv(apps: StreamingApp[]): string {
  const headers = [
    "App Name",
    "Category",
    "Developer",
    "Official Website",
    "India Availability",
    "India Availability Verification",
    "Host Earning Model",
    "Gift System",
    "Withdrawal Methods",
    "Minimum Withdrawal",
    "Host Eligibility",
    "Agency Availability",
    "Safety Information",
    "Last Updated",
  ];

  const rows = apps.map((app) => [
    app.name,
    app.category,
    app.developer,
    app.officialWebsite || "Not listed",
    app.indiaAvailability.value,
    app.indiaAvailability.status,
    app.earningModel.value,
    app.giftSystem.value,
    app.withdrawalMethods.value,
    app.minimumWithdrawal.value,
    app.hostEligibility.value,
    app.agencyAvailability.value,
    app.safetyInformation.value,
    app.lastUpdated,
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => escapeCsvCell(cell)).join(","))
    .join("\n");
}
