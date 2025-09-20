import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero Section */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-red-800">Welcome to FitLife Gym</h2>
        <p className="text-lg text-gray-700">
          Achieve your fitness goals with expert trainers, modern equipment, and motivation that lasts.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Gym Training"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-red-800"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-red-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-red-800">Strength Training</h3>
          <p className="mt-2 text-gray-700">Build muscle and increase your power.</p>
        </div>
        <div className="bg-red-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-red-800">Cardio Workouts</h3>
          <p className="mt-2 text-gray-700">Boost stamina and burn calories effectively.</p>
        </div>
        <div className="bg-red-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-red-800">Personal Coaching</h3>
          <p className="mt-2 text-gray-700">Get one-on-one guidance from professionals.</p>
        </div>
      </div>
    </section>
  );
}
