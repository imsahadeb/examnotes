export function AdSlot({
  enabled,
  label = "Advertisement Slot",
  clientId,
}: {
  enabled: boolean;
  label?: string;
  clientId?: string;
}) {
  if (!enabled) return null;
  return (
    <div
      className="my-6 flex min-h-[90px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-center"
      aria-label="Advertisement"
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
        {label}
      </span>
      <span className="mt-1 text-xs text-gray-500">
        {clientId
          ? `Google AdSense Ready (${clientId})`
          : "Configure NEXT_PUBLIC_ADSENSE_CLIENT_ID to activate live ads"}
      </span>
    </div>
  );
}
