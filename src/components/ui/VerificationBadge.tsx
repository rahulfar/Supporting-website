import { CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";
import type { VerificationLabel } from "@/types/app";
import { cn } from "@/lib/utils";

interface VerificationBadgeProps {
  status: VerificationLabel | string;
  compact?: boolean;
}

export function VerificationBadge({ status, compact = false }: VerificationBadgeProps) {
  const isVerified =
    status === "Verified from official listing" ||
    status === "Verified from official policy";
  const isCheckPolicy = status === "Check current platform policy";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-medium leading-tight",
        compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        isVerified && "border-emerald-200 bg-emerald-50 text-emerald-800",
        isCheckPolicy && "border-amber-200 bg-amber-50 text-amber-800",
        !isVerified &&
          !isCheckPolicy &&
          "border-slate-200 bg-slate-100 text-slate-700"
      )}
    >
      {isVerified ? (
        <CheckCircle2 className="h-3 w-3 shrink-0 text-[#16A36A]" aria-hidden="true" />
      ) : isCheckPolicy ? (
        <AlertCircle className="h-3 w-3 shrink-0 text-amber-600" aria-hidden="true" />
      ) : (
        <HelpCircle className="h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}
