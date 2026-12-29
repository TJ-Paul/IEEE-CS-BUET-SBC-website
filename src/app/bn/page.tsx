import { dhakaToday } from "@/data/events";
import { chapterInfo, homeEvents } from "@/data/store";
import { Home } from "@/views/Home";

export default function Page() { return <Home lang="bn" built={homeEvents()} chapter={chapterInfo()} today={dhakaToday()} />; }
