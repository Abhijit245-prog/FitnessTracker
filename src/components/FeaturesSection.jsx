import {
  FaDumbbell,
  FaBullseye,
  FaChartLine,
  FaMedal,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";

function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-24 bg-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          Why Choose FitTrack?
        </h2>

        <p className="text-center text-gray-500 mb-14">
          Everything you need to stay consistent and achieve your fitness goals.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <FeatureCard
            icon={<FaDumbbell className="text-purple-700 mx-auto" />}
            title="Workout Tracking"
            description="Track every workout with ease."
          />

          <FeatureCard
            icon={<FaBullseye className="text-purple-700 mx-auto" />}
            title="Goal Management"
            description="Set monthly and yearly fitness goals."
          />

          <FeatureCard
            icon={<FaChartLine className="text-purple-700 mx-auto" />}
            title="Analytics"
            description="Monitor your fitness progress with charts."
          />

          <FeatureCard
            icon={<FaMedal className="text-purple-700 mx-auto" />}
            title="Achievements"
            description="Earn badges and stay motivated."
          />

        </div>

      </div>
    </section>
  );
}

export default FeaturesSection;