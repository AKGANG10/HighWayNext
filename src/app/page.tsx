import { SceneNight } from "@/components/film/SceneNight";
import { ScenePause } from "@/components/film/ScenePause";
import { SceneReturn } from "@/components/film/SceneReturn";
import { SceneRoad } from "@/components/film/SceneRoad";
import { SceneStop } from "@/components/film/SceneStop";
import { SceneTable } from "@/components/film/SceneTable";

/** The homepage is one continuous film: road → arrival → stop → table → pause → evening → night → road. */
export default function HomePage() {
  return (
    <>
      <SceneRoad />
      <SceneStop />
      <SceneTable />
      <ScenePause />
      <SceneNight />
      <SceneReturn index={{ n: "09", label: "Back to the road" }} secondary={{ href: "/order", label: "Start an order" }} />
    </>
  );
}
