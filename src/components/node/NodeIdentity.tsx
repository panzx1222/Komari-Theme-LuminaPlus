import { Flag } from "@/components/ui/Flag";

export function NodeIdentity({ region, online }: { region: string; online?: boolean | null }) {
  const status = online == null ? "未知" : online ? "在线" : "离线";
  return (
    <span className="node-identity" data-online={online} title={status}>
      <Flag region={region} size={17} />
      <span className="sr-only">{status}</span>
    </span>
  );
}
