export default function EventbriteAPI() {
  return async (req, res) => {
    try {
      // Mock data for development
      const mockEvents = [
        {
          id: '1',
          name: {
            text: 'Miami Bitcoiners Monthly Mixer'
          },
          description: {
            text: 'Casual Bitcoin meetup at Baoshi Foodhall. Happy hour drinks and food specials, mega yacht watching and epic sunsets.'
          },
          url: 'https://www.eventbrite.com/e/miami-bitcoiners-monthly-mixer-tickets-12345',
          start: {
            local: '2026-02-19T18:00:00',
            timezone: 'America/New_York'
          },
          end: {
            local: '2026-02-19T21:00:00',
            timezone: 'America/New_York'
          },
          venue: {
            name: 'Baoshi Foodhall',
            address_1: '251 NE 1st St, Miami, FL 33132'
          },
          organization_id: '1'
        },
        {
          id: '2',
          name: {
            text: 'Bitcoin for Beginners Workshop'
          },
          description: {
            text: 'Learn the basics of Bitcoin in this beginner-friendly workshop. No prior knowledge required!'
          },
          url: 'https://www.eventbrite.com/e/bitcoin-for-beginners-workshop-tickets-67890',
          start: {
            local: '2026-03-05T10:00:00',
            timezone: 'America/New_York'
          },
          end: {
            local: '2026-03-05T12:00:00',
            timezone: 'America/New_York'
          },
          venue: {
            name: 'Miami Dade College',
            address_1: '300 NE 2nd Ave, Miami, FL 33132'
          },
          organization_id: '1'
        }
      ];

      res.status(200).json(mockEvents);
    } catch (error) {
      console.error('Eventbrite API error:', error);
      res.status(500).json({ error: 'Failed to fetch events' });
    }
  };
}