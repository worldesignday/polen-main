import { ToggleGroup, ToggleItem } from "@/registry/ds/toggle-group";

const B = () => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 3.5h6a3.25 3.25 0 0 1 0 6.5H5zM5 10h7a3.25 3.25 0 0 1 0 6.5H5z" /></svg>;
const I = () => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.667" strokeLinecap="round" aria-hidden><path d="M8 3.5h6M6 16.5h6M12 3.5l-4 13" /></svg>;
const U = () => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.667" strokeLinecap="round" aria-hidden><path d="M5.5 3.5v6a4.5 4.5 0 0 0 9 0v-6M4 17h12" /></svg>;

export default function ToggleGroupMultiple() {
  return (
    <ToggleGroup aria-label="Formato de texto" multiple defaultValue={["bold"]}>
      <ToggleItem value="bold" aria-label="Negrita" icon={<B />} />
      <ToggleItem value="italic" aria-label="Cursiva" icon={<I />} />
      <ToggleItem value="underline" aria-label="Subrayado" icon={<U />} />
    </ToggleGroup>
  );
}
