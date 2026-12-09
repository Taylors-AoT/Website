import React, { useEffect, useState } from 'react';
import { MapPin, Calendar, ArrowRight, X, Sparkles } from 'lucide-react';
import { styles } from './EventsStyles';
import rawEvents from '../../data/events.json';
import { formatDate } from '../../utils/formatters';
import { EventItem } from '../../types';

const eventsList = rawEvents as EventItem[];

const isPastEvent = (date: string) => {
  const eventDate = new Date(`${date}T23:59:59`);
  return eventDate < new Date();
};

const sortSoonestFirst = (a: EventItem, b: EventItem) =>
  new Date(a.date).getTime() - new Date(b.date).getTime();

const sortNewestFirst = (a: EventItem, b: EventItem) =>
  new Date(b.date).getTime() - new Date(a.date).getTime();

const Events: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (!selectedEvent) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedEvent]);

  const upcomingEvents = eventsList
    .filter((event) => !isPastEvent(event.date))
    .sort(sortSoonestFirst);

  const pastEvents = eventsList
    .filter((event) => isPastEvent(event.date))
    .sort(sortNewestFirst);

  const renderEvent = (event: EventItem) => {
    const { day, month } = formatDate(event.date);

    return (
      <div key={event.id} className={styles.eventCard}>
        <div className={styles.dateBox}>
          <span className={styles.dateDay}>{day}</span>
          <span className={styles.dateMonth}>{month}</span>
        </div>

        <div className={styles.contentBox}>
          {event.isSignature && (
            <span className={styles.signatureBadge}>
              <Sparkles className="w-3 h-3 inline mr-1" />
              Signature Event
            </span>
          )}

          <h3 className={styles.eventTitle}>{event.title}</h3>

          <div className={styles.eventMeta}>
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {event.location}
            </span>

            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {event.date}
            </span>
          </div>

          <p className={styles.eventDesc}>{event.description}</p>

          <div className="flex flex-wrap gap-3 mt-4">
            {(event.isSignature || event.showDetails) && (
              <button
                onClick={() => setSelectedEvent(event)}
                className={styles.detailsButton}
              >
                View Full Details
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {!isPastEvent(event.date) && event.registrationUrl && (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.detailsButton}
              >
                Register
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Events</h1>

      <section>
        <h2 className="mb-6 text-2xl font-bold text-white">
          Upcoming Events
        </h2>

        <div className={styles.listContainer}>
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map(renderEvent)
          ) : (
            <p className="text-gray-400">No upcoming events at the moment.</p>
          )}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold text-white">
          Past Events
        </h2>

        <div className={styles.listContainer}>
          {pastEvents.length > 0 ? (
            pastEvents.map(renderEvent)
          ) : (
            <p className="text-gray-400">No past events yet.</p>
          )}
        </div>
      </section>

      {selectedEvent && (
        <div className={styles.sigContainer}>
          <div className={styles.sigCard}>
            <button
              onClick={() => setSelectedEvent(null)}
              className={styles.sigClose}
              aria-label="Close event details"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className={styles.sigTitle}>{selectedEvent.title}</h2>

            {selectedEvent.image && (
              <img
                src={selectedEvent.image}
                alt={`${selectedEvent.title} poster`}
                className="mb-6 max-h-96 w-full rounded-xl object-cover"
              />
            )}

            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-700 pb-2 text-gray-300">
                <span>
                  <Calendar className="mr-2 inline w-4 h-4" />
                  {selectedEvent.date}
                </span>

                <span>
                  <MapPin className="mr-2 inline w-4 h-4" />
                  {selectedEvent.location}
                </span>
              </div>

              <p className="leading-relaxed text-gray-300">
                {selectedEvent.description}
              </p>

              {!isPastEvent(selectedEvent.date) && selectedEvent.registrationUrl && (
                <a
                  href={selectedEvent.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-center font-bold text-white shadow-[0_8px_24px_rgba(14,165,233,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(14,165,233,0.35)]"
                >
                  Register Now
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
