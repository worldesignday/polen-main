import { Avatar, AvatarGroup } from "@/registry/ds/avatar";

export default function AvatarBasic() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-end gap-3">
        <Avatar size="xs" name="Julia Arce" />
        <Avatar size="sm" name="Martín Ferro" />
        <Avatar size="md" name="Lucía Paz" />
        <Avatar size="lg" name="Carlos Vega" />
        <Avatar size="xl" name="Ana Ríos" />
      </div>
      <AvatarGroup size="md" max={4} label="Docentes del curso">
        <Avatar size="md" name="Julia Arce" />
        <Avatar size="md" name="Martín Ferro" />
        <Avatar size="md" name="Lucía Paz" />
        <Avatar size="md" name="Carlos Vega" />
        <Avatar size="md" name="Ana Ríos" />
        <Avatar size="md" name="Pedro Sosa" />
      </AvatarGroup>
    </div>
  );
}
