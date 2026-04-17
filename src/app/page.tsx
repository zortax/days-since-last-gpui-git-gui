import { DayCounter } from "@/components/DayCounter";
import { Timeline } from "@/components/Timeline";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <DayCounter projects={projects} />
      <div className="w-full max-w-lg mx-auto px-4">
        <hr className="border-neutral-800 mb-12" />
      </div>
      <Timeline projects={projects} />
    </>
  );
}
