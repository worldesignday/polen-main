import { Switch } from "@/registry/ds/switch";

export default function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <Switch size="sm" defaultChecked label="Small" />
      <Switch size="md" defaultChecked label="Medium" />
      <Switch size="lg" defaultChecked label="Large" />
    </div>
  );
}
