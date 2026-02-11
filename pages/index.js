import { useState, useEffect } from 'react';
import { Calendar, Day, Event, Month, Week } from './Calendar';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() =u003e {
    const fetchEvents = async () => {
      try {
        const meetupEvents = await fetch('/api/meetup?groupId=south-florida-bitcoin-citadel-events')
          .then(res =u003e res.json());
        
        const eventbriteEvents = await fetch('/api/eventbrite?orgId=miami-bitcoin')
          .then(res =u003e res.json());

        const allEvents = [...meetupEvents, ...eventbriteEvents]
          .map(event => ({
            title: event.name,
            date: new Date(event.local_date || event.start.local),
            location: event.venue?.name || event.venue?.address_1 || 'TBD',
            description: event.description || 'Check the event page for details',
            link: event.link || event.url,
            group: event.group?.name || 'Bitcoin Community'
          }))
          .sort((a, b) => a.date - b.date);

        setEvents(allEvents);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch events:', error);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            South Florida Bitcoin Meetups
          </h1>
          <p className="text-xl text-gray-600">
            Never miss a Bitcoin event again
          </p>
        </header>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <span className="ml-3 text-gray-600">Loading events...</span>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">{events.length}</div>
              <div className="text-gray-600">Upcoming Events</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
              <div className="text-gray-600">Active Groups</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">24</div>
              <div className="text-gray-600">Total Meetups</div>
            </div>
          </div>
        )}

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Calendar</h2>
          <div className="bg-white rounded-lg shadow-lg p-6">
            {events.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">
                  No upcoming events found. Check back soon!
                </p>
                <div className="flex justify-center">
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
                    Check Meetup Groups
                  </button>
                </div>
              </div>
            ) : (
              <Calendar events={events} />
            )}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Groups</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">South Florida Bitcoin Citadel</h3>
              <p className="text-gray-600 text-sm mb-3">Delray Beach, FL</p>
              <p className="text-sm text-gray-600">
                1st Thursday monthly
              </p>
              <a 
                href="https://www.meetup.com/south-florida-bitcoin-citadel-events/" 
                target="_blank"
                className="text-blue-600 hover:text-blue-800 font-medium">
                View on Meetup →
              </a>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Miami Bitcoiners</h3>
              <p className="text-gray-600 text-sm mb-3">Miami, FL</p>
              <p className="text-sm text-gray-600">
                3rd Wednesday monthly
              </p>
              <a 
                href="https://www.meetup.com/miamibitcoiners/" 
                target="_blank"
                className="text-blue-600 hover:text-blue-800 font-medium">
                View on Meetup →
              </a>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Miami Bitcoin Developers</h3>
              <p className="text-gray-600 text-sm mb-3">Miami, FL</p>
              <p className="text-sm text-gray-600">
                Technical meetups
              </p>
              <a 
                href="https://www.meetup.com/miami-bitdevs/" 
                target="_blank"
                className="text-blue-600 hover:text-blue-800 font-medium">
                View on Meetup →
              </a>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl">🔗</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Connect</h3>
              <p className="text-gray-600">
                Link your meetup groups
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">📅</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Aggregate</h3>
              <p className="text-gray-600">
                Events sync automatically
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-2xl">📞</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Discover</h3>
              <p className="text-gray-600">
                See all events in one place
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}