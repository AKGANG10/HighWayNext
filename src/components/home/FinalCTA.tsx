import { SceneReturn } from "@/components/film/SceneReturn";

/** Every page ends the same way: back to the road. */
export function FinalCTA({ title, secondary }: { title?: string; secondary?: { href: string; label: string } }) {
  return <SceneReturn title={title} secondary={secondary} />;
}
