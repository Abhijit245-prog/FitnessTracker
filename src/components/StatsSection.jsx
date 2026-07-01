import StatCard from "./StatCard";

function StatsSection() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          Trusted by Fitness Enthusiasts
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <StatCard
            number="15K+"
            label="Workouts Completed"
          />

          <StatCard
            number="8K+"
            label="Active Users"
          />

          <StatCard
            number="95%"
            label="Goal Completion"
          />

          <StatCard
            number="500+"
            label="Achievements Earned"
          />

        </div>

      </div>

    </section>
  );
}

export default StatsSection;