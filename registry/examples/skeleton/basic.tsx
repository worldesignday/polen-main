import { Skeleton } from "@/registry/ds/skeleton";

export default function SkeletonBasic() {
  return (
    <div role="status" aria-busy="true" aria-label="Cargando curso" className="flex w-80 flex-col gap-4 rounded-2xl border border-border p-5">
      <Skeleton variant="rect" height={120} />
      <div className="flex items-center gap-3">
        <Skeleton variant="circle" width={40} height={40} />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton width="60%" className="text-md" />
          <Skeleton width="40%" className="text-sm" />
        </div>
      </div>
      <div className="flex flex-col gap-2 text-sm">
        <Skeleton />
        <Skeleton />
        <Skeleton width="80%" />
      </div>
    </div>
  );
}
