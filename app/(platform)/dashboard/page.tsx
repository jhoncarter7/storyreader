import { SpotLight } from "@/app/components/SpotLight"
import StoryCard from "@/app/components/StoryCard"
import WeeklySpotlight from "@/app/components/WeeklySpotlight"


export default function DashboardPage() {
    return (
        <div className="">
            <section>
                <SpotLight />
            </section>
            <section>
                <WeeklySpotlight />
            </section>
        </div>
    )
}