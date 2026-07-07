import CreateEventDialog from "@/components/event-type/create-event-dialog";
import EventTypeList from "@/components/event-type/event-type-list";

const EventTypesPage = () => {
  return (
    <main className="max-w-6xl  mx-auto py-10 px-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Event Types</h1>

          <p className="text-gray-500">
            Manage all your scheduling event types.
          </p>
        </div>

        <CreateEventDialog />
      </div>

      <EventTypeList />
    </main>
  );
};

export default EventTypesPage;
