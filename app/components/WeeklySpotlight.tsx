import StoryCard from "./StoryCard"

const WeeklySpotlight = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            <StoryCard title="God Game" views={2500000} likes={1000000} image="/st1.jpg" />
            <StoryCard title="Dragon Heart" views={2500000} likes={100} image="/st1.jpg" />
            <StoryCard title="Title" views={2500000} likes={100} image="/st1.jpg" />
            <StoryCard title="Title" views={2500000} likes={100} image="/st1.jpg" />
            <StoryCard title="Title" views={2500000} likes={100} image="/st1.jpg" />
            <StoryCard title="Title" views={2500000} likes={100} image="/st1.jpg" />

        </div>
    )
}

export default WeeklySpotlight