import { AvailabilityList } from "@/components/availability/availability-list";

const AvailabilityPage = () => {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Availability</h2>

        <p className="mt-2 text-gray-500">
          Set the days and times when people can schedule meetings with you.
        </p>
      </div>

      <AvailabilityList />
    </main>
  );
};

export default AvailabilityPage;
